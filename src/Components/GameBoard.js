import React, {useState} from "react";
import '../Game.css';
import GameCircle from "./GameCircle";
import { iswinner  } from "../hepler";

const TOTAL_CIRCLES = 16;

const GameBoard = () => {
    const [circleColors, setCircleColors] = useState(Array(TOTAL_CIRCLES).fill(null));
    const [currentPlayer, setCurrentPlayer] = useState(1);
    const [gameOver, setGameOver] = useState(false);

    const handleCircleClick = (id) => {

        if(circleColors[id] !== null || gameOver) return;

        console.log("Circle clicked:" + id);

        if(circleColors[id] !== null) return;

        const newColors = [...circleColors];
        newColors[id] = currentPlayer == 1 ? 'blue' : 'red';
        setCircleColors(newColors);

        if(iswinner(newColors)) {
            console.log("Winner is: Player " + currentPlayer);
            setGameOver(true);
            return;
        }

        setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
    };

    const onNewGame = () => {
        console.clear();
        console.log("New game started!");
        setCircleColors(Array(TOTAL_CIRCLES).fill(null));
        setCurrentPlayer(1);
        setGameOver(false);
    };

    return (
        <div className="game-container">
            <div className="turn-indicator">
                {gameOver ? "Game Over!" : `Player ${currentPlayer} turn`}
            </div>
            <div className="gameBoard">
            {circleColors.map((color, id) => (
                <GameCircle
                    key={id}
                    id={id}
                    color={color}
                    onCircleClicked={handleCircleClick}
                />
            ))}
            </div>
            <div className="btn-container">
                <button className="new-game-btn" onClick={onNewGame}>
                New Game
            </button>
            </div>
        </div>    
    );
};



export default GameBoard;