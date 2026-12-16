import { useState, useEffect } from "react";
import Card from "./elements/Card";
import ImportButton from "./elements/ImportButton";
import PulloutMenu from "./elements/PulloutMenu";
import CardEditor from "./elements/CardEditor";
import Modal from "./elements/Modal";
import "./App.css";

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
  const [cardData, setCardData] = useState<CardData>(DEFAULT_CARD_DATA);
  const [currentCard, setCurrentCard] = useState<number>(0);
  const [isCardEditorOpen, setCardEditorOpenState] = useState<boolean>(false);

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
      setCardData(JSON.parse(data));
    };
    handleCardDataUpdate();
    window.addEventListener("local-storage-update", handleCardDataUpdate);
  }, []);

  //function to move to the next or previous card
  const MoveCard = (next: boolean) => {
    //prevent from going to negatives
    if (currentCard === 0 && !next) {
      setCurrentCard(cardData.data.length - 1);
      return;
    }

    //prevents from going past the last card
    if (currentCard === cardData.data.length - 1 && next) {
      setCurrentCard(0);
      return;
    }

    next ? setCurrentCard(currentCard + 1) : setCurrentCard(currentCard - 1);
  };

  return (
    <>
      <section id="card-section">
        <div id="card-holder">
          <Card
            key={currentCard}
            id={currentCard}
            dataFront={cardData.data[currentCard].front}
            dataBack={cardData.data[currentCard].back}
          />
          <div id="card-controls">
            <button className="button-default" onClick={() => MoveCard(false)}>
              Previous
            </button>
            <p>
              {currentCard + 1} / {cardData.data.length}
            </p>
            <button className="button-default" onClick={() => MoveCard(true)}>
              Next
            </button>
            <br />
            <button className="button-default">Shuffle</button>
          </div>
        </div>
      </section>

      <section id="app-controls">
        <PulloutMenu>
          <ImportButton />
          <button>Export</button>
          <button onClick={() => setCardEditorOpenState(true)}>Edit</button>
        </PulloutMenu>
      </section>

      <Modal name='Card Editor' isOpen={isCardEditorOpen} onClose={() => setCardEditorOpenState(false)}>
        <CardEditor />
      </Modal>
    </>
  );
}
