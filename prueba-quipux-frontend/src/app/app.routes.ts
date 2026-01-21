import { Routes } from '@angular/router';

export const routes: Routes = [
  // Auth
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.LoginComponent)
  },

  // Géneros (del backend -> Spotify)
  {
    path: 'generos',
    loadComponent: () =>
      import('./pages/genres/genres').then(m => m.GenresComponent)
  },
  // Alias opcional
  { path: 'genres', redirectTo: 'generos', pathMatch: 'full' },

  // Playlists (backend /lists)
  {
    path: 'listas',
    loadComponent: () =>
      import('./pages/playlists/list-playlists/list-playlists').then(
        m => m.ListPlaylistsComponent
      )
  },
  {
    path: 'listas/nueva',
    loadComponent: () =>
      import('./pages/playlists/create/create').then(
        m => m.CreatePlaylistComponent
      )
  },
  {
    path: 'listas/:name',
    loadComponent: () =>
      import('./pages/playlists/detail-playlist/detail-playlist').then(
        m => m.DetailPlaylistComponent
      )
  },

  // Home
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' }
];

