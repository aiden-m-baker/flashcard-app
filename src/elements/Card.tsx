import "./Elements.css";
import React, { useState } from "react";
import { motion } from "framer-motion";

interface CardProps {
  id: number;
  dataFront: string;
  dataFrontIsPhoto?: boolean;
  dataBack: string;
  dataBackIsPhoto?: boolean;
}

const ProjectCard: React.FC<CardProps> = (props) => {
  const [rotation, setRotation] = useState<number>(0);
  console.log(rotation);

  return (
    <div className="cardWrapper" onClick={() => setRotation(rotation - 180)}>
      <motion.div
        className="card"
        whileHover={{ scale: 1.03 }}
        animate={{ rotateX: rotation}}
        transition={{ duration: 0.45 }}
      >
        <p className="cardFront">{props.dataFront}</p>
        <p className="cardBack">{props.dataBack}</p>
      </motion.div>
    </div>
  );
};

export default ProjectCard;
