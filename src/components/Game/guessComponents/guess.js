import React, { useState } from 'react';
import { checkGuess } from '../../../game-helpers';


function Guess({guess = "", answer}) {
    const checkedGuess = checkGuess(guess, answer);

  return (
    <p className="guess">
        <span className={checkedGuess ? "cell " + checkedGuess?.[0]?.status : "cell"}>{guess[0]}</span>
        <span className={checkedGuess ? "cell " + checkedGuess?.[1]?.status : "cell"}>{guess[1]}</span>
        <span className={checkedGuess ? "cell " + checkedGuess?.[2]?.status : "cell"}>{guess[2]}</span>
        <span className={checkedGuess ? "cell " + checkedGuess?.[3]?.status : "cell"}>{guess[3]}</span>
        <span className={checkedGuess ? "cell " + checkedGuess?.[4]?.status : "cell"}>{guess[4]}</span>
    </p>
  );
}

export default Guess;