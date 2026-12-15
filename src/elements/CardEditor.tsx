import { useRef, useEffect } from "react";

interface CardEditorProps {
    isOpen: boolean;
    onClose: () => void;
}

const CardEditor: React.FC<CardEditorProps> = ({isOpen, onClose}) => {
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
        onClick={(e) => {
            if (e.target === dialogRef.current) onClose();
        }}>
            <h1>Hi</h1>
        </dialog>
    )
}

export default CardEditor;