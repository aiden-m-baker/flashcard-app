import { useState, useEffect } from 'react'
import Card from "./elements/Card";
import ImportButton from "./elements/ImportButton";
import './App.css'

export const CARD_DATA_KEY: string = 'card_data';
export interface CardData {
  metadata: {
    name: string,
    cardLayoutVersion: string
  },
  data: {
    front: string,
    back: string
  }[]
}
const DEFAULT_CARD_DATA: CardData = {
  metadata: {
    name: 'Card App',
    cardLayoutVersion: 'unknown'
  },
  data: [{ front: 'Front of card', back: 'Back of card'}]
}

export default function App() {
  const [cardData, setCardData] = useState<CardData>(DEFAULT_CARD_DATA);

  useEffect(() => {
    const handleCardDataUpdate = () => {
      const data: string | null = localStorage.getItem(CARD_DATA_KEY);
      console.log(data);
      if (!data) { 
        console.error("No data in Card Data");
        setCardData(DEFAULT_CARD_DATA);
        return;
      };
      setCardData(JSON.parse(data));
    };
    handleCardDataUpdate();
    window.addEventListener('local-storage-update', handleCardDataUpdate);
  }, []);
  

  return (
    <>
      <section id="card-section">
        <div id="card-holder">
          <Card key={1} id={1} dataFront={cardData.data[0].front} dataBack={cardData.data[0].back}></Card>
          <div id="card-controls">
            <button className="button-default">Previous</button>
            <p>1 / {cardData.data.length}</p>
            <button className="button-default">Next</button>
            <br />
            <button className="button-default">Shuffle</button>
          </div>
        </div>
      </section>

      <section id="deck-controls">
        <ImportButton></ImportButton>
        <button className="button-default">Export</button>
      </section>
    </>
  )
}