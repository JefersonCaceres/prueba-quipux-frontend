// src/app/pages/playlists/create/create.ts
import { Component, inject } from '@angular/core';
import { NgFor, NgIf, JsonPipe } from '@angular/common';   // <-- añade JsonPipe
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
  FormArray,
  FormGroup,
  FormControl,
} from '@angular/forms';
import { PlaylistService } from '../../../services/playlist.service';
import { CreatePlaylistRequest } from '../../../models/playlist';

type SongFG = FormGroup<{
  titulo: FormControl<string>;
  artista: FormControl<string>;
  album: FormControl<string>;
  anno: FormControl<string>;
  genero: FormControl<string>;
}>;

type PlaylistFG = FormGroup<{
  nombre: FormControl<string>;
  descripcion: FormControl<string>;
  canciones: FormArray<SongFG>;
}>;

@Component({
  standalone: true,
  selector: 'app-create-playlist',
  imports: [NgFor, NgIf, ReactiveFormsModule, JsonPipe], // <-- aquí
  template: `
    <h2>Nueva playlist</h2>
    <form [formGroup]="form" (ngSubmit)="save()">
      <label>Nombre <input formControlName="nombre" /></label>
      <label>Descripción <input formControlName="descripcion" /></label>

      <h3>Canciones</h3>
      <div formArrayName="canciones">
        <div *ngFor="let g of canciones.controls; let i = index" [formGroupName]="i" class="song">
          <input placeholder="Título"  formControlName="titulo" />
          <input placeholder="Artista" formControlName="artista" />
          <input placeholder="Álbum"   formControlName="album" />
          <input placeholder="Año"     formControlName="anno" />
          <input placeholder="Género"  formControlName="genero" />
          <button type="button" (click)="remove(i)">Quitar</button>
        </div>
      </div>

      <button type="button" (click)="add()">Agregar canción</button>
      <button type="submit" [disabled]="form.invalid || loading">Guardar</button>
    </form>

    <pre *ngIf="created">{{ created | json }}</pre>
  `,
  styles: [`.song{display:grid;grid-template-columns:repeat(5,1fr) auto; gap:.5rem; margin:.5rem 0}`]
})
export class CreatePlaylistComponent {
  private fb = inject(NonNullableFormBuilder);
  private service = inject(PlaylistService);

  loading = false;
  created?: any;

  form: PlaylistFG = this.fb.group({
    nombre: this.fb.control('', { validators: Validators.required }),
    descripcion: this.fb.control('', { validators: Validators.required }),
    canciones: this.fb.array<SongFG>([ this.newSong() ]),
  });

  get canciones(): FormArray<SongFG> { return this.form.controls.canciones; }

  private newSong(): SongFG {
    return this.fb.group({
      titulo:  this.fb.control(''),
      artista: this.fb.control(''),
      album:   this.fb.control(''),
      anno:    this.fb.control(''),
      genero:  this.fb.control(''),
    });
  }

  add() { this.canciones.push(this.newSong()); }
  remove(i: number) { this.canciones.removeAt(i); }

  save() {
    if (this.form.invalid || this.loading) return;
    this.loading = true;
    const dto: CreatePlaylistRequest = this.form.getRawValue();
    this.service.create(dto).subscribe({
      next: res => { this.created = res; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
