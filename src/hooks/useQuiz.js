import { useState, useCallback, useMemo } from 'react';
import { shuffleArray } from '../utils/shuffleArray';

export function useQuiz(category) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const shuffledQuestions = useMemo(() => {
    return shuffleArray(category.questions);
  }, [category]);

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const isComplete = currentQuestionIndex >= shuffledQuestions.length;

  const checkAnswer = useCallback((userAnswer) => {
    if (isAnswered) return null;

    let isCorrect = false;

    if (category.answerType === 'type-in') {
      const normalizedUserAnswer = userAnswer.trim().toLowerCase();
      const acceptedAnswers = currentQuestion.acceptedAnswers || [currentQuestion.answer];
      isCorrect = acceptedAnswers.some(
        accepted => accepted.toLowerCase() === normalizedUserAnswer
      );
    } else {
      isCorrect = userAnswer === currentQuestion.answer;
    }

    setIsAnswered(true);
    setLastAnswerCorrect(isCorrect);
    setAnsweredQuestions(prev => prev + 1);

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    return isCorrect;
  }, [category.answerType, currentQuestion, isAnswered]);

  const nextQuestion = useCallback(() => {
    setCurrentQuestionIndex(prev => prev + 1);
    setIsAnswered(false);
    setLastAnswerCorrect(null);
  }, []);

  const resetQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnsweredQuestions(0);
    setLastAnswerCorrect(null);
    setIsAnswered(false);
  }, []);

  return {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions: shuffledQuestions.length,
    score,
    answeredQuestions,
    lastAnswerCorrect,
    isAnswered,
    isComplete,
    checkAnswer,
    nextQuestion,
    resetQuiz,
  };
}
