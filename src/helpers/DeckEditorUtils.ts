import * as DeckData from './DeckUtils';

const handleDelete = (index: number, setData: React.Dispatch<React.SetStateAction<DeckData.Deck>>) => {
  setData((prev) => {
    const newData = structuredClone(prev);
    newData.cards = newData.cards.filter((_, i) => i !== index);
    return newData;
  });
};
const handleAdd = (setData: React.Dispatch<React.SetStateAction<DeckData.Deck>>) => {
setData((prev) => {
    if (!prev)
      throw new Error("Attempted to delete data from non-existent card data!");
    const newData = structuredClone(prev);
    newData.cards.push({ id: '' + prev.cards.length, frontText: "", backText: "" });
    return newData;
  });
};
const handleChange = (e: React.ChangeEvent<HTMLInputElement>, setData: React.Dispatch<React.SetStateAction<DeckData.Deck>>, index?: number) => {
  const cardPart: string = e.target.name;
  const data: string = e.target.value;
  setData((prev) => {
    if (!prev)
      throw new Error("Attempted to delete data from non-existent card data!");
    const newData = structuredClone(prev);
    switch (cardPart) {
      case "deck-name":
        newData.name = data;
        break;
      case "card-front-text":
        if (index == null) break;
        newData.cards[index].frontText = data;
        break;
      case "card-back-text":
        if (index == null) break;
        newData.cards[index].backText = data;
        break;
    }
    return newData;
  });
};
const handleSwap = (indexToChange: number, swapWithNext: boolean, setData: React.Dispatch<React.SetStateAction<DeckData.Deck>>) => {
  setData((prev) => {
    if (!prev)
      throw new Error("Attempted to delete data from non-existent card data!");
    const newData = structuredClone(prev);
    if (swapWithNext) {
      if (indexToChange >= newData.cards.length - 1) return newData;
      newData.cards[indexToChange] = prev.cards[indexToChange + 1];
      newData.cards[indexToChange + 1] = prev.cards[indexToChange];
    }
    else {
      if (indexToChange <= 0) return newData;
      newData.cards[indexToChange] = prev.cards[indexToChange - 1];
      newData.cards[indexToChange - 1] = prev.cards[indexToChange];
    }
    return newData;
  });
}

const handleSave = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, copyData: DeckData.Deck, setCardData: (data: DeckData.Deck) => void) => {
  for (let i = 0; i < copyData.cards.length; i++) {
    if (
      copyData.cards[i].frontText.trim() === "" ||
      copyData.cards[i].backText.trim() === ""
    ) {
      e.preventDefault();
      const emptyWarning = document.getElementById("empty_warning");
      if (emptyWarning)
        emptyWarning.innerText = "Can't save deck with empty cards";
      return;
    }
  }

  setCardData(copyData);
};



export { handleDelete, handleAdd, handleChange, handleSwap, handleSave };