import { TestBed } from '@angular/core/testing';

import { Berita } from './berita.service';

describe('Berita', () => {
  let service: Berita;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Berita);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
