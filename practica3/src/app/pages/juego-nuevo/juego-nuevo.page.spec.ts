import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegoNuevoPage } from './juego-nuevo.page';

describe('JuegoNuevoPage', () => {
  let component: JuegoNuevoPage;
  let fixture: ComponentFixture<JuegoNuevoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(JuegoNuevoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
