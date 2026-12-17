import { useRef, useEffect } from "react";
import "../App.css"

interface ModalProps {
    name: string;
    isOpen: boolean;
    onClose: () => void;
    children?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({name, isOpen, onClose, children}) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen){
            dialog.showModal();
        } else {
            dialog.close();
        }
    }, [isOpen]);

    return (
        <dialog
        ref={dialogRef} 
        onClose={onClose}
        //onClick={(e) => { if (e.target === dialogRef.current) onClose(); }}
        >
            <div className='flex-column'>
                <div style={{display: 'flex', flexDirection: 'row', gap: '1rem'}}>
                    <h1 style={{flexGrow: '1', textAlign: 'left'}}>{name}</h1> 
                    <button onClick={() => onClose()}>Close</button>
                </div>
                {isOpen && children}
            </div>
        </dialog>
    )
}

export default Modal;