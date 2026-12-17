import { useState, useEffect } from 'react';
import type { CardData } from '../App';
import  { CARD_DATA_KEY, DEFAULT_CARD_DATA } from '../App';
import "../App.css"

const CardEditor: React.FC = () => {
    const [cardData, setData] = useState<CardData>(DEFAULT_CARD_DATA)
    
    useEffect(() => {
        //console.log("Card Editor opened!");
        const data: string | null = localStorage.getItem(CARD_DATA_KEY);
        if (!data) {
            console.error("No data in Card Data");
            setData(DEFAULT_CARD_DATA);
            return;
        }
        setData(JSON.parse(data));
    }, [])

    const handleDelete = (index: number) => {
        setData((prev) => {
            const newData = structuredClone(prev);
            newData.data = newData.data.filter((_, i) => i !== index);
            //console.log(newData);
            return newData;
        });
    }

    const handleAdd = () => {
        setData((prev) =>{
            if (!prev) throw new Error("Attempted to delete data from non-existent card data!");
            const newData = structuredClone(prev);
            newData.data.push({front: '', back: ''});
            //(newData)
            return newData;
        })
    }
// TODO change card data editing to fit forms functionality
    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>, index?: number) => {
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
                    if (!index) break;
                    newData.data[index].front = data;
                    break;
                case "cardBack":
                    if (!index) break;
                    newData.data[index].back = data;
                    break;
            }
            console.log(newData);
            return newData;
        })
    }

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
            <div id='cardEditor_ContentEditor' className='flex-column' style={{height: 'fit-content'}}>
                {cardData?.data.map((cardVal, index) => (
                    <div key={'card_' + index} className='flex-column flex-none' style={{gap: '0.5rem', backgroundColor: 'var(--accent-bg)', padding: '0.5rem', borderRadius: '0.5rem'}}>
                        <div className='flex-row'>
                            <label htmlFor={'cardFront_' + index}>Front:</label>
                            <textarea key={'cardFront_' + index} name={'cardFront'} id={'cardFront_' + index} defaultValue={cardVal.front} placeholder='Enter text for front of card here' style={{flex: 1}} onChange={(e) => handleChange(e, index)}/> 
                            
                            <label htmlFor={'cardBack_' + index}>Back:</label>
                            <textarea key={'cardBack_' + index} name={'cardBack'} id={'cardBack_' + index} defaultValue={cardVal.back} placeholder='Enter text for back of card here' style={{flex: 1}} onChange={(e) => handleChange(e, index)}/>
                        </div>
                        <button type='button' onClick={() => handleDelete(index)}>Delete</button>
                    </div>
                ))}
            </div>
            <div id='cardEditor_FormSubmit' className='flex-row flex-none' style={{flexDirection: 'row-reverse', paddingBottom: '1rem'}}>
                <button type='submit' onClick={() => console.log(cardData)}>Save Changes</button>
            </div>
        </form>
        </>
    );
}

export default CardEditor;