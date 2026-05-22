import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NonNullableFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonButtons, IonBackButton, IonInput, IonButton, IonText } from '@ionic/angular/standalone';
import { JuegosService } from '../../services/juegos.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-actualizar-juego',
  templateUrl: './actualizar-juego.page.html',
  styleUrls: ['./actualizar-juego.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, ReactiveFormsModule, IonButtons, IonBackButton, IonInput, IonButton, IonText]
})
export class ActualizarJuegoPage implements OnInit {

  private readonly JuegosService = inject(JuegosService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);
  actualizando = signal(false);
  error = signal<string | null>(null);

  constructor() { }


  form = this.fb.group({
    name: ['', [
      Validators.required,
      Validators.minLength(3)
    ]],
  });
  // id del juego a actualizar
  id: number | null = null;

  
  ngOnInit() {
    // Leer estado de navegación para obtener el juego enviado desde la lista
    const navState: any = history.state;
    if (navState && navState.juego) {
      const juego = navState.juego;
      this.id = juego.id ?? null;
      this.form.patchValue({ name: juego.name });
    }
  }

  async actualizar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const id = this.id;
    if (!id) {
      this.error.set('No se encontró el juego a actualizar');
      return;
    }

    this.actualizando.set(true);
    this.error.set(null);
    const { name } = this.form.getRawValue();

    try {
      await this.JuegosService.actualizarJuego(id, name);
      // volver al listado después de actualizar
      await this.router.navigate(['/home']);
    } catch (err: any) {
      console.error('Error actualizando juego:', err);
      this.error.set(err?.message || 'Error al actualizar');
    } finally {
      this.actualizando.set(false);
    }
   
  }

}
