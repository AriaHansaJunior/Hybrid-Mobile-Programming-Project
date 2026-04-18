import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaService } from '../berita.service';
import { Subscription } from 'rxjs';
import { DatabaseService } from '../database.service';

@Component({
  selector: 'app-daftar-berita',
  templateUrl: './daftar-berita.page.html',
  styleUrls: ['./daftar-berita.page.scss'],
  standalone: false,
})
export class DaftarBeritaPage implements OnInit {
  beritaTampil: any[] = [];
  judulHalaman: String = 'Semua Berita';

  constructor(private route: ActivatedRoute, private db: DatabaseService) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(async (params) => {
      const idKategori = params.get('id');
      const namaKategori = params.get('kategori');

      if (idKategori) {
        this.judulHalaman = namaKategori || 'Daftar Berita';

        const hasil = await this.db.berita
          .where('kategoriId')
          .equals(Number(idKategori))
          .toArray();

        this.beritaTampil = hasil;
      } else {
        this.judulHalaman = 'Semua Berita';
        this.beritaTampil = await this.db.berita.toArray();
      }
    });
  }

  getRatingAvg(ratings: number[]): number {
    if (!ratings || ratings.length === 0) return 0;
    const sum = ratings.reduce((a, b) => a + b, 0);
    return sum / ratings.length;
  }
}
