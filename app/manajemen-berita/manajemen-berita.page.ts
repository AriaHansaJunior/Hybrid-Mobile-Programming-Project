import { Component, OnInit } from '@angular/core';
import { DatabaseService } from '../database.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-manajemen-berita',
  templateUrl: './manajemen-berita.page.html',
  styleUrls: ['./manajemen-berita.page.scss'],
  standalone: false,
})
export class ManajemenBeritaPage implements OnInit {
  beritaSaya: any[] = [];
  namaUser: string = '';

  constructor(
    private db: DatabaseService,
    private alertCtrl: AlertController
  ) {}

  async ionViewWillEnter() {
    this.namaUser = localStorage.getItem('userName') || '';
    await this.loadBeritaSaya();
  }

  async loadBeritaSaya() {
    const curUserID = Number(localStorage.getItem('userID'));
    this.beritaSaya = await this.db.berita
      .where('pembuatId')
      .equals(curUserID)
      .toArray();
  }

  async hapusBerita(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Konfirmasi',
      message: 'Apakah Anda yakin ingin menghapus berita ini?',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus',
          handler: async () => {
            await this.db.berita.delete(id);
            await this.db.komentar.where('beritaId').equals(id).delete();

            this.loadBeritaSaya();
          },
        },
      ],
    });
    await alert.present();
  }

  ngOnInit() {}
}
