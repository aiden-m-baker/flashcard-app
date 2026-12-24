export const DECK_VERSION: string = '0.0.1';
export const VALID_IMAGE_MIME_TYPES: string[] = ['image/png', 'image/jpeg', 'image/gif', 'image/svg+xml', 'image/webp'];
export const VALID_DECK_MIME_TYPES: string[] = ['application/zip', 'application/x-zip-compressed'];

export interface Card {
  id: string;
  frontText: string;
  backText: string;
  frontImage?: Blob;
  backImage?: Blob;
}
export interface SerializedCard {
  id: string;
  frontText: string;
  backText: string;
  frontImagePath?: string;
  backImagePath?: string;
}
export interface Deck {
  id: string;
  name: string;
  description?: string;
  cards: Card[];
}

export interface SerializedDeck {
  version: number;
  id: string;
  name: string;
  description?: string;
  cards: SerializedCard[];
}

export const DEFAULT_DECK: Deck = {
    id: '',
    name: '',
    description: '',
    cards: [
      {id: '', frontText: 'No Deck Loaded', backText: 'Load a Deck using Settings > Import :)'}
    ]
}