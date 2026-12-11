import './Elements.css'

interface CardProps { 
    id: number,
    dataFront: string,
    dataFrontIsPhoto: boolean,
    dataBack: string,
    dataBackIsPhoto: boolean,
}

const ProjectCard: React.FC<CardProps> = ({id, dataFront, dataFrontIsPhoto, dataBack, dataBackIsPhoto}) => {
    return (
        <div className="card">
            <p>{dataFront}</p>
        </div>
    );
};

export default ProjectCard;