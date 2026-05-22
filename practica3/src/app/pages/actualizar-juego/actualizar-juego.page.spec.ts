import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActualizarJuegoPage } from './actualizar-juego.page';

describe('ActualizarJuegoPage', () => {
  let component: ActualizarJuegoPage;
  let fixture: ComponentFixture<ActualizarJuegoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ActualizarJuegoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
