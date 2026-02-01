import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import SpeechBubble from '../SpeechBubble/SpeechBubble';
import MultipleChoice from '../MultipleChoice/MultipleChoice';
import TypeInAnswer from '../TypeInAnswer/TypeInAnswer';
import Confetti from '../Confetti/Confetti';
import { useQuiz } from '../../hooks/useQuiz';
import './QuizScreen.css';

export default function QuizScreen({ category, onBackToMenu }) {
  const {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    score,
    lastAnswerCorrect,
    isAnswered,
    isComplete,
    checkAnswer,
    nextQuestion,
  } = useQuiz(category);

  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [confettiKey, setConfettiKey] = useState(0);

  const getBunnyMood = () => {
    if (!isAnswered) return 'idle';
    return lastAnswerCorrect ? 'celebrate' : 'sad';
  };

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    const isCorrect = checkAnswer(answer);
    if (isCorrect) {
      setConfettiKey(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (isAnswered && !isComplete) {
      const timer = setTimeout(() => {
        setSelectedAnswer(null);
        nextQuestion();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isAnswered, isComplete, nextQuestion]);

  if (isComplete) {
    return (
      <div className="quiz-screen">
        <motion.button
          className="back-button"
          onClick={onBackToMenu}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back to Menu
        </motion.button>

        <div className="quiz-content">
          <SpeechBubble>
            {score >= 80 ? "Amazing! You're a trivia master!" :
             score >= 50 ? "Great job! Keep practicing!" :
             "Nice try! Want to play again?"}
          </SpeechBubble>
          <Bunny mood={score >= 50 ? 'celebrate' : 'idle'} />
        </div>

        <motion.div
          className="final-score"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <h2>Final Score</h2>
          <p className="score-display">{score} / {totalQuestions}</p>
          <motion.button
            className="play-again-button"
            onClick={onBackToMenu}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Play Again
          </motion.button>
        </motion.div>

        {score >= 80 && <Confetti trigger={true} />}
      </div>
    );
  }

  return (
    <div className="quiz-screen">
      <Confetti key={confettiKey} trigger={lastAnswerCorrect} />

      <div className="quiz-header">
        <motion.button
          className="back-button"
          onClick={onBackToMenu}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back to Menu
        </motion.button>

        <div className="quiz-info">
          <span className="category-badge">
            {category.icon} {category.name}
          </span>
          <span className="score-badge">
            Score: {score}/{currentQuestionIndex + (isAnswered ? 1 : 0)}
          </span>
          <span className="progress-badge">
            Question {currentQuestionIndex + 1}/{totalQuestions}
          </span>
        </div>
      </div>

      <div className="quiz-content">
        <SpeechBubble>
          {currentQuestion.question}
        </SpeechBubble>
        <Bunny mood={getBunnyMood()} />
      </div>

      <div className="answer-section">
        {category.answerType === 'multiple-choice' ? (
          <MultipleChoice
            options={currentQuestion.options}
            onAnswer={handleAnswer}
            isAnswered={isAnswered}
            correctAnswer={currentQuestion.answer}
            selectedAnswer={selectedAnswer}
          />
        ) : (
          <TypeInAnswer
            onAnswer={handleAnswer}
            isAnswered={isAnswered}
            isCorrect={lastAnswerCorrect}
            correctAnswer={currentQuestion.answer}
          />
        )}
      </div>
    </div>
  );
}
