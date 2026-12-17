import { useState } from "react";
import "./Elements.css"

interface MenuProps {
    children: React.ReactNode;
}

const PulloutMenu: React.FC<MenuProps> = ({children}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <div id="pulloutMenu">
            <div 
            role="menu"
            inert={!isOpen} 
            style={{display: isOpen ? 'block' : 'none'}}>
                <div id="pulloutMenuList" onClick={() => setIsOpen(false)}>
                    {children}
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