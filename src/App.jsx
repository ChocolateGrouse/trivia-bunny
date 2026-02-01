import { useState } from 'react';
import HomeScreen from './components/HomeScreen/HomeScreen';
import QuizScreen from './components/QuizScreen/QuizScreen';
import './App.css';

function App() {
  const [screen, setScreen] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleStartQuiz = (category) => {
    setSelectedCategory(category);
    setScreen('quiz');
  };

  const handleBackToMenu = () => {
    setSelectedCategory(null);
    setScreen('home');
  };

  return (
    <div className="app">
      {screen === 'home' && (
        <HomeScreen onStartQuiz={handleStartQuiz} />
      )}
      {screen === 'quiz' && selectedCategory && (
        <QuizScreen
          category={selectedCategory}
          onBackToMenu={handleBackToMenu}
        />
      )}
    </div>
  );
}

export default App;
