import { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import useForm from '../hooks/useForm';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Card from '../components/ui/Card';
import { User, Mail, Phone, MapPin, Briefcase, Award, GraduationCap } from 'lucide-react';
import '../styles/pages/profile.css';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, resetForm } =
    useForm(
      {
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        location: user?.location || '',
        degree: user?.degree || '',
        branch: user?.branch || '',
        cgpa: user?.cgpa || '',
        yearOfPassing: user?.yearOfPassing || '',
        linkedinUrl: user?.linkedinUrl || '',
        githubUrl: user?.githubUrl || '',
        bio: user?.bio || '',
      },
      async (formValues) => {
        try {
          // Call API to update profile
          setSuccess('Profile updated successfully!');
          setIsEditing(false);
          setError('');
        } catch (err) {
          setError(err.message);
        }
      },
      (values) => {
        const formErrors = {};
        return formErrors;
      }
    );

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-cover"></div>

        <div className="profile-info">
          <div className="profile-avatar">
            <img
              src={user.avatar || 'https://via.placeholder.com/120'}
              alt={user.name}
            />
          </div>

          <div className="profile-details">
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            <p className="profile-bio">{user.bio || 'No bio added yet'}</p>

            {!isEditing && (
              <Button
                onClick={() => setIsEditing(true)}
                className="edit-profile-btn"
              >
                Edit Profile
              </Button>
            )}
          </div>

          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-value">{user.stats?.totalInterviews || 0}</span>
              <span className="stat-label">Interviews</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{user.stats?.averageScore || 0}%</span>
              <span className="stat-label">Avg Score</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{user.profileCompletion}%</span>
              <span className="stat-label">Complete</span>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-content">
        {success && <div className="success-message">{success}</div>}
        {error && <div className="error-message">{error}</div>}

        {isEditing ? (
          <Card padding="lg">
            <h2>Edit Profile</h2>

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-row">
                <Input
                  label="Full Name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled
                />
                <Input
                  label="Email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled
                />
              </div>

              <div className="form-row">
                <Input
                  label="Phone Number"
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  icon={Phone}
                  placeholder="+91 XXXXXXXXXX"
                />
                <Input
                  label="Location"
                  name="location"
                  value={values.location}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  icon={MapPin}
                  placeholder="City, Country"
                />
              </div>

              <div className="form-section">
                <h3>Education Details</h3>

                <div className="form-row">
                  <Input
                    label="Degree"
                    name="degree"
                    value={values.degree}
                    onChange={handleChange}
                    icon={GraduationCap}
                    placeholder="B.Tech in Computer Science"
                  />
                  <Input
                    label="Branch"
                    name="branch"
                    value={values.branch}
                    onChange={handleChange}
                    placeholder="Computer Science"
                  />
                </div>

                <div className="form-row">
                  <Input
                    label="CGPA"
                    name="cgpa"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    value={values.cgpa}
                    onChange={handleChange}
                    placeholder="8.5"
                  />
                  <Input
                    label="Year of Passing"
                    name="yearOfPassing"
                    type="number"
                    value={values.yearOfPassing}
                    onChange={handleChange}
                    placeholder="2024"
                  />
                </div>
              </div>

              <div className="form-section">
                <h3>Social Links</h3>

                <div className="form-row">
                  <Input
                    label="LinkedIn URL"
                    name="linkedinUrl"
                    value={values.linkedinUrl}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                  <Input
                    label="GitHub URL"
                    name="githubUrl"
                    value={values.githubUrl}
                    onChange={handleChange}
                    placeholder="https://github.com/yourprofile"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Bio</label>
                <textarea
                  name="bio"
                  value={values.bio}
                  onChange={handleChange}
                  placeholder="Tell us about yourself..."
                  rows="4"
                  className="profile-textarea"
                />
              </div>

              <div className="form-actions">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditing(false);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </Card>
        ) : (
          <div className="profile-sections">
            {/* Education Section */}
            <Card padding="lg">
              <h2>
                <GraduationCap size={24} />
                Education
              </h2>
              {user.degree ? (
                <div className="section-content">
                  <p className="section-text">
                    <strong>{user.degree}</strong> in {user.branch}
                  </p>
                  <p className="section-text">CGPA: {user.cgpa}/10.0</p>
                  <p className="section-text">Expected: {user.yearOfPassing}</p>
                </div>
              ) : (
                <p className="section-empty">No education details added</p>
              )}
            </Card>

            {/* Contact Section */}
            <Card padding="lg">
              <h2>
                <User size={24} />
                Contact Information
              </h2>
              {user.phone || user.location ? (
                <div className="section-content">
                  {user.phone && (
                    <p className="section-text">
                      <strong>Phone:</strong> {user.phone}
                    </p>
                  )}
                  {user.location && (
                    <p className="section-text">
                      <strong>Location:</strong> {user.location}
                    </p>
                  )}
                </div>
              ) : (
                <p className="section-empty">No contact information added</p>
              )}
            </Card>

            {/* Social Links */}
            <Card padding="lg">
              <h2>
                <Award size={24} />
                Social Links
              </h2>
              {user.linkedinUrl || user.githubUrl ? (
                <div className="section-content">
                  {user.linkedinUrl && (
                    <p className="section-text">
                      <a href={user.linkedinUrl} target="_blank" rel="noopener noreferrer">
                        LinkedIn Profile
                      </a>
                    </p>
                  )}
                  {user.githubUrl && (
                    <p className="section-text">
                      <a href={user.githubUrl} target="_blank" rel="noopener noreferrer">
                        GitHub Profile
                      </a>
                    </p>
                  )}
                </div>
              ) : (
                <p className="section-empty">No social links added</p>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;