import { useState, useEffect } from "react";
import Card from "./elements/Card";
import ImportButton from "./elements/ImportButton";
import "./App.css";
import * as AppUtil from "./helpers/AppUtil";

export const CARD_DATA_KEY: string = "card_data";
export interface CardData {
  metadata: {
    name: string;
    cardLayoutVersion: string;
  };
  data: {
    front: string;
    back: string;
  }[];
}
const DEFAULT_CARD_DATA: CardData = {
  metadata: {
    name: "Card App",
    cardLayoutVersion: "unknown",
  },
  data: [{ front: "Front of card", back: "Back of card" }],
};

export default function App() {
  const [cardData, setExportCards] = useState<CardData>(DEFAULT_CARD_DATA);
  const [currentCard, setCurrentCard] = useState<number>(0);
  const [shufflable, setCardData] = useState<CardData>(cardData);

  useEffect(() => {
    console.log();
    const handleCardDataUpdate = () => {
      const data: string | null = localStorage.getItem(CARD_DATA_KEY);
      //console.log(data);
      if (!data) {
        console.error("No data in Card Data");
        setCardData(DEFAULT_CARD_DATA);
        return;
      }

      //sets the exportable cards and never touches it again
      setExportCards(JSON.parse(data));
      setCardData(JSON.parse(data));
    };
    handleCardDataUpdate();
    window.addEventListener("local-storage-update", handleCardDataUpdate);
  }, []);

  return (
    <>
      <section id="card-section">
        <div id="card-holder">
          <Card
            key={currentCard}
            id={currentCard}
            dataFront={shufflable.data[currentCard].front}
            dataBack={shufflable.data[currentCard].back}
          />
          <div id="card-controls">
            <button className="button-default" onClick={() => AppUtil.MoveCard(false, currentCard, shufflable, setCurrentCard)}>
              Previous
            </button>
            <p>
              {currentCard + 1} / {shufflable.data.length}
            </p>
            <button className="button-default" onClick={() => AppUtil.MoveCard(true, currentCard, shufflable, setCurrentCard)}>
              Next
            </button>
            <br />
            <button className="button-default" onClick={() => {AppUtil.ShuffleCards(shufflable, setCardData); setCurrentCard(0)} }>Shuffle</button>
          </div>
        </div>
      </section>

      <section id="deck-controls">
        <ImportButton />
        <button className="button-default">Export</button>
      </section>
    </>
  );
}
