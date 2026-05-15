export interface Album {
  id: string;
  title: string;
  artist: string;
  year: number;
  coverUrl: string;
  audioUrl: string;
  note: string;
  color: string;
}

export type AppView = 'collection' | 'listening';
