import { Link } from 'react-router-dom';
import '../styles/pages/not-found.css';

const ServerError = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-card">
        <h1 className="not-found-title">500</h1>
        <p className="not-found-subtitle">Server Error — something went wrong on our side.</p>
        <div className="not-found-actions">
          <Link to="/">
            <button className="btn btn-primary">Go Home</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServerError;
