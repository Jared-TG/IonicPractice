import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonBackButton, IonButtons, IonAccordion, IonItem, IonInput, IonLabel, IonText } from '@ionic/angular/standalone';
import { JuegosService } from 'src/app/services/juegos.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-juego-nuevo',
  templateUrl: './juego-nuevo.page.html',
  styleUrls: ['./juego-nuevo.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonBackButton,
    IonTitle,
    IonButtons,
    IonItem,
    IonInput,
    IonText,
    IonButton
  ]
})
export class JuegoNuevoPage implements OnInit {

  private readonly juegosService = inject(JuegosService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  guardado = signal(false);
  error = signal<string | null>(null);

  form = this.fb.group({
    name: ['', [
      Validators.required,
      Validators.minLength(3)
    ]],
  });
  constructor() {

  }

  async eliminar(){
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }
  }

  async guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardado.set(true);
    this.error.set(null);
    const { name } = this.form.getRawValue();
    try {
      await this.juegosService.agregarJuego(name);
      this.form.reset();
      await this.router.navigate(['/home']);
    } catch {
      this.error.set('No se pudo guardar el juego');
    } finally {
      this.guardado.set(false);
    }
  }
  ngOnInit() {
  }


}
