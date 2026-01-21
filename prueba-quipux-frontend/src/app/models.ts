export interface SongDto {
  titulo: string;
  artista: string;
  album: string;
  anno: string;
  genero: string;
}

export interface PlaylistRequest {
  nombre: string;
  descripcion: string;
  canciones: SongDto[];
}

export interface PlaylistResponse extends PlaylistRequest {}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string; // ajusta si tu backend retorna otro nombre
}

export interface GenresResponse {
  genres: string[];
}
