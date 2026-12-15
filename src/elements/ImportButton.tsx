import React, { useRef, useState, useEffect } from 'react';
import type { CardData } from '../App';
import  { CARD_DATA_KEY } from '../App';
import "../App.css"



const ImportButton: React.FC = () => {
  const [jsonData, setJsonData] = useState<CardData | null>(null);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => { 
      if (!jsonData) return;
      localStorage.setItem(CARD_DATA_KEY, JSON.stringify(jsonData));
      window.dispatchEvent(new Event('local-storage-update'));
    }, [jsonData]);

  // Trigger the hidden file input when the custom button is clicked
  const handleButtonClick = (): void => {
    fileInputRef.current?.click();
  };

  // Read and parse the selected JSON file
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsedData: CardData = JSON.parse(text);
      setJsonData(parsedData);
      setError('');
      //console.log(parsedData);
      //console.log(jsonData);
    } 
    catch (err) {
      setError('Invalid JSON file. Please upload a properly formatted .json file. Error details: ' + err);
      setJsonData(null);
      console.error(error);
    } 
    finally {
      event.target.value = '';
    }
  };

  return (
    <div>
      <button type="button" onClick={handleButtonClick}>
        Import{/*jsonData == null ? "Import" : "Parsing..."*/}
      </button>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  );
}

export default ImportButton;