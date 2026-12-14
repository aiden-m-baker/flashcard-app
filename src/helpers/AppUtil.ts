import { type CardData } from "../App";

//function to move to the next or previous card
const MoveCard = (
  next: boolean,
  currentCard: number,
  deck: CardData,
  setCurrentCard: React.Dispatch<React.SetStateAction<number>>,
) => {
  //prevent from going to negatives
  if (currentCard === 0 && !next) {
    setCurrentCard(deck.data.length - 1);
    return;
  }

  //prevents from going past the last card
  if (currentCard === deck.data.length - 1 && next) {
    setCurrentCard(0);
    return;
  }

  next ? setCurrentCard(currentCard + 1) : setCurrentCard(currentCard - 1);
};

//shuffles card using the Fisher-Yates algorithm
const ShuffleCards = (
  deck: CardData,
  setCardData: React.Dispatch<React.SetStateAction<CardData>>,
) => {
  let copy = [...deck.data];
  for(let i = copy.length - 1; i > 0; i--){
    const random = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[random]] = [copy[random], copy[i]];
  }
  console.log(copy);

  setCardData({metadata: deck.metadata, data: copy});
};

export { MoveCard, ShuffleCards };
