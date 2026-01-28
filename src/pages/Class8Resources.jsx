import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VerificationModal from '../components/VerificationModal';
import { authService } from '../utils/auth';
import './CategoryPage.css';

const Class8Resources = () => {
  const navigate = useNavigate();
  const categoryKey = 'class-8';
  const [showModal, setShowModal] = useState(false);
  const [isVerified, setIsVerified] = useState(() => authService.isVerified(categoryKey));

  const resources = [
    {
      id: 1,
      name: 'Sample Papers',
      description: 'Complete set of sample papers for all subjects',
      icon: '📝'
    },
    {
      id: 2,
      name: 'Question Banks',
      description: 'Comprehensive question banks with solutions',
      icon: '❓'
    },
    {
      id: 3,
      name: 'AI Study Tools',
      description: 'Intelligent study tools for better preparation',
      icon: '🤖'
    },
    {
      id: 4,
      name: 'Study Materials',
      description: 'Curated notes and study materials',
      icon: '📚'
    }
  ];

  const handleAccess = () => {
    if (isVerified) {
      window.location.href = 'https://links-edutechie-official.w3spaces.com/';
    } else {
      setShowModal(true);
    }
  };

  const handleVerify = () => {
    authService.setVerified(categoryKey);
    setIsVerified(true);
    setShowModal(false);
  };

  return (
    <div className="category-container">
      <header className="category-header">
        <div className="header-content">
          <button onClick={() => navigate('/dashboard')} className="btn-back">
            ← Back
          </button>
          <h1>EducationFree</h1>
        </div>
      </header>

      <div className="category-content">
        <div className="category-hero">
          <div className="hero-icon">📚</div>
          <h2>Class 8 Resources</h2>
          <p className="hero-description">
            Complete collection of sample papers, question banks, and AI-powered study tools 
            for Class 8 students. Everything you need to excel in your academics.
          </p>
        </div>

        <div className="apps-grid">
          {resources.map(resource => (
            <div key={resource.id} className="app-card">
              <div className="app-icon">{resource.icon}</div>
              <h3>{resource.name}</h3>
              <p>{resource.description}</p>
            </div>
          ))}
        </div>

        <div className="download-section">
          <div className="download-info">
            <h3>Ready to Access?</h3>
            <p>Get instant access to all Class 8 study resources</p>
          </div>
          <button onClick={handleAccess} className="btn-download">
            {isVerified ? 'Access Resources' : 'Verify & Access'}
          </button>
        </div>
      </div>

      {showModal && (
        <VerificationModal
          onClose={() => setShowModal(false)}
          onVerify={handleVerify}
          downloadLink="https://links-edutechie-official.w3spaces.com/"
        />
      )}
    </div>
  );
};

export default Class8Resources;
