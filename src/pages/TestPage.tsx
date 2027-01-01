import "./TestPage.css";
import { useNavigate } from "react-router";
import * as DeckUtils from "../helpers/DeckUtils";
import * as Database from "../helpers/Database";
import { useLiveQuery } from "dexie-react-hooks";
import Question from "../elements/Question";


export default function TestPage() {
    const navigate = useNavigate();
    const deck: DeckUtils.Deck =
        useLiveQuery(() => Database.getDeck("0"), [], DeckUtils.DEFAULT_DECK) ||
        DeckUtils.DEFAULT_DECK;

    //shuffles the deck to randomize the order of the questions
    const randomizedDeck = ShuffleCards(deck);

    return(
        <div className="test">
            <h1>Test Page</h1>
            {/* <Question index={0} card={deck.cards[0]} deck={deck}/> */}
            <button className="button-default" onClick={() => {navigate("/")}}>Study</button>
        </div>
    )
}

//shuffles card using the Fisher-Yates algorithm
const ShuffleCards = (
  deck: DeckUtils.Deck
) => {
  let copy = [...deck.cards];
  for(let i = copy.length - 1; i > 0; i--){
    const random = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[random]] = [copy[random], copy[i]];
  }

  return copy;
};