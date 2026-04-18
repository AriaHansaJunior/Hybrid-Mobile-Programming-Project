import { Component, OnInit } from '@angular/core';
import { DatabaseService, Kategori } from '../database.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-buat-berita',
  templateUrl: './buat-berita.page.html',
  styleUrls: ['./buat-berita.page.scss'],
  standalone: false,
})
export class BuatBeritaPage implements OnInit {
  judul: string = '';
  isi: string = '';
  fotoUrl: string = '';
  idsKategoriTerpilih: number[] = [];
  daftarKategori: any[] = [];

  constructor(private db: DatabaseService, private router: Router) {}

  async ngOnInit() {
    this.daftarKategori = await this.db.kategori.toArray();
  }

  async simpanBerita() {
    if (!this.judul || this.idsKategoriTerpilih.length === 0) {
      alert('Judul dan Kategori minimal pilih satu!');
      return;
    }

    try {
      await this.db.berita.add({
        judul: this.judul,
        isi: this.isi,
        foto:
          this.fotoUrl ||
          'https://picsum.photos/800/400?random=' +
            Math.floor(Math.random() * 100),
        kategoriId: this.idsKategoriTerpilih,
        pembuatId: Number(localStorage.getItem('userID')) || 1,
        rating: [],
      });

      alert('Berita berhasil dipublikasikan!');
      this.router.navigateByUrl('/tabs/home');
    } catch (error) {
      console.error('Gagal simpan berita:', error);
      alert('Terjadi kesalahan saat menyimpan berita.');
    }
  }
}
