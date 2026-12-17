import { useEffect, useState } from 'react';
import type { CardData } from '../App';
import "../App.css"
import * as CardEditorUtils from '../helpers/cardEditorUtils';

interface CardEditorProps {
    cardData: CardData;
    setCardData: (data: CardData) => void;
}

const CardEditor: React.FC<CardEditorProps> = ({cardData, setCardData}) => {
    const [copyData, setData] = useState<CardData>(cardData);
    const [editorData, setEditorData] = useState<React.ReactNode>();

    useEffect(() => {
        setEditorData(() => {
            return (
                <div id='cardEditor_ContentEditor' className='flex-column' style={{height: 'fit-content'}}>
                    {copyData?.data.map((cardVal, index) => (
                        <div key={'card_' + index} className='flex-column flex-none' style={{gap: '0.5rem', backgroundColor: 'var(--accent-bg)', padding: '0.5rem', borderRadius: '0.5rem'}}>
                            <div className='flex-row'>
                                <label htmlFor={'cardFront_' + index}>Front:</label>
                                <input type='text' key={'cardFront_' + index} name={'cardFront'} id={'cardFront_' + index} value={cardVal.front} placeholder='Enter text for front of card here' style={{flex: 1}} onChange={(e) => CardEditorUtils.handleChange(e, setData, index)}/> 
                                
                                <label htmlFor={'cardBack_' + index}>Back:</label>
                                <input type='text' key={'cardBack_' + index} name={'cardBack'} id={'cardBack_' + index} value={cardVal.back} placeholder='Enter text for back of card here' style={{flex: 1}} onChange={(e) => CardEditorUtils.handleChange(e, setData, index)}/>
                            </div>
                            <button type='button' onClick={() => CardEditorUtils.handleDelete(index, setData)}>Delete</button>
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
                    <input name='cardName' type='text' id='cardEditor_Name' placeholder='Enter deck name here' defaultValue={cardData ? cardData.metadata.name : ''}  onChange={(e) => CardEditorUtils.handleChange(e, setData)}/>
                </div>
                <button type='button' onClick={() => CardEditorUtils.handleAdd(setData)}>Create Card</button>
            </div>
            <div>
                {editorData}
            </div>
            <p id="empty_warning" />
            <div id='cardEditor_FormSubmit' className='flex-row flex-none' style={{flexDirection: 'row-reverse', paddingBottom: '1rem'}}>
                <button type='submit' onClick={(e) => CardEditorUtils.handleSave(e, copyData, setCardData)}>Save Changes</button>
            </div>
        </form>
        </>
    );
}

export default CardEditor;