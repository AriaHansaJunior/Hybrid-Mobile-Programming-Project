import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { BeritaService } from './berita.service';

export interface Kategori {
  id?: number;
  nama: string;
  icon: string;
}

export interface Berita {
  id?: number;
  judul: string;
  isi: string;
  foto: string;
  kategoriId: number[];
  pembuatId: number;
  rating: number[];
}

export interface User {
  id?: number;
  nama: string;
  email: string;
  password: string;
}

export interface ReplyItem {
  id: string;
  user: string;
  text: string;
  createdAt: string;
}

export interface Komentar {
  id?: number;
  beritaId: number;
  namaUser: string;
  isi: string;
  createdAt: string;
  replies: ReplyItem[];
}

export interface Favorite {
  id?: number;
  userId: number;
  beritaId: number;
}

@Injectable({
  providedIn: 'root',
})
export class DatabaseService extends Dexie {
  public users!: Table<User>;
  public kategori!: Table<Kategori>;
  public berita!: Table<Berita>;
  public komentar!: Table<Komentar, number>;
  public favorites!: Table<Favorite, number>;

  constructor(private beritaService: BeritaService) {
    super('PortalBeritaDB');

    this.version(1).stores({
      users: '++id, email',
      kategori: '++id, nama',
      berita: '++id, judul, kategoriId, pembuatId',
    });

    this.version(2).stores({
      users: '++id, email',
      kategori: '++id, nama',
      berita: '++id, judul, kategoriId, pembuatId',
      komentar: '++id, beritaId',
      favorites: '++id, [userId+beritaId]',
    });

    this.version(3)
      .stores({
        users: '++id, email',
        kategori: '++id, nama',
        berita: '++id, judul, kategoriId, pembuatId',
        komentar: '++id, beritaId, createdAt',
        favorites: '++id, [userId+beritaId]',
      })
      .upgrade(async (tx) => {
        console.log('[DB] Upgrade ke versi 3: Normalisasi Komentar & Reply');
        await tx
          .table('komentar')
          .toCollection()
          .modify((k: any) => {
            if (!k.createdAt) k.createdAt = new Date().toISOString();
            if (!Array.isArray(k.replies)) k.replies = [];
          });
      });

    this.seedData();
  }

  async getFavoriteCount(beritaId: number): Promise<number> {
    return await this.favorites.where('beritaId').equals(beritaId).count();
  }

  async checkUserFavorite(userId: number, beritaId: number): Promise<boolean> {
    const fav = await this.favorites
      .where({ userId: userId, beritaId: beritaId })
      .first();
    return !!fav;
  }

  async seedData() {
    if (!this.isOpen()) await this.open();
    await this.seedKategoriIfEmpty();
    await this.seedBeritaIfEmpty();
  }

  private async seedKategoriIfEmpty() {
    const jmlKategori = await this.kategori.count();
    if (jmlKategori === 0) {
      await this.kategori.bulkAdd([
        { id: 1, nama: 'Gaya Hidup', icon: 'heart-outline' },
        { id: 2, nama: 'Olahraga', icon: 'football-outline' },
        { id: 3, nama: 'Nasional', icon: 'flag-outline' },
        { id: 4, nama: 'Ekonomi', icon: 'trending-up-outline' },
        { id: 5, nama: 'Otomotif', icon: 'car-outline' },
      ]);
      console.log('[DB] Seed kategori OK');
    }
  }

  private async seedBeritaIfEmpty() {
    const jmlBerita = await this.berita.count();
    if (jmlBerita > 0) return;

    const rawData = this.beritaService.getAllBerita();

    const dataToStore = rawData.map((b) => {
      let catIds: number[] = [];

      if (b.id === 1) {
        catIds = [1, 3];
      } else if (b.kategori === 'Olahraga') {
        catIds = [2];
      } else if (b.kategori === 'Nasional') {
        catIds = [3];
      } else if (b.kategori === 'Ekonomi') {
        catIds = [4];
      } else if (b.kategori === 'Otomotif') {
        catIds = [5];
      } else {
        catIds = [1];
      }

      return {
        id: b.id,
        judul: b.judul,
        isi: b.isi,
        foto: b.foto,
        kategoriId: catIds,
        pembuatId: 1,
        rating: [b.rating],
      };
    });

    await this.berita.bulkAdd(dataToStore);
    console.log('[DB] Seed berita dari BeritaService OK');
  }
}
