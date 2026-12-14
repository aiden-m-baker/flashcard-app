import './Elements.css'
import React, { useState } from 'react';

interface CardProps { 
    id: number,
    dataFront: string,
    dataFrontIsPhoto: boolean,
    dataBack: string,
    dataBackIsPhoto: boolean,
}

const ProjectCard: React.FC<CardProps> = ({id, dataFront, dataFrontIsPhoto, dataBack, dataBackIsPhoto}) => {
    const [front, setFront] = useState<boolean>(true);

    return (
        <div className="card" onClick={() => setFront(!front)}>
            {front ? <p>{dataFront}</p> : <p>{dataBack}</p>}
        </div>
    );
};

export default ProjectCard;