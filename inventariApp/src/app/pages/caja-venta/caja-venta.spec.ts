import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CajaVenta } from './caja-venta';

describe('CajaVenta', () => {
  let component: CajaVenta;
  let fixture: ComponentFixture<CajaVenta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CajaVenta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CajaVenta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
