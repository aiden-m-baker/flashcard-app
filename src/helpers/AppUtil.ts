import * as DeckUtils from './DeckUtils';

//function to move to the next or previous card
const MoveCard = (
  next: boolean,
  currentCard: number,
  deck: DeckUtils.Deck,
  setCurrentCard: React.Dispatch<React.SetStateAction<number>>,
) => {
  //prevent from going to negatives
  if (currentCard === 0 && !next) {
    setCurrentCard(deck.cards.length - 1);
    return;
  }

  //prevents from going past the last card
  if (currentCard === deck.cards.length - 1 && next) {
    setCurrentCard(0);
    return;
  }

  next ? setCurrentCard(currentCard + 1) : setCurrentCard(currentCard - 1);
};

//shuffles card using the Fisher-Yates algorithm
const ShuffleCards = (
  deck: DeckUtils.Deck,
  setCardData: React.Dispatch<React.SetStateAction<DeckUtils.Deck>>,
) => {
  let copy = [...deck.cards];
  for(let i = copy.length - 1; i > 0; i--){
    const random = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[random]] = [copy[random], copy[i]];
  }

  setCardData({id: deck.id, name: deck.name, description: deck.description, cards: copy});
};



export { MoveCard, ShuffleCards };
