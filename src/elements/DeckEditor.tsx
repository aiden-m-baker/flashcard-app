import { useEffect, useState } from 'react';
import CardEditor from './CardEditor';
import * as DeckEditorUtils from '../helpers/DeckEditorUtils';
import * as DeckUtils from '../helpers/DeckUtils';
import "../App.css"

interface DeckEditorProps {
    deck: DeckUtils.Deck;
    updateDeck: (data: DeckUtils.Deck) => void;
}

const DeckEditor: React.FC<DeckEditorProps> = ({deck, updateDeck}) => {
    const [copyData, setData] = useState<DeckUtils.Deck>(deck);
    const [editorData, setEditorData] = useState<React.ReactNode>();

    //loads up the editable data
    useEffect(() => {
        setEditorData(() => {
            return (
                <div id='cardEditor_ContentEditor' className='flex-column' style={{height: 'fit-content'}}>
                    {copyData?.cards.map((cardVal, index) => (
                        <CardEditor key={'card-' + index} card={cardVal} index={index} onUpdate={setData} onError={(error: string) => {console.log(error)}} />
                    ))}
                </div>
            );
        })
    }, [copyData]);

    useEffect(() => {
        const emptyWarning = document.getElementById("empty_warning");
        if(emptyWarning){
            emptyWarning.innerText = "";
        }
    }, [editorData]);

    return (
        <>
        <form method='dialog' action="/submit" encType='multipart/form-data' className='flex-column' style={{width: '60vw', height: '70vh'}}>
            <div className='flex-row flex-none'>
                <div id='cardEditor_NameEditor' className='flex-row flex-none' style={{flexGrow: '1'}}>
                    <label htmlFor="deck-name">Deck Name:</label>
                    <input type='text' name='deck-name' id='deck-name' placeholder='Enter deck name here' defaultValue={deck ? deck.name : ''}  onChange={(e) => DeckEditorUtils.handleChange(e, setData)}/>
                </div>
                <button type='button' onClick={() => DeckEditorUtils.handleAdd(setData)}>Create Card</button>
            </div>
            <div>
                {editorData}
            </div>
            <p id="empty_warning" />
            <div id='cardEditor_FormSubmit' className='flex-row flex-none' style={{flexDirection: 'row-reverse', paddingBottom: '1rem'}}>
                <button type='submit' onClick={(e) => DeckEditorUtils.handleSave(e, copyData, updateDeck)}>Save Changes</button>
            </div>
        </form>
        </>
    );
}

export default DeckEditor;