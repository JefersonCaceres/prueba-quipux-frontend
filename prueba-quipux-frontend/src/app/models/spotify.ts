export interface GenresResponse {
  generos?: string[];
  genres?: string[];
}

export function takeGenres(r: GenresResponse): string[] {
  return r.generos ?? r.genres ?? [];
}