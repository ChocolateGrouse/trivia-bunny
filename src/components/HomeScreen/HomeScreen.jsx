import { useState } from 'react';
import { motion } from 'framer-motion';
import Bunny from '../Bunny/Bunny';
import SpeechBubble from '../SpeechBubble/SpeechBubble';
import CategoryDropdown from '../CategoryDropdown/CategoryDropdown';
import { categories } from '../../data';
import './HomeScreen.css';

export default function HomeScreen({ onStartQuiz }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleStart = () => {
    if (selectedCategory) {
      onStartQuiz(selectedCategory);
    }
  };

  return (
    <div className="home-screen">
      <motion.h1
        className="title"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Trivia Bunny
      </motion.h1>

      <motion.div
        className="bunny-section"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <SpeechBubble>
          Pick a category to play!
        </SpeechBubble>
        <Bunny mood="idle" />
      </motion.div>

      <motion.div
        className="controls"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <CategoryDropdown
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {selectedCategory && (
          <motion.button
            className="start-button"
            onClick={handleStart}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Quiz!
          </motion.button>
        )}
      </motion.div>
    </div>
  );
}
