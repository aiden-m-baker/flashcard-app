import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import * as AppUtil from "../helpers/AppUtil";
import * as DeckUtils from "../helpers/DeckUtils";
import * as Database from "../helpers/Database";
import Card from "../elements/Card";
import ImportButton from "../elements/ImportButton";
import PulloutMenu from "../elements/PulloutMenu";
import DeckEditor from "../elements/DeckEditor";
import Modal from "../elements/Modal";
import "../App.css";
import { useLiveQuery } from "dexie-react-hooks";
import ExportButton from "../elements/ExportButton";

export default function StudyPage() {
  const navigate = useNavigate();
  const deck: DeckUtils.Deck =
    useLiveQuery(() => Database.getDeck("0"), [], DeckUtils.DEFAULT_DECK) ||
    DeckUtils.DEFAULT_DECK;
  const [currentCard, setCurrentCard] = useState<number>(0);
  const [shufflable, setCardData] = useState<DeckUtils.Deck>(deck);
  const [isCardEditorOpen, setCardEditorOpenState] = useState<boolean>(false);

  useEffect(() => {
    setCardData(deck);
  }, [deck]);

  const handleImport = (importedDeck: DeckUtils.Deck) => {
    setCardData(importedDeck);
    Database.saveDeck(importedDeck);
  };

  const handleExport = (exportedDeck: DeckUtils.Deck) => {
    console.log("Deck Exported");
  };

  const handleError = (error: string) => {
    console.error(error);
  };

  return (
    <>
      <section id="card-section">
        <div id="card-holder">
          <Card key={currentCard} card={shufflable.cards[currentCard]} />
          <div id="card-controls">
            <button className="button-default" onClick={() => AppUtil.MoveCard(false, currentCard, shufflable, setCurrentCard)}>Previous</button>
            <p>
              {currentCard + 1} / {shufflable.cards.length}
            </p>
            <button className="button-default" onClick={() =>AppUtil.MoveCard(true, currentCard, shufflable, setCurrentCard)}>Next</button>
            <br />
            <button className="button-default" onClick={() => {AppUtil.ShuffleCards(shufflable, setCardData); setCurrentCard(0); }}>Shuffle</button>
            <br />
            <button className="button-default" onClick={() =>{ 
                if(deck.cards.length < 4){
                    alert("You need at least 4 cards to take a test");
                    return;
                }
                navigate("/test");
                }}>Test</button>
          </div>
        </div>
      </section>

      <section id="app-controls">
        <PulloutMenu>
          <ImportButton onDeckImported={handleImport} onError={handleError} />
          <ExportButton
            deckToExport={deck}
            onDeckExported={handleExport}
            onError={handleError}
          />
          <button onClick={() => setCardEditorOpenState(true)}>Edit</button>
        </PulloutMenu>
      </section>

      <Modal
        name="Card Editor"
        isOpen={isCardEditorOpen}
        onClose={() => setCardEditorOpenState(false)}
      >
        <DeckEditor
          deck={structuredClone(deck)}
          updateDeck={(newData: DeckUtils.Deck) => {
            handleImport(newData);
          }}
        />
      </Modal>
    </>
  );
}
