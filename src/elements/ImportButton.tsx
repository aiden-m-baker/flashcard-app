import React, { useRef, useState } from 'react';
import "../App.css"

interface JsonFormat {
  metadata: {
    name: string,
    cardLayoutVersion: string
  },
  data: {
    front: string,
    back: string
  }[]
}

export default function ImportButton() {
  const [jsonData, setJsonData] = useState<JsonFormat | null>(null);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
      const parsedData: JsonFormat = JSON.parse(text);
      setJsonData(parsedData);
      setError('');
      console.log(parsedData);
      console.log(jsonData);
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
      <button type="button" className="button-default" onClick={handleButtonClick}>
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