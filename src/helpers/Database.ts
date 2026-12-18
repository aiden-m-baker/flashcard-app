import Dexie, {type EntityTable} from 'dexie';
import * as DeckUtils from './DeckUtils';
import { useEffect, useState } from 'react';

export const db = new Dexie('AppDB') as Dexie & {
    decks: EntityTable<DeckUtils.Deck, 'id'>;
};

db.version(1).stores({
    decks: 'id, name'
})

export const saveDeck = (async(deckData: DeckUtils.Deck): Promise<void> => {
    await db.decks.put(deckData);
});

export const getDeck = (async(deckID: string) => {
     return await db.decks.get(deckID);
});

export const useBlobUrl = (blob?: Blob): string | undefined => {
    const [url, setUrl] = useState<string | undefined>(undefined);
    
    useEffect(() => {
        if (!blob) {
            setUrl(undefined);
            return;
        }

        const objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);

        // Prevent memory leak
        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [blob]);

    return url;
};