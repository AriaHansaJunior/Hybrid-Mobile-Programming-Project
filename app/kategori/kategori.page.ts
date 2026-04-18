import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DatabaseService, Kategori } from '../database.service';

@Component({
  selector: 'app-kategori',
  templateUrl: './kategori.page.html',
  styleUrls: ['./kategori.page.scss'],
  standalone: false,
})
export class KategoriPage implements OnInit {
  kategoris: any[] = [];

  constructor(private router: Router, private db: DatabaseService) {}

  ngOnInit() {}

  async ionViewWillEnter() {
    await this.loadKategoris();
  }

  async loadKategoris() {
    const dataDB = await this.db.kategori.toArray();

    this.kategoris = dataDB.map((k) => ({
      id: k.id,
      name: k.nama,
      url: this.getIcon(k.nama),
      deskripsi: k.nama,
    }));
  }

  getIcon(name: string) {
    const icons: any = {
      Ekonomi: 'assets/img/ekonomi.png',
      Olahraga: 'assets/img/olahraga.png',
      Nasional: 'assets/img/nasional.png',
      'Gaya Hidup': 'assets/img/gaya_hidup.png',
      Otomotif: 'assets/img/otomotif.png',
    };
    return icons[name] || 'assets/icon/favicon.png';
  }

  chunkArray(arr: any[], chunkSize: number): any[][] {
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }

  bukaKategori(idKategori: number, namaKategori: string) {
    this.router.navigate(['/tabs/daftar-berita'], {
      queryParams: { id: idKategori, kategori: namaKategori },
    });
  }
}
