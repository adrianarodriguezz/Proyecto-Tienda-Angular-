import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductosComponente } from './productos-componente';

describe('ProductosComponente', () => {
  let component: ProductosComponente;
  let fixture: ComponentFixture<ProductosComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductosComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductosComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
