import React, {useState} from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from './guessComponents/guessInput';
import GuessResult from './guessComponents/guessResults'

// Pick a random word on every pageload.
// To make debugging easier, we'll log the solution in the console.
const answer = sample(WORDS);
console.log({ answer });

function Game() {
  const [guesses, setGuesses] = useState([]);
  
  const handleAddGuess = (label) => {
    const newGuess = {
      label, 
      key: Math.random()
    };
    
    const nextGuesses = [...guesses, newGuess];
    setGuesses(nextGuesses);
  };

  const youWin = guesses[guesses.length - 1]?.label.toUpperCase() === answer;
  const youLose = guesses.length === 6 && !youWin
  
  return (
    <>
      <GuessResult guesses={guesses} answer={answer} />
      {
        youWin &&
        <div className="happy banner">
          <p>
            <strong>Congratulations!</strong> Got it in <strong>{guesses.length} guesses</strong>.
          </p>
        </div>
      }
      {
        youLose &&
        <div className="sad banner">
          <p>Sorry, the correct answer is <strong>{answer}</strong>.</p>
        </div>
      }
      <GuessInput disabled={youWin || youLose} handleAddGuess={handleAddGuess}/>
    </>
  );
}

export default Game;
