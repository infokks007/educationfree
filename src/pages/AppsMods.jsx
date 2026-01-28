import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VerificationModal from '../components/VerificationModal';
import { authService } from '../utils/auth';
import './CategoryPage.css';

const AppsMods = () => {
  const navigate = useNavigate();
  const categoryKey = 'apps-mods';
  const [showModal, setShowModal] = useState(false);
  const [isVerified, setIsVerified] = useState(() => authService.isVerified(categoryKey));

  const apps = [
    {
      id: 1,
      name: 'Physics Wallah Pro',
      description: 'Premium unlocked version with AI features',
      icon: '🔬'
    },
    {
      id: 2,
      name: 'Nexttopper Premium',
      description: 'All courses unlocked with study tools',
      icon: '📖'
    },
    {
      id: 3,
      name: 'KGS Study Mod',
      description: 'Enhanced version with AI assistance',
      icon: '🎓'
    },
    {
      id: 4,
      name: 'AI Study Assistant',
      description: 'Integrated AI for better learning',
      icon: '🤖'
    }
  ];

  const handleDownload = () => {
    if (isVerified) {
      window.location.href = 'https://www.mediafire.com/file/1u8jqcotavdf93a/Apps+Mods.zip/file';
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
          <div className="hero-icon">📱</div>
          <h2>Apps & Mods</h2>
          <p className="hero-description">
            Premium apps and mods for competitive exam preparation including Physics Wallah, 
            Nexttopper, KGS, and more with integrated AI features to enhance your learning experience.
          </p>
        </div>

        <div className="apps-grid">
          {apps.map(app => (
            <div key={app.id} className="app-card">
              <div className="app-icon">{app.icon}</div>
              <h3>{app.name}</h3>
              <p>{app.description}</p>
            </div>
          ))}
        </div>

        <div className="download-section">
          <div className="download-info">
            <h3>Ready to Download?</h3>
            <p>Get access to all premium apps and mods in one package</p>
          </div>
          <button onClick={handleDownload} className="btn-download">
            {isVerified ? 'Download Now' : 'Verify & Download'}
          </button>
        </div>
      </div>

      {showModal && (
        <VerificationModal
          onClose={() => setShowModal(false)}
          onVerify={handleVerify}
          downloadLink="https://www.mediafire.com/file/1u8jqcotavdf93a/Apps+Mods.zip/file"
        />
      )}
    </div>
  );
};

export default AppsMods;
