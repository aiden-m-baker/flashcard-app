export const DECK_VERSION: string = '0.0.1';

export interface Card {
    id: string;
    frontText: string;
    backText: string;
    frontImage?: Blob;
    backImage?: Blob;
}
export interface Deck {
    id: string;
    name: string;
    description?: string;
    cards: Card[];
}
export interface SerializedCard {
  id: string;
  frontText: string;
  backText: string;
  frontImagePath?: string;
  backImagePath?: string;
}
export interface SerializedDeck {
  version: number;
  id: string;
  title: string;
  description?: string;
  cards: SerializedCard[];
}

export const DEFAULT_DECK: Deck = {
    id: '',
    name: '',
    description: '',
    cards: []
}