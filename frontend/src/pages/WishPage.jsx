import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaStar, FaGift, FaHome, FaSpinner } from 'react-icons/fa';
import axios from 'axios';
import Stars from '../components/Stars';
import Confetti from '../components/Confetti';
import { getRelationById, getRandomMessage, getGreetingTemplate } from '../constants/relations';
import './WishPage.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const WishPage = () => {
  const { uniqueId } = useParams();
  const [wish, setWish] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showContent, setShowContent] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [defaultMessage, setDefaultMessage] = useState('');

  useEffect(() => {
    const fetchWish = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/wishes/${uniqueId}`);
        setWish(response.data);
        
        // Get a random default message for this relation
        const relation = response.data.relation || 'friend';
        setDefaultMessage(getRandomMessage(relation));
        
        setTimeout(() => {
          setShowContent(true);
          setShowConfetti(true);
        }, 500);
      } catch (err) {
        setError('Wish not found or expired');
      } finally {
        setLoading(false);
      }
    };

    fetchWish();
  }, [uniqueId]);

  if (loading) {
    return (
      <div className="wish-page loading-page">
        <Stars />
        <motion.div
          className="loading-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <FaSpinner className="spinner-icon" />
          <p>Loading your special wish...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !wish) {
    return (
      <div className="wish-page error-page">
        <Stars />
        <motion.div
          className="error-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="error-icon">😢</div>
          <h2>Oops!</h2>
          <p>{error || 'Something went wrong'}</p>
          <Link to="/" className="home-link">
            <FaHome /> Go Home
          </Link>
        </motion.div>
      </div>
    );
  }

  const relation = getRelationById(wish.relation || 'friend');
  const greeting = getGreetingTemplate(wish.relation || 'friend');
  const displayMessage = wish.message || defaultMessage;

  return (
    <div className="wish-page" style={{ '--relation-color': relation.color }}>
      <Stars />
      <Confetti trigger={showConfetti} />

      <div className="wish-content-wrapper">
        <AnimatePresence>
          {showContent && (
            <>
              <motion.div
                className="fireworks-text"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, type: 'spring' }}
              >
                <motion.div
                  className="celebration-icons"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <FaStar className="icon gold" />
                  <span className="relation-badge" style={{ background: relation.gradient }}>
                    {relation.emoji} {relation.label}
                  </span>
                  <FaStar className="icon gold" />
                </motion.div>
              </motion.div>

              <motion.div
                className="year-display"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <motion.span
                  className="year-text"
                  animate={{
                    textShadow: [
                      '0 0 20px #ffd700, 0 0 40px #ffd700',
                      '0 0 60px #ffd700, 0 0 100px #a855f7',
                      '0 0 20px #ffd700, 0 0 40px #ffd700',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  2026
                </motion.span>
              </motion.div>

              <motion.h1
                className="happy-new-year"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Happy New Year
              </motion.h1>

              <motion.div
                className="recipient-section"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <p className="dear-text">{greeting.salutation}</p>
                <motion.h2
                  className="recipient-name"
                  style={{ color: relation.color }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {wish.recipientName}
                </motion.h2>
              </motion.div>

              <motion.div
                className="message-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.8 }}
                style={{ borderColor: `${relation.color}40` }}
              >
                <div className="message-decoration">
                  <motion.span 
                    className="decoration-emoji"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {relation.emoji}
                  </motion.span>
                </div>
                
                <div className="message-content">
                  <p className="personal-message">{displayMessage}</p>
                </div>

                <div className="sender-section">
                  <p className="with-love">{greeting.closing},</p>
                  <motion.p
                    className="sender-name"
                    animate={{ 
                      color: ['#ffd700', relation.color, '#a855f7', '#ffd700']
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    {wish.senderName}
                  </motion.p>
                </div>
              </motion.div>

              <motion.div
                className="decorative-elements"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
              >
                <div className="sparkle sparkle-1">✨</div>
                <div className="sparkle sparkle-2">🎆</div>
                <div className="sparkle sparkle-3">🎇</div>
                <div className="sparkle sparkle-4">✨</div>
                <div className="sparkle sparkle-5">🎊</div>
              </motion.div>

              <motion.div
                className="bottom-section"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.8 }}
              >
                <Link to="/" className="create-own-btn" style={{ background: relation.gradient }}>
                  <FaGift /> Create Your Own Wish
                </Link>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WishPage;
