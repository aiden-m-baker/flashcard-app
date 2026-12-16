import { useState, useEffect } from 'react';
import type { CardData } from '../App';
import  { CARD_DATA_KEY } from '../App';
import "../App.css"

const CardEditor: React.FC = () => {
    const [cardData, setData] = useState<CardData | null>(null)
    
    useEffect(() => {
        console.log("Card Editor opened!");
        const data: string | null = localStorage.getItem(CARD_DATA_KEY);
        if (!data) {
            console.error("No data in Card Data");
            setData(null);
            return;
        }
        setData(JSON.parse(data));
    }, [])

    const handleDelete = (index: number) => {
        setData((prev) => {
            if (!prev) throw new Error("Attempted to delete data from non-existent card data!");
            const newData = structuredClone(prev);
            newData.data = newData.data.toSpliced(index, 1);
            return newData;
        });
    }

    const handleAdd = () => {
        setData((prev) =>{
            if (!prev) throw new Error("Attempted to delete data from non-existent card data!");
            const newData = structuredClone(prev);
            newData.data.push({front: '', back: ''});
            console.log(newData)
            return newData;
        })
    }
    
    return (
        <>
        <form method='dialog' action="/submit" className='flex-column' style={{width: '60vw', height: '70vh'}}>
            <div className='flex-row'>
                <label htmlFor="cardEditor_Name">Deck Name:</label>
                <input type='text' id='cardEditor_Name' placeholder='Enter deck name here' defaultValue={cardData ? cardData.metadata.name : ''} />
            </div>
            <div className='flex-column'>
                {cardData?.data.map((value, index) => (
                    <div key={'card_' + index} className='flex-column' style={{gap: '0.5rem', backgroundColor: 'var(--accent-bg)', padding: '0.5rem', borderRadius: '0.5rem'}}>
                        <div className='flex-row'>
                            <label htmlFor={'cardFront_' + index}>Front:</label>
                            <textarea id={'cardFront_' + index} defaultValue={value.front} placeholder='Enter text for front of card here' style={{flex: 1}}/> 
                            
                            <label htmlFor={'cardBack_' + index}>Back:</label>
                            <textarea id={'cardBack_' + index} defaultValue={value.back} placeholder='Enter text for back of card here' style={{flex: 1}}/>
                        </div>
                        <button type='button' onClick={() => handleDelete(index)}>Delete</button>
                    </div>
                ))}
                <button type='button' onClick={() => handleAdd()}>Create New Card</button>
            </div>
            <div className='flex-row'>
                <button type='submit'>Save Changes</button>
                <button>Cancel</button>
            </div>
        </form>
        </>
    );
}

export default CardEditor;