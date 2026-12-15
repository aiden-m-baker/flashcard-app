import { useState, useEffect } from "react";
import ImportButton from "./ImportButton";

const PulloutMenu: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <div id="pulloutMenu">
            <div 
            role="menu"
            inert={!isOpen} 
            style={{display: isOpen ? 'block' : 'none'}}>
                <div id="pulloutMenuList" onClick={() => setIsOpen(false)}>
                    <ImportButton />
                    <button onClick={() => console.log("Export Clicked")}>Export</button>
                    <button onClick={() => console.log("Edit Clicked")}>Edit</button>
                </div>
            </div>
            <button
            id="pulloutMenuButton"
            onClick={() => setIsOpen((prev: boolean) => !prev)}
            aria-expanded={isOpen}
            aria-controls="floating-drawer"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}>
                {isOpen ? 'Close' : 'Settings'}
            </button>
        </div>
    );
}

export default PulloutMenu;