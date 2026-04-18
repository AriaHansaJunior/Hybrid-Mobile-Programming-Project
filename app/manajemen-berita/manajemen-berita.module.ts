import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ManajemenBeritaPageRoutingModule } from './manajemen-berita-routing.module';

import { ManajemenBeritaPage } from './manajemen-berita.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ManajemenBeritaPageRoutingModule
  ],
  declarations: [ManajemenBeritaPage]
})
export class ManajemenBeritaPageModule {}
