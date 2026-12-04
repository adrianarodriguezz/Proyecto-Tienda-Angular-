import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriasComponente } from './categorias-componente';

describe('CategoriasComponente', () => {
  let component: CategoriasComponente;
  let fixture: ComponentFixture<CategoriasComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriasComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoriasComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
