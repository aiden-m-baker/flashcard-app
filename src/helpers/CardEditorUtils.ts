import type { CardData } from '../App';

const handleDelete = (index: number, setData: React.Dispatch<React.SetStateAction<CardData>>) => {
  setData((prev) => {
    const newData = structuredClone(prev);
    newData.data = newData.data.filter((_, i) => i !== index);
    return newData;
  });
};
const handleAdd = (setData: React.Dispatch<React.SetStateAction<CardData>>) => {
setData((prev) => {
    if (!prev)
      throw new Error("Attempted to delete data from non-existent card data!");
    const newData = structuredClone(prev);
    newData.data.push({ front: "", back: "" });
    //(newData)
    return newData;
  });
};
const handleChange = (e: React.ChangeEvent<HTMLInputElement>, setData: React.Dispatch<React.SetStateAction<CardData>>, index?: number) => {
  const cardPart: string = e.target.name;
  const data: string = e.target.value;
  setData((prev) => {
    if (!prev)
      throw new Error("Attempted to delete data from non-existent card data!");
    const newData = structuredClone(prev);
    switch (cardPart) {
      case "cardName":
        newData.metadata.name = data;
        break;
      case "cardFront":
        if (index == null) break;
        newData.data[index].front = data;
        break;
      case "cardBack":
        if (index == null) break;
        newData.data[index].back = data;
        break;
    }
    return newData;
  });
};

const handleSave = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, copyData: CardData, setCardData: (data: CardData) => void) => {
  for (let i = 0; i < copyData.data.length; i++) {
    if (
      copyData.data[i].front.trim() === "" ||
      copyData.data[i].back.trim() === ""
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

export { handleDelete, handleAdd, handleChange, handleSave };