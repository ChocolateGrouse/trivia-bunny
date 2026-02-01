import './SpeechBubble.css';

export default function SpeechBubble({ children }) {
  return (
    <div className="speech-bubble">
      <div className="speech-bubble-content">
        {children}
      </div>
      <div className="speech-bubble-tail"></div>
    </div>
  );
}
