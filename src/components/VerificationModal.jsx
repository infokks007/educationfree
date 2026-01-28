import { useState } from 'react';
import './VerificationModal.css';

const VerificationModal = ({ onClose, onVerify, downloadLink }) => {
  const [step, setStep] = useState(1);

  const handleOpenInstagram = () => {
    window.open('https://www.instagram.com/edutechieofficial', '_blank');
    setStep(2);
  };

  const handleVerify = () => {
    onVerify();
    setTimeout(() => {
      window.location.href = downloadLink;
    }, 500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>Instagram Verification Required</h2>
          <p>Follow us on Instagram to access this content</p>
        </div>

        <div className="modal-body">
          {step === 1 ? (
            <>
              <div className="verification-step">
                <div className="step-number">1</div>
                <p>Follow <strong>@edutechieofficial</strong> on Instagram</p>
              </div>
              <button className="btn-primary btn-instagram" onClick={handleOpenInstagram}>
                Open Instagram
              </button>
            </>
          ) : (
            <>
              <div className="verification-step">
                <div className="step-number">2</div>
                <p>Click verify after following our account</p>
              </div>
              <button className="btn-primary btn-verify" onClick={handleVerify}>
                Verify & Continue
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerificationModal;
