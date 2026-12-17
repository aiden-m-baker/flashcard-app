import { useEffect, useState } from 'react';
import type { CardData } from '../App';
import "../App.css"

interface CardEditorProps {
    cardData: CardData;
    setCardData: (data: CardData) => void;
}

const CardEditor: React.FC<CardEditorProps> = ({cardData, setCardData}) => {
    const [copyData, setData] = useState<CardData>(cardData);
    const [editorData, setEditorData] = useState<React.ReactNode>();
    
    const handleDelete = (index: number) => {
        setData((prev) => {
            const newData = structuredClone(prev);
            newData.data = newData.data.filter((_, i) => i !== index);
            console.log(newData);
            return newData;
        });
    };
    const handleAdd = () => {
        setData((prev) =>{
            if (!prev) throw new Error("Attempted to delete data from non-existent card data!");
            const newData = structuredClone(prev);
            newData.data.push({front: '', back: ''});
            //(newData)
            return newData;
        })
    };
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index?: number) => {
        const cardPart: string = e.target.name;
        const data: string = e.target.value;
        setData((prev) => {
            if (!prev) throw new Error("Attempted to delete data from non-existent card data!");
            const newData = structuredClone(prev);
            switch(cardPart){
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
            console.log(newData);
            return newData;
        })
    };

    const handleSave = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        console.log(copyData);
        for(let i = 0; i < copyData.data.length; i++){
            if(copyData.data[i].front.trim() === '' || copyData.data[i].back.trim() === ''){
                e.preventDefault();
                const emptyWarning = document.getElementById("empty_warning");
                if(emptyWarning) emptyWarning.innerText = "Can't save deck with empty cards";
                return;
            }
        }

        setCardData(copyData);
    }

    useEffect(() => {
        setEditorData(() => {
            return (
                <div id='cardEditor_ContentEditor' className='flex-column' style={{height: 'fit-content'}}>
                    {copyData?.data.map((cardVal, index) => (
                        <div key={'card_' + index} className='flex-column flex-none' style={{gap: '0.5rem', backgroundColor: 'var(--accent-bg)', padding: '0.5rem', borderRadius: '0.5rem'}}>
                            <div className='flex-row'>
                                <label htmlFor={'cardFront_' + index}>Front:</label>
                                <input type='text' key={'cardFront_' + index} name={'cardFront'} id={'cardFront_' + index} value={cardVal.front} placeholder='Enter text for front of card here' style={{flex: 1}} onChange={(e) => handleChange(e, index)}/> 
                                
                                <label htmlFor={'cardBack_' + index}>Back:</label>
                                <input type='text' key={'cardBack_' + index} name={'cardBack'} id={'cardBack_' + index} value={cardVal.back} placeholder='Enter text for back of card here' style={{flex: 1}} onChange={(e) => handleChange(e, index)}/>
                            </div>
                            <button type='button' onClick={() => handleDelete(index)}>Delete</button>
                        </div>
                    ))}
                </div>
            );
        })
    }, [copyData])

    return (
        <>
        <form method='dialog' action="/submit" className='flex-column' style={{width: '60vw', height: '70vh'}}>
            <div className='flex-row flex-none'>
                <div id='cardEditor_NameEditor' className='flex-row flex-none' style={{flexGrow: '1'}}>
                    <label htmlFor="cardEditor_Name">Deck Name:</label>
                    <input name='cardName' type='text' id='cardEditor_Name' placeholder='Enter deck name here' defaultValue={cardData ? cardData.metadata.name : ''}  onChange={(e) => handleChange(e)}/>
                </div>
                <button type='button' onClick={() => handleAdd()}>Create Card</button>
            </div>
            <div>
                {editorData}
            </div>
            <p id="empty_warning" />
            <div id='cardEditor_FormSubmit' className='flex-row flex-none' style={{flexDirection: 'row-reverse', paddingBottom: '1rem'}}>
                <button type='submit' onClick={(e) => handleSave(e)}>Save Changes</button>
            </div>
        </form>
        </>
    );
}

export default CardEditor;