import "./Elements.css";
import React, { useState } from "react";
import { motion } from "framer-motion";

interface CardProps {
  id: number;
  dataFront: string;
  dataFrontIsPhoto: boolean;
  dataBack: string;
  dataBackIsPhoto: boolean;
}

const ProjectCard: React.FC<CardProps> = ({id, dataFront, dataFrontIsPhoto, dataBack, dataBackIsPhoto,}) => {
  const [front, setFront] = useState<boolean>(true);
  const [rotation, setRotation] = useState<number>(0);

  const handleClick = () => {
    setFront(!front);
    setRotation(rotation - 180);
  }

  return (
    <div className="cardWrapper" onClick={() => handleClick()}>
      <motion.div
        className="card"
        whileHover={{ scale: 1.03 }}
        animate={{ rotateY: rotation}}
        transition={{ duration: 0.45 }}
      >
        <p className="cardFront">{dataFront}</p>
        <p className="cardBack">{dataBack}</p>
      </motion.div>
    </div>
  );
};

export default ProjectCard;
