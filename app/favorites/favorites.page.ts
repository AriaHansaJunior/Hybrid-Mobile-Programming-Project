import { Component, OnInit } from '@angular/core';
import { BeritaService } from '../berita.service';
import { DatabaseService } from '../database.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  standalone: false,
})
export class FavoritesPage implements OnInit {
  beritaFavorit: any[] = [];
  constructor(
    private beritaService: BeritaService,
    private db: DatabaseService
  ) {}

  ngOnInit() {}

  async ionViewWillEnter() {
    this.loadFavorites();
  }

  async loadFavorites() {
    const currentUserID = Number(localStorage.getItem('userID'));

    if (currentUserID) {
      const myFavs = await this.db.favorites
        .where('userId')
        .equals(currentUserID)
        .toArray();

      const tempBerita = [];
      for (const f of myFavs) {
        const berita = await this.db.berita.get(f.beritaId);
        if (berita) {
          tempBerita.push(berita);
        }
      }
      this.beritaFavorit = tempBerita;
    }
  }

  async removeFavorite(beritaId: number) {
    const currentUserID = Number(localStorage.getItem('userID'));
    await this.db.favorites
      .where({ userId: currentUserID, beritaId: beritaId })
      .delete();
    await this.loadFavorites();
  }

  getRatingAvg(ratings: any): number {
    if (!ratings || !Array.isArray(ratings) || ratings.length === 0) {
      return 0;
    }

    const sum = ratings.reduce((a, b) => a + b, 0);

    return sum / ratings.length;
  }
}
