import { useEffect, useRef, useState } from 'react';
import { fileTypeFromBuffer, type FileTypeResult } from 'file-type';
import JSZip from 'jszip';
import * as DeckUtils from '../helpers/DeckUtils';
import "../App.css"

interface ImporterProps {
  onDeckImported: (importedDeck: DeckUtils.Deck) => void;
  onError : (error: string) => void;
}

const ImportButton: React.FC<ImporterProps> = (props) => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!error) return;
    props.onError(error);
  }, [error]);

  const handleButtonClick = (): void => {
    fileInputRef.current?.click();
  };
  
  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setError(null);

    try {
      if (!DeckUtils.VALID_DECK_MIME_TYPES.includes(file.type)){
        throw new Error('Invalid file format: file was not a ZIP file');
      }
      const zip: JSZip = await JSZip.loadAsync(file);
      const dataFile = zip.file('deck.json');
      if (!dataFile) {
        throw new Error('Invalid deck archive: missing deck.json');
      }
      const dataText = await dataFile.async('string');
      const data: DeckUtils.SerializedDeck = JSON.parse(dataText);

      const cards: DeckUtils.Card[] = await Promise.all(
        data.cards.map(async (card) => {
          let frontImageBlob: Blob | undefined;
          let backImageBlob: Blob | undefined;

          if (card.frontImagePath) {
            const imgFile = zip.file(card.frontImagePath);
            if (imgFile) {
              const type = await fileTypeFromBuffer(await imgFile.async("uint8array"));
              if (!type) throw new Error('Image upload error: image has no type');
              frontImageBlob = new Blob([await imgFile.async('blob')], { type: type.mime });
            }
          }

          if (card.backImagePath) {
            const imgFile = zip.file(card.backImagePath);
            if (imgFile) {
              const type = await fileTypeFromBuffer(await imgFile.async("uint8array"));
              if (!type) throw new Error('Image upload error: image has no type');
              backImageBlob = new Blob([await imgFile.async('blob')], { type: type.mime });
            }
          }

          return {
            id: card.id,
            frontText: card.frontText,
            backText: card.backText,
            frontImage: frontImageBlob,
            backImage: backImageBlob,
          };
        })
      );

      const importedDeck: DeckUtils.Deck = {
        id: data.id || crypto.randomUUID(),
        name: data.name || 'Imported Deck',
        description: data.description,
        cards: cards,
      };

      props.onDeckImported(importedDeck);
    } 
    catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'Failed to import deck.');
    } 
    finally {
      setIsProcessing(false);
      event.target.value = '';
    }
  };

  return (
    <>
      <button type="button" onClick={handleButtonClick} disabled={isProcessing}>
        {isProcessing ? 'Importing...' : 'Import Deck'}
      </button>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImport}
        style={{ display: 'none' }}
      />
    </>
  );
}

export default ImportButton;