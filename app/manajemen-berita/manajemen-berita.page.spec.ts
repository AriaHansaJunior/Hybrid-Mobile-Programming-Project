import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManajemenBeritaPage } from './manajemen-berita.page';

describe('ManajemenBeritaPage', () => {
  let component: ManajemenBeritaPage;
  let fixture: ComponentFixture<ManajemenBeritaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ManajemenBeritaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
