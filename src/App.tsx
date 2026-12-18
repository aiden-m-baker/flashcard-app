import { useState, useEffect } from "react";
import * as AppUtil from "./helpers/AppUtil";
import * as DeckUtils from './helpers/DeckUtils';
import * as Database from './helpers/Database';
import Card from "./elements/Card";
import ImportButton from "./elements/ImportButton";
import PulloutMenu from "./elements/PulloutMenu";
import CardEditor from "./elements/CardEditor";
import Modal from "./elements/Modal";
import "./App.css";
import { useLiveQuery } from "dexie-react-hooks";

export default function App() {
  const deck: DeckUtils.Deck = useLiveQuery(() => Database.getDeck("123456"), [], DeckUtils.DEFAULT_DECK) || DeckUtils.DEFAULT_DECK;
  //const [deck, setCurrentDeck] = useState<DeckUtils.Deck>(DeckUtils.DEFAULT_DECK);
  const [currentCard, setCurrentCard] = useState<number>(0);
  const [shufflable, setCardData] = useState<DeckUtils.Deck>(deck);
  const [isCardEditorOpen, setCardEditorOpenState] = useState<boolean>(false);

  useEffect(() => {
    setCardData(deck);
  }, [deck]);

  const handleImport = (importedDeck: DeckUtils.Deck) => {
    //setCurrentDeck(importedDeck);
    setCardData(importedDeck);
    Database.saveDeck(importedDeck);
  }

  const handleError = (error: string) => {
    console.error(error);
  }

  return (
    <>
      <section id="card-section">
        <div id="card-holder">
          <Card
            key={currentCard}
            card={shufflable.cards[currentCard]}
          />
          <div id="card-controls">
            <button className="button-default" onClick={() => AppUtil.MoveCard(false, currentCard, shufflable, setCurrentCard)}>
              Previous
            </button>
            <p>
              {currentCard + 1} / {shufflable.cards.length}
            </p>
            <button className="button-default" onClick={() => AppUtil.MoveCard(true, currentCard, shufflable, setCurrentCard)}>
              Next
            </button>
            <br />
            <button className="button-default" onClick={() => {AppUtil.ShuffleCards(shufflable, setCardData); setCurrentCard(0)} }>Shuffle</button>
          </div>
        </div>
      </section>

      <section id="app-controls">
        <PulloutMenu>
          <ImportButton onDeckImported={handleImport} onError={handleError}/>
          <button>Export</button>
          <button onClick={() => setCardEditorOpenState(true)}>Edit</button>
        </PulloutMenu>
      </section>

      <Modal name='Card Editor' isOpen={isCardEditorOpen} onClose={() => setCardEditorOpenState(false)}>
        <CardEditor cardData={structuredClone(shufflable)} setCardData={(newData: DeckUtils.Deck) => {setCardData(newData)}} />
      </Modal>
    </>
  );
}
