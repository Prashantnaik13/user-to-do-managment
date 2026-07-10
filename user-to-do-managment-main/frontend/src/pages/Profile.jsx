import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { userAPI } from '../utils/api';

function Profile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const data = await userAPI.getProfile();
      setName(data.user.name);
      setEmail(data.user.email);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const data = await userAPI.updateProfile({ name, email });
      localStorage.setItem('user', JSON.stringify(data.user));
      setMessage('Profile updated successfully');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="profile-card">
          <h1>Update Profile</h1>

          {loading ? (
            <p className="loading-text">Loading profile...</p>
          ) : (
            <>
              {error && <div className="error-msg">{error}</div>}
              {message && <div className="success-msg">{message}</div>}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary">Save Changes</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
