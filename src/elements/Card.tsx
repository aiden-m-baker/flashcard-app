import "./Elements.css";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { type Card } from '../helpers/DeckUtils';
import { useBlobUrl } from "../helpers/Database";

interface CardProps {
  card: Card;
}

const ProjectCard: React.FC<CardProps> = (props) => {
  const [rotation, setRotation] = useState<number>(0);
  const frontImgUrl = useBlobUrl(props.card.frontImage);
  const backImgUrl = useBlobUrl(props.card.backImage);

  console.log(props.card);
  console.log(frontImgUrl);

  return (
    <div className="cardWrapper" onClick={() => setRotation(rotation == 180 ? 0 : 180)}>
      <motion.div
        className="card"
        whileHover={{ scale: 1.03 }}
        animate={{ rotateX: rotation}}
        transition={{ duration: 0.3 }}
      >
        {frontImgUrl !== undefined ? 
        (<img className="cardFront" src={frontImgUrl} alt={props.card.frontText} style={{maxWidth: '100%', borderRadius: '1rem', objectFit: 'contain'}}/>) : 
        (<p className="cardFront">{props.card.frontText}</p>)}
        
        {backImgUrl !== undefined ? 
        (<img className="cardBack" src={backImgUrl} alt={props.card.backText} style={{maxWidth: '100%', borderRadius: '1rem', objectFit: 'contain'}}/>) : 
        (<p className="cardBack">{props.card.backText}</p>)}
      </motion.div>
    </div>
  );
};

export default ProjectCard;
