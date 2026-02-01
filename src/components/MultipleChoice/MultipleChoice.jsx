import { motion } from 'framer-motion';
import './MultipleChoice.css';

export default function MultipleChoice({ options, onAnswer, isAnswered, correctAnswer, selectedAnswer }) {
  const getButtonClass = (option) => {
    if (!isAnswered) return '';
    if (option === correctAnswer) return 'correct';
    if (option === selectedAnswer && option !== correctAnswer) return 'incorrect';
    return 'disabled';
  };

  return (
    <div className="multiple-choice">
      {options.map((option, index) => (
        <motion.button
          key={index}
          className={`choice-button ${getButtonClass(option)}`}
          onClick={() => !isAnswered && onAnswer(option)}
          disabled={isAnswered}
          whileHover={!isAnswered ? { scale: 1.02 } : {}}
          whileTap={!isAnswered ? { scale: 0.98 } : {}}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <span className="choice-letter">{String.fromCharCode(65 + index)}</span>
          <span className="choice-text">{option}</span>
        </motion.button>
      ))}
    </div>
  );
}
