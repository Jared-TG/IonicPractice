import { Component, inject, signal, ViewChild } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonSearchbar, IonFab, IonFabButton, IonIcon, IonItemSliding, IonItemOptions, IonItemOption, IonRefresher, IonRefresherContent, RefresherCustomEvent, AlertController } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { JuegosService } from '../services/juegos.service';
import { Juego } from '../models/juego.mode';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { addCircle, add, trash, heart, archive } from 'ionicons/icons';
import { OverlayEventDetail } from '@ionic/core/components';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem, 
    IonLabel, 
    CommonModule, 
    IonSearchbar, 
    IonFab, 
    IonFabButton, 
    IonIcon, 
    IonItemSliding, 
    IonItemOptions, 
    IonItemOption, 
    IonRefresher, 
    IonRefresherContent],
})
export class HomePage {

  handleRefresh(event: RefresherCustomEvent) {
   
      this.cargarJuegos();
      event.target.complete();
    

  }
  private readonly JuegosService = inject(JuegosService);

  juegos = signal<Juego[]>([]);
  resultado = signal<Juego[]>([]);
  private readonly router = inject(Router);
  private readonly alertController = inject(AlertController);

  @ViewChild(IonList) ionList!: IonList;

  constructor() {

    addIcons({add, trash,});
   }



  async ionViewWillEnter() {
    await this.cargarJuegos();
  }

  async cargarJuegos() {
    try {
      const juegos = await this.JuegosService.obtenerJuegos();
      this.juegos.set(juegos);
      this.resultado.set(juegos);
    } catch (error) {
      console.error('Error al cargar los juegos:', error);
    }
  }

  handleInput(event: any) {
    const query = event.target.value.toLowerCase();
    this.resultado.set(this.juegos().filter((d) => d.name.toLowerCase().indexOf(query) > -1));
  }

  irNuevoJuego() {
    this.router.navigate(['/juego-nuevo']);
  }

  irActualizar(juego: Juego) {
    this.router.navigate(['/actualizar-juego'], { state: { juego } });
  }

  async eliminar(id: number, slidingItem: IonItemSliding) {
   

    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: '¿Estás seguro de que quieres eliminar este juego?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            console.log('Eliminación cancelada');
            slidingItem?.close(); // Aseguramos que el item quede cerrado si el usuario cancela
          },
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          handler: async() => {
            console.log(`Eliminando juego con ID: ${id}`);
            try {
              await this.JuegosService.eliminarJuego(id);
              await this.cargarJuegos();
            } catch (error) {
              console.error('Error al eliminar el juego:', error);
            }
            
          },
        },
      ],
    });
    await alert.present();
  }

  setResult(event: CustomEvent<OverlayEventDetail>) {
    console.log(`Dismissed with role: ${event.detail.role}`);
  }
}
