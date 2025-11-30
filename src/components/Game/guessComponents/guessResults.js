import React, { useState } from 'react';
import Guess from './guess';
import {NUM_OF_GUESSES_ALLOWED} from '../../../constants';
import {range} from '../../../utils';


function GuessResult({guesses, answer}) {
  return (
    <div className="guess-results">
        {
            range(NUM_OF_GUESSES_ALLOWED).map(guess =>
                <Guess answer={answer} guess={guesses.length >= guess + 1 && guesses[guess].label.toUpperCase()} />
            )
        }
    </div>
  );
}

export default GuessResult;