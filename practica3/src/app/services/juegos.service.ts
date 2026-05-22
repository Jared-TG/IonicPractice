import { inject, Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Juego } from '../models/juego.mode';

@Injectable({
  providedIn: 'root',
})
export class JuegosService {
  private readonly supabaseService = inject(SupabaseService);

  async obtenerJuegos(): Promise<Juego[]> {
    const { data, error } = await this.supabaseService.client
      .from('juegos')
      .select('id,name')
      .order('id', { ascending: true });

    console.log('Respuesta de Supabase:', { data, error });

    if (error) {
      throw new Error(error.message);
    }
    return data ?? [];
  }

  async agregarJuego(name: string): Promise<Juego> {
    const { data, error } = await this.supabaseService.client
              .from('juegos')
              .insert({ name })
              .select('id,name')
              .single();
    
    if (error) {
      console.error('Error detallado de Supabase en Insert:', error);
      throw error;
    }
      return data;
  }

  async eliminarJuego(id: number): Promise<void> {
    const { error } = await this.supabaseService.client
              .from('juegos')
              .delete()
              .eq('id', id);
    if (error) {
      console.error('Error detallado de Supabase en Delete:', error);
      throw error;
    }

  }

  async actualizarJuego(id: number, name: string): Promise<Juego> {
    const { data, error } = await this.supabaseService.client
      .from('juegos')
      .update({ name })
      .eq('id', id)
      .select('id,name')
      .single();

    if (error) {
      console.error('Error detallado de Supabase en Update:', error);
      throw error;
    }
    return data;
  }

}