import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ManajemenBeritaPage } from './manajemen-berita.page';

const routes: Routes = [
  {
    path: '',
    component: ManajemenBeritaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ManajemenBeritaPageRoutingModule {}
