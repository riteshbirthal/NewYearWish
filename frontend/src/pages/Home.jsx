import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaGift, FaShareAlt, FaCopy, FaCheck, FaStar, FaUsers } from 'react-icons/fa';
import axios from 'axios';
import Stars from '../components/Stars';
import Fireworks from '../components/Fireworks';
import { RELATIONS, getRelationById } from '../constants/relations';
import './Home.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Home = () => {
  const [formData, setFormData] = useState({
    recipientName: '',
    senderName: '',
    relation: 'friend',
    message: '',
  });
  const [generatedLink, setGeneratedLink] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRelationSelect = (relationId) => {
    setFormData((prev) => ({ ...prev, relation: relationId }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.recipientName.trim() || !formData.senderName.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/wishes`, {
        recipientName: formData.recipientName.trim(),
        senderName: formData.senderName.trim(),
        relation: formData.relation,
        message: formData.message.trim(),
      });

      const wishLink = `${window.location.origin}/wish/${response.data.uniqueId}`;
      setGeneratedLink(wishLink);
      setShowForm(false);
    } catch (error) {
      console.error('Error creating wish:', error);
      alert('Failed to create wish. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Happy New Year 2026!',
        text: `${formData.senderName} sent you a special New Year wish!`,
        url: generatedLink,
      });
    } else {
      copyToClipboard();
    }
  };

  const createAnother = () => {
    setFormData({ recipientName: '', senderName: '', relation: 'friend', message: '' });
    setGeneratedLink('');
    setShowForm(true);
  };

  const selectedRelation = getRelationById(formData.relation);

  return (
    <div className="home-container">
      <Stars />
      <Fireworks />
      
      <div className="content-wrapper">
        <motion.div
          className="hero-section"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.div
            className="year-badge"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FaStar className="star-icon" />
            <span>2026</span>
            <FaStar className="star-icon" />
          </motion.div>
          
          <motion.h1
            className="main-title"
            animate={{ 
              textShadow: [
                '0 0 20px #ffd700, 0 0 40px #ffd700',
                '0 0 40px #ffd700, 0 0 80px #ffd700, 0 0 100px #a855f7',
                '0 0 20px #ffd700, 0 0 40px #ffd700'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Happy New Year
          </motion.h1>
          
          <motion.p
            className="subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Create personalized wishes for your loved ones
          </motion.p>
        </motion.div>

        <AnimatePresence mode="wait">
          {showForm ? (
            <motion.div
              key="form"
              className="card-container"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <div className="card">
                <div className="card-header">
                  <FaGift className="card-icon" />
                  <h2>Create Your Wish</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="wish-form">
                  <div className="form-group">
                    <label>
                      <FaUsers className="label-icon" />
                      Select Relationship *
                    </label>
                    <div className="relation-grid">
                      {RELATIONS.map((relation) => (
                        <motion.button
                          key={relation.id}
                          type="button"
                          className={`relation-btn ${formData.relation === relation.id ? 'active' : ''}`}
                          onClick={() => handleRelationSelect(relation.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            '--relation-color': relation.color,
                            '--relation-gradient': relation.gradient,
                          }}
                        >
                          <span className="relation-emoji">{relation.emoji}</span>
                          <span className="relation-label">{relation.label}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="recipientName">
                      <FaHeart className="label-icon" />
                      {selectedRelation.label}'s Name *
                    </label>
                    <input
                      type="text"
                      id="recipientName"
                      name="recipientName"
                      value={formData.recipientName}
                      onChange={handleInputChange}
                      placeholder={`Enter your ${selectedRelation.label.toLowerCase()}'s name`}
                      required
                      maxLength={50}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="senderName">
                      <FaStar className="label-icon" />
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="senderName"
                      name="senderName"
                      value={formData.senderName}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      required
                      maxLength={50}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">
                      <FaGift className="label-icon" />
                      Personal Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Add a special message or leave empty for a beautiful default message..."
                      rows={3}
                      maxLength={500}
                    />
                    <span className="hint-text">
                      Leave empty to use a beautiful pre-written message for {selectedRelation.label.toLowerCase()}
                    </span>
                  </div>

                  <motion.button
                    type="submit"
                    className="submit-btn"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ background: selectedRelation.gradient }}
                  >
                    {isLoading ? (
                      <span className="loading-spinner" />
                    ) : (
                      <>
                        <FaGift /> Generate Wish Link
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              className="card-container"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <div className="card success-card">
                <div className="success-header">
                  <motion.div
                    className="success-icon"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    style={{ background: selectedRelation.gradient }}
                  >
                    <span style={{ fontSize: '2rem' }}>{selectedRelation.emoji}</span>
                  </motion.div>
                  <h2>Wish Created!</h2>
                  <p>Share this magical link with your {selectedRelation.label.toLowerCase()} <strong>{formData.recipientName}</strong></p>
                </div>

                <div className="link-container">
                  <input
                    type="text"
                    value={generatedLink}
                    readOnly
                    className="link-input"
                  />
                  <div className="link-actions">
                    <motion.button
                      className="action-btn copy-btn"
                      onClick={copyToClipboard}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {copied ? <FaCheck /> : <FaCopy />}
                      {copied ? 'Copied!' : 'Copy'}
                    </motion.button>
                    <motion.button
                      className="action-btn share-btn"
                      onClick={shareLink}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaShareAlt /> Share
                    </motion.button>
                  </div>
                </div>

                <motion.button
                  className="create-another-btn"
                  onClick={createAnother}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Create Another Wish
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.footer
          className="footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <p>Made with <FaHeart className="heart-icon" /> for New Year 2026</p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Home;
