import { useNavigate } from 'react-router-dom';
import { authService } from '../utils/auth';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const categories = [
    {
      id: 'apps-mods',
      title: 'Apps & Mods',
      description: 'Premium apps and mods for competitive exam preparation',
      icon: '📱',
      path: '/apps-mods'
    },
    {
      id: 'class-8',
      title: 'Class 8 Resources',
      description: 'Sample papers, question banks, and AI study tools',
      icon: '📚',
      path: '/class-8'
    }
  ];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>EducationFree</h1>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="user-info-card">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <h2>{user?.name}</h2>
            <div className="user-contact-info">
              <p><span className="info-label">Email:</span> {user?.email}</p>
              <p><span className="info-label">Contact:</span> {user?.contact}</p>
            </div>
          </div>
        </div>

        <div className="categories-section">
          <h2 className="section-title">Available Categories</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <div
                key={category.id}
                className="category-card"
                onClick={() => navigate(category.path)}
              >
                <div className="category-icon">{category.icon}</div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <button className="btn-view">View Resources</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
