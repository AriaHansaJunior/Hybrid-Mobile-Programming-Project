import { Component, OnInit } from '@angular/core';
import { BeritaService } from '../berita.service';
import { DatabaseService } from '../database.service';

@Component({
  selector: 'app-cari-berita',
  templateUrl: './cari-berita.page.html',
  styleUrls: ['./cari-berita.page.scss'],
  standalone: false,
})
export class CariBeritaPage implements OnInit {
  searchQ: string = '';
  semuaBerita: any[] = [];
  hasil: any[] = [];

  constructor(
    private beritaService: BeritaService,
    private db: DatabaseService
  ) {}

  async ngOnInit() {
    this.semuaBerita = this.beritaService.getAllBerita();
    this.semuaBerita = await this.db.berita.toArray();
    console.log('Semua Berita (di ngOnInit):', this.semuaBerita);
  }

  cariBerita() {
    console.log('Mencari...', this.searchQ);

    if (!this.searchQ) {
      this.hasil = [];
      return;
    }

    this.hasil = this.semuaBerita.filter((berita: any) => {
      if (!berita.judul) return false;

      return berita.judul.toLowerCase().includes(this.searchQ.toLowerCase());
    });

    console.log('Hasil Filter:', this.hasil);
  }
}
