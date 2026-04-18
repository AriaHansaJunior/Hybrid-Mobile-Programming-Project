import { NgModule } from '@angular/core';

import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',

    redirectTo: 'login',

    pathMatch: 'full',
  },

  {
    path: 'login',

    loadChildren: () =>
      import('./login/login.module').then((m) => m.LoginPageModule),
  },

  {
    path: 'tabs',

    loadChildren: () =>
      import('./tabs/tabs.module').then((m) => m.TabsPageModule),
  },
  {
    path: 'baca-berita',
    loadChildren: () =>
      import('./baca-berita/baca-berita.module').then(
        (m) => m.BacaBeritaPageModule
      ),
  },
  {
    path: 'daftar-berita',
    loadChildren: () =>
      import('./daftar-berita/daftar-berita.module').then(
        (m) => m.DaftarBeritaPageModule
      ),
  },
  {
    path: 'home',
    loadChildren: () =>
      import('./home/home.module').then((m) => m.HomePageModule),
  },
  {
    path: 'kategori',
    loadChildren: () =>
      import('./kategori/kategori.module').then((m) => m.KategoriPageModule),
  },
  {
    path: 'buat-kategori',
    loadChildren: () =>
      import('./buat-kategori/buat-kategori.module').then(
        (m) => m.BuatKategoriPageModule
      ),
  },
  {
    path: 'profil',
    loadChildren: () =>
      import('./profil/profil.module').then((m) => m.ProfilPageModule),
  },
  {
    path: 'register',
    loadChildren: () =>
      import('./register/register.module').then((m) => m.RegisterPageModule),
  },
  {
    path: 'about',
    loadChildren: () =>
      import('./about/about.module').then((m) => m.AboutPageModule),
  },
  {
    path: 'favorites',
    loadChildren: () =>
      import('./favorites/favorites.module').then((m) => m.FavoritesPageModule),
  },
  {
    path: 'cari-berita',
    loadChildren: () =>
      import('./cari-berita/cari-berita.module').then(
        (m) => m.CariBeritaPageModule
      ),
  },
  {
    path: 'buat-kategori',
    loadChildren: () =>
      import('./buat-kategori/buat-kategori.module').then(
        (m) => m.BuatKategoriPageModule
      ),
  },
  {
    path: 'buat-berita',
    loadChildren: () =>
      import('./buat-berita/buat-berita.module').then(
        (m) => m.BuatBeritaPageModule
      ),
  },
  {
    path: 'manajemen-berita',
    loadChildren: () =>
      import('./manajemen-berita/manajemen-berita.module').then(
        (m) => m.ManajemenBeritaPageModule
      ),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],

  exports: [RouterModule],
})
export class AppRoutingModule {}
