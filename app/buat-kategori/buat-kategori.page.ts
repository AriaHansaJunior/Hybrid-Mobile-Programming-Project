import { Component, OnInit } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-buat-kategori',
  templateUrl: './buat-kategori.page.html',
  styleUrls: ['./buat-kategori.page.scss'],
  standalone: false,
})
export class BuatKategoriPage implements OnInit {
  namaKategori: string = '';
  constructor(private router: Router, private db: DatabaseService) {}

  ngOnInit() {}

  async simpanKategori() {
    if (!this.namaKategori) {
      alert('Nama Kategori Harus diisi!!');
      return;
    }

    try {
      await this.db.kategori.add({
        nama: this.namaKategori,
        icon: 'newspaper-outline',
      });

      alert('Kategori ' + this.namaKategori + ' berhasil ditambahkan!');
      this.namaKategori = '';
      this.router.navigateByUrl('/tabs/home');
    } catch (error) {
      alert('Gagal menyimpan: ' + error);
    }
  }
}
