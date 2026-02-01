import { motion } from 'framer-motion';
import './Bunny.css';

const idleAnimation = {
  y: [0, -8, 0],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

const celebrateAnimation = {
  rotate: [0, -5, 5, -5, 5, 0],
  transition: {
    duration: 0.5,
    ease: "easeInOut"
  }
};

const sadAnimation = {
  x: [0, -10, 10, -10, 10, 0],
  transition: {
    duration: 0.5,
    ease: "easeInOut"
  }
};

const hatCelebrateAnimation = {
  y: [0, -20, 0],
  rotate: [0, 10, -10, 0],
  transition: {
    duration: 0.6,
    ease: "easeOut"
  }
};

export default function Bunny({ mood = 'idle' }) {
  const getBunnyAnimation = () => {
    switch (mood) {
      case 'celebrate':
        return celebrateAnimation;
      case 'sad':
        return sadAnimation;
      default:
        return idleAnimation;
    }
  };

  return (
    <motion.div
      className="bunny-container"
      animate={getBunnyAnimation()}
    >
      {/* Hat */}
      <motion.div
        className="hat"
        animate={mood === 'celebrate' ? hatCelebrateAnimation : {}}
      >
        <div className="hat-top"></div>
        <div className="hat-brim"></div>
        <div className="hat-ribbon"></div>
      </motion.div>

      {/* Bunny */}
      <div className="bunny">
        {/* Ears */}
        <motion.div
          className="ear ear-left"
          animate={mood === 'celebrate' ? { rotate: [-5, 5, -5] } : {}}
          transition={{ duration: 0.3, repeat: mood === 'celebrate' ? 2 : 0 }}
        >
          <div className="ear-inner"></div>
        </motion.div>
        <motion.div
          className="ear ear-right"
          animate={mood === 'celebrate' ? { rotate: [5, -5, 5] } : {}}
          transition={{ duration: 0.3, repeat: mood === 'celebrate' ? 2 : 0 }}
        >
          <div className="ear-inner"></div>
        </motion.div>

        {/* Face */}
        <div className="face">
          {/* Eyes */}
          <div className="eyes">
            <motion.div
              className="eye eye-left"
              animate={mood === 'sad' ? { scaleY: 0.5 } : { scaleY: 1 }}
            >
              <div className="pupil"></div>
            </motion.div>
            <motion.div
              className="eye eye-right"
              animate={mood === 'sad' ? { scaleY: 0.5 } : { scaleY: 1 }}
            >
              <div className="pupil"></div>
            </motion.div>
          </div>

          {/* Cheeks */}
          <motion.div
            className="cheek cheek-left"
            animate={mood === 'celebrate' ? { scale: 1.2, opacity: 1 } : { scale: 1, opacity: 0.7 }}
          ></motion.div>
          <motion.div
            className="cheek cheek-right"
            animate={mood === 'celebrate' ? { scale: 1.2, opacity: 1 } : { scale: 1, opacity: 0.7 }}
          ></motion.div>

          {/* Nose */}
          <div className="nose"></div>

          {/* Mouth */}
          <motion.div
            className="mouth"
            animate={mood === 'celebrate' ? { scaleY: 1.3 } : mood === 'sad' ? { scaleY: -0.8 } : { scaleY: 1 }}
          ></motion.div>
        </div>

        {/* Body */}
        <div className="body"></div>

        {/* Feet */}
        <div className="feet">
          <div className="foot foot-left"></div>
          <div className="foot foot-right"></div>
        </div>
      </div>
    </motion.div>
  );
}
