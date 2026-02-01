import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CategoryDropdown.css';

export default function CategoryDropdown({ categories, selectedCategory, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (category) => {
    onSelect(category);
    setIsOpen(false);
  };

  return (
    <div className="dropdown-container">
      <button
        className="dropdown-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedCategory ? (
          <span>
            <span className="category-icon">{selectedCategory.icon}</span>
            {selectedCategory.name}
          </span>
        ) : (
          <span>Choose a category...</span>
        )}
        <span className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="dropdown-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {categories.map((category) => (
              <motion.li
                key={category.id}
                className={`dropdown-item ${selectedCategory?.id === category.id ? 'selected' : ''}`}
                onClick={() => handleSelect(category)}
                whileHover={{ backgroundColor: '#F5EEE0' }}
              >
                <span className="category-icon">{category.icon}</span>
                {category.name}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
