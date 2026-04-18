import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DatabaseService, Komentar } from '../database.service';

@Component({
  selector: 'app-baca-berita',
  templateUrl: './baca-berita.page.html',
  styleUrls: ['./baca-berita.page.scss'],
  standalone: false,
})
export class BacaBeritaPage implements OnInit {
  beritaDetail: any;
  daftarKomentar: Komentar[] = [];
  newComment: string = '';
  namaKategori: string = '';

  isCurrentlyFavorite: boolean = false;
  favoriteCount: number = 0;
  userRating: number = 0;

  replyTargetId: number | null = null;
  replyText: string = '';

  constructor(
    private route: ActivatedRoute,
    private db: DatabaseService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {}

  async ionViewWillEnter() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      await this.loadData(Number(id));
    }
  }

  async loadData(id: number) {
    try {
      this.beritaDetail = await this.db.berita.get(id);

      if (this.beritaDetail) {
        this.namaKategori = await this.getNamaKategori(
          this.beritaDetail.kategoriId
        );
        const raw = await this.db.komentar
          .where('beritaId')
          .equals(id)
          .toArray();
        this.daftarKomentar = raw.map((k: any) => ({
          ...k,
          replies: Array.isArray(k.replies) ? k.replies : [],
        }));
        await this.checkFavoriteStatus();
      }
    } catch (err) {
      console.error('Error load data:', err);
    }
  }

  async getNamaKategori(ids: number[]) {
    const arrayIds = Array.isArray(ids) ? ids : [ids];
    const list = await this.db.kategori.where('id').anyOf(arrayIds).toArray();
    return list.map((k) => k.nama).join(', ');
  }

  async addComment() {
    const isi = (this.newComment || '').trim();
    if (!isi) return;

    await this.db.komentar.add({
      beritaId: this.beritaDetail.id,
      namaUser: localStorage.getItem('userName') || 'Anonim',
      isi,
      createdAt: new Date().toISOString(),
      replies: [],
    });

    this.newComment = '';
    await this.loadData(this.beritaDetail.id);
  }

  startReply(commentId: number) {
    this.replyTargetId = commentId;
    this.replyText = '';
  }

  cancelReply() {
    this.replyTargetId = null;
    this.replyText = '';
  }

  async submitReply(komentar: Komentar) {
    const text = (this.replyText || '').trim();
    if (!text || !komentar.id) return;

    const newReply = {
      id: 'r_' + Date.now(),
      user: localStorage.getItem('userName') || 'Anonim',
      text,
      createdAt: new Date().toISOString(),
    };

    const updatedReplies = [...komentar.replies, newReply];
    await this.db.komentar.update(komentar.id, { replies: updatedReplies });

    this.cancelReply();
    await this.loadData(this.beritaDetail.id);
  }

  async toggleFavorite() {
    const userId = Number(localStorage.getItem('userID'));
    if (!userId || !this.beritaDetail) return;

    const existing = await this.db.favorites
      .where({ userId, beritaId: this.beritaDetail.id })
      .first();

    if (existing) {
      await this.db.favorites.delete(existing.id!);
      this.isCurrentlyFavorite = false;
    } else {
      await this.db.favorites.add({ userId, beritaId: this.beritaDetail.id });
      this.isCurrentlyFavorite = true;
    }
    await this.checkFavoriteStatus();
  }

  async checkFavoriteStatus() {
    const userId = Number(localStorage.getItem('userID'));
    if (this.beritaDetail && userId) {
      const fav = await this.db.favorites
        .where({ userId, beritaId: this.beritaDetail.id })
        .first();
      this.isCurrentlyFavorite = !!fav;

      this.favoriteCount = await this.db.favorites
        .where('beritaId')
        .equals(this.beritaDetail.id)
        .count();
    }
  }

  async submitRating() {
    if (this.userRating <= 0) return;
    const ratings = [...(this.beritaDetail.rating || []), this.userRating];
    await this.db.berita.update(this.beritaDetail.id, { rating: ratings });
    this.userRating = 0;
    await this.loadData(this.beritaDetail.id);
    const alert = await this.alertCtrl.create({
      header: 'Sukses',
      message: 'Rating dikirim!',
      buttons: ['OK'],
    });
    await alert.present();
  }

  getRatingAvg(ratings: number[]) {
    if (!ratings || ratings.length === 0) return 0;
    return ratings.reduce((a, b) => a + b, 0) / ratings.length;
  }
}
