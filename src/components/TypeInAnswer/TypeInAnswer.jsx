import { useState } from 'react';
import { motion } from 'framer-motion';
import './TypeInAnswer.css';

export default function TypeInAnswer({ onAnswer, isAnswered, isCorrect, correctAnswer }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !isAnswered) {
      onAnswer(inputValue);
    }
  };

  return (
    <form className="type-in-answer" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <motion.input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your answer..."
          disabled={isAnswered}
          className={isAnswered ? (isCorrect ? 'correct' : 'incorrect') : ''}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          autoFocus
        />
        {!isAnswered && (
          <motion.button
            type="submit"
            className="submit-button"
            disabled={!inputValue.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Submit
          </motion.button>
        )}
      </div>

      {isAnswered && !isCorrect && (
        <motion.p
          className="correct-answer-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          The correct answer was: <strong>{correctAnswer}</strong>
        </motion.p>
      )}
    </form>
  );
}
