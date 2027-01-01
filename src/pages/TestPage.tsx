import "./TestPage.css";
import { useNavigate } from "react-router";
import * as DeckUtils from "../helpers/DeckUtils";
import * as Database from "../helpers/Database";
import { useLiveQuery } from "dexie-react-hooks";


export default function TestPage() {
    const navigate = useNavigate();
      const deck: DeckUtils.Deck =
        useLiveQuery(() => Database.getDeck("0"), [], DeckUtils.DEFAULT_DECK) ||
        DeckUtils.DEFAULT_DECK;

    return(
        <div className="test">
            <h1>Test Page</h1>
            <button className="button-default" onClick={() => {navigate("/")}}>Study</button>
        </div>
    )
}