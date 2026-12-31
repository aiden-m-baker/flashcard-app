import { useEffect, useState } from 'react';
import JSZip from 'jszip';
import * as DeckUtils from '../helpers/DeckUtils';
import "../App.css"

interface ExporterProps {
  deckToExport: DeckUtils.Deck;
  onDeckExported: (exportedDeck: DeckUtils.Deck) => void;
  onError : (error: string) => void;
}

const ExportButton: React.FC<ExporterProps> = (props) => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!error) return;
    props.onError(error);
  }, [error]);
  
  const handleExport = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      const zip = new JSZip();

      let s_cards: DeckUtils.SerializedCard[] = [];
      props.deckToExport.cards.forEach((card, index) => {
        s_cards.push({
            id: index.toString(),
            frontText: card.frontText,
            backText: card.backText,
        });

        if (card.frontImage) {
            const imageName: string = `media/frontImage_${index}.${card.frontImage.type.split('/')[1]}`;
            s_cards[index].frontImagePath = imageName
            zip.file(imageName, card.frontImage);
        }
        if (card.backImage) {
            const imageName: string = `media/backImage_${index}.${card.backImage.type.split('/')[1]}`;
            s_cards[index].backImagePath = imageName
            zip.file(imageName, card.backImage);
        }
      });

      const s_deck: DeckUtils.SerializedDeck = {
        version: DeckUtils.DECK_VERSION,
        id: props.deckToExport.id,
        name: props.deckToExport.name,
        description: props.deckToExport.description,
        cards: s_cards
      }

      zip.file('deck.json', JSON.stringify(s_deck));

      const zipBlob = await zip.generateAsync({type: "blob"});
      const zipBlobUrl = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = zipBlobUrl;
      a.download = `${props.deckToExport.name}@FLASHCARDAPP.zip`
      a.click();
      URL.revokeObjectURL(zipBlobUrl);
    } 
    catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'Failed to export deck.');
    } 
    finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <button type="button" onClick={handleExport} disabled={isProcessing}>
        {isProcessing ? 'Exporting...' : 'Export Deck'}
      </button>
    </>
  );
}

export default ExportButton;