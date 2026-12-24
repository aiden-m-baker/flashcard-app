import { useEffect, useState, useRef } from 'react';
import { useBlobUrl } from "../helpers/Database";
import * as DeckEditorUtils from '../helpers/DeckEditorUtils';
import * as DeckUtils from '../helpers/DeckUtils';
import "../App.css"

interface DeckEditorProps {
    deck: DeckUtils.Deck;
    updateDeck: (data: DeckUtils.Deck) => void;
}

interface CardEditorProps {
    card: DeckUtils.Card;
    index: number;
    onUpdate: React.Dispatch<React.SetStateAction<DeckUtils.Deck>>
    onError : (error: string) => void;
}

const CardEditor: React.FC<CardEditorProps> = (props) => {
    const [card, setCard] = useState<DeckUtils.Card>(props.card);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const frontImgUrl = useBlobUrl(card.frontImage);
    const backImgUrl = useBlobUrl(card.backImage);
    const frontImgInputRef = useRef<HTMLInputElement | null>(null);
    const backImgInputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        props.card.frontImage = card.frontImage;
        props.card.backImage = card.backImage;
    }, [card])

    useEffect(() => {
        if (!error) return;
        props.onError(error);
    }, [error]);

    const handleImport = async (event: React.ChangeEvent<HTMLInputElement>): Promise<Blob | undefined> => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsProcessing(true);
        setError(null);

        try {
            if (!DeckUtils.VALID_IMAGE_MIME_TYPES.includes(file.type)){
                throw new Error('Invalid image format: file was not a supported image file');
            }
            
            const blob = new Blob([await file.arrayBuffer()], { type: file.type });

            switch (event.target.name){
                case 'card-front-image':
                    setCard((prev) => ({
                        ...prev,
                        frontImage: blob,
                    }))
                    // props.card.frontImage = blob;
                    break;
                case 'card-back-image':
                    setCard((prev) => ({
                        ...prev,
                        backImage: blob,
                    }))
                    // props.card.backImage = blob;
                    break;
                default:
                    throw new Error('Invalid input name: input used incorrect name for image upload (application issue, please contact developers regarding issue)');
            }
        }
        catch(e) {
            console.error(e);
            setError(e instanceof Error ? e.message : 'Failed to import image.');
            
        }
        finally {
            setIsProcessing(false);
            event.target.value = '';
        }
    }

    return (
        <div className='flex-column flex-none' style={{gap: '1rem', backgroundColor: 'var(--accent-bg)', padding: '1rem', borderRadius: '0.5rem'}}>
            <div className='flex-row'>
                <div className='flex-row'>
                    <b style={{display: 'flex', alignItems: 'center'}}>{props.index + 1}</b>
                    <button type='button' onClick={() => DeckEditorUtils.handleSwap(props.index, false, props.onUpdate)}>Up</button>
                    <button type='button' onClick={() => DeckEditorUtils.handleSwap(props.index, true, props.onUpdate)}>Down</button>
                </div>
                <button type='button' onClick={() => DeckEditorUtils.handleDelete(props.index, props.onUpdate)}>Delete</button>
            </div>
            <div className='flex-row'>
                <div className='flex-row' style={{flex: '1'}}>
                    <div className='flex-column' style={{flexDirection: 'column-reverse', alignItems: 'flex-start', gap: '0.5rem'}}>
                        <label htmlFor={'card-front-text-' + props.index}>Front</label>
                        <input type='text' key={'card-front-text-' + props.index} name={'card-front-text'} id={'card-front-text-' + props.index} value={card.frontText} placeholder='Enter text for front of card here' style={{flex: '1', alignSelf: 'stretch'}} onChange={(e) => DeckEditorUtils.handleChange(e, props.onUpdate, props.index)}/> 
                    </div>
                    
                    <button type='button' onClick={() => {frontImgInputRef.current?.click();}} style={{width: '8rem', height: '4.5rem'}}>
                        {frontImgUrl !== undefined ? 
                        (<img src={frontImgUrl} alt={card.frontText} style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}}/>) : 
                        (<p>Upload Image</p>)}
                    </button>
                    <button type='button' onClick={() => {setCard((prev) => ({...prev, frontImage: undefined}))}}>Delete</button>
                    <input type="file" name={'card-front-image'} ref={frontImgInputRef} onChange={handleImport} accept='image/*' style={{ display: 'none' }}/>
                </div>
                <div className='flex-row' style={{flex: '1'}}>
                    <div className='flex-column' style={{flexDirection: 'column-reverse', alignItems: 'flex-start', gap: '0.5rem'}}>
                        <label htmlFor={'card-back-text-' + props.index}>Back</label>
                        <input type='text' key={'card-back-text-' + props.index} name={'card-back-text'} id={'card-back-text-' + props.index} value={card.backText} placeholder='Enter text for back of card here' style={{flex: '1', alignSelf: 'stretch'}} onChange={(e) => DeckEditorUtils.handleChange(e, props.onUpdate, props.index)}/>
                    </div>
                    
                    <button type='button' onClick={() => {backImgInputRef.current?.click();}} style={{width: '8rem', height: '4.5rem'}}>
                        {backImgUrl !== undefined ? 
                        (<img src={backImgUrl} alt={card.backText} style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}}/>) : 
                        (<p>Upload Image</p>)}
                    </button>
                    <button type='button' onClick={() => {setCard((prev) => ({...prev, backImage: undefined}))}}>Delete</button>
                    <input type="file" name={'card-back-image'} ref={backImgInputRef} onChange={handleImport} accept='image/*' style={{ display: 'none' }}/>
                </div>
            </div>
        </div>
    );
}

const DeckEditor: React.FC<DeckEditorProps> = ({deck, updateDeck}) => {
    const [copyData, setData] = useState<DeckUtils.Deck>(deck);
    const [editorData, setEditorData] = useState<React.ReactNode>();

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
    }, [copyData])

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