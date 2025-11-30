import React, { useState } from 'react';


function GuessInput({handleAddGuess, disabled}) {
  const [label, setLabel] = useState('');

  return (
    <form className="guess-input-wrapper" onSubmit={event => {
          event.preventDefault();
      
          handleAddGuess(label);
          setLabel('');
        }}>
      <label htmlFor="myInput">
        Enter a guess:
      </label>
      <input
        disabled={disabled}
        autoComplete="off"
        required={true}
        type="text"
        id="myInput"
        maxLength={5}
        pattern="[A-Za-z]{5}"
        value={label}
        onChange={event => setLabel(event.target.value)}
        placeholder="Guess a word!"
      />
    </form>
  );
}

export default GuessInput;