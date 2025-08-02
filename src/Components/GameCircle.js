import React from 'react';
import '../Game.css';

const GameCircle = ({id, color, onCircleClicked}) => {

  return (
    <div 
      className="gameCircle"
      style={{backgroundColor: color || 'white'}}
      onClick={() => onCircleClicked(id)}
    />
  );
};

export default GameCircle;