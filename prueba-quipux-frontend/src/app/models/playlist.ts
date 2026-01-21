export interface SongRequest {
  titulo: string;
  artista: string;
  album: string;
  anno: string;
  genero: string;
}

export interface CreatePlaylistRequest {
  nombre: string;
  descripcion: string;
  canciones: SongRequest[];
}

export interface SongResponse extends SongRequest {
  id: number;
}

export interface PlaylistResponse {
  id: number;
  nombre: string;
  descripcion: string;
  canciones: SongResponse[];
}