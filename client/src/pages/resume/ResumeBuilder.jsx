import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import useForm from '../../hooks/useForm';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Card from '../../components/ui/Card';
import { Download, Eye, Save, Plus, X } from 'lucide-react';
import '../../styles/pages/resume-builder.css';

const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (resumeId) {
      const fetchResume = async () => {
        try {
          const res = await api.get(`/resume/${resumeId}`);
          setResume(res.data.data);
        } catch (error) {
          console.error('Error fetching resume:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchResume();
    } else {
      setLoading(false);
    }
  }, [resumeId]);

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm(
      resume || {
        title: 'My Resume',
        targetRole: '',
        template: 'modern-blue',
        contact: {
          name: '',
          email: '',
          phone: '',
          location: '',
        },
        summary: '',
        experience: [],
        education: [],
        skills: [],
        projects: [],
        certifications: [],
      },
      async (formValues) => {
        try {
          if (resumeId) {
            await api.put(`/resume/${resumeId}`, formValues);
          } else {
            await api.post('/resume', formValues);
          }
          navigate('/resume');
        } catch (error) {
          console.error('Error saving resume:', error);
        }
      },
      (values) => {
        const formErrors = {};
        if (!values.contact?.name) {
          formErrors.name = 'Name is required';
        }
        return formErrors;
      }
    );

  if (loading) {
    return <div className="resume-loading">Loading resume builder...</div>;
  }

  return (
    <div className={`resume-builder ${previewMode ? 'preview-mode' : 'edit-mode'}`}>
      {/* Header */}
      <div className="resume-builder-header">
        <div>
          <h1>Resume Builder</h1>
          <p>Create an ATS-optimized professional resume</p>
        </div>
        <div className="header-actions">
          <Button
            variant={previewMode ? 'outline' : 'primary'}
            icon={Eye}
            onClick={() => setPreviewMode(!previewMode)}
          >
            {previewMode ? 'Edit' : 'Preview'}
          </Button>
          <Button
            variant="primary"
            icon={Save}
            loading={isSubmitting}
            onClick={handleSubmit}
          >
            Save Resume
          </Button>
          <Button
            variant="outline"
            icon={Download}
          >
            Download PDF
          </Button>
        </div>
      </div>

      <div className="resume-builder-wrapper">
        {/* Editor */}
        {!previewMode && (
          <div className="resume-editor">
            <form onSubmit={handleSubmit} className="editor-form">
              {/* Basic Info */}
              <Card padding="lg" className="form-section">
                <h2>Contact Information</h2>
                <div className="form-row">
                  <Input
                    label="Full Name"
                    name="contact.name"
                    value={values.contact?.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.name && errors.name}
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    name="contact.email"
                    value={values.contact?.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-row">
                  <Input
                    label="Phone"
                    name="contact.phone"
                    value={values.contact?.phone}
                    onChange={handleChange}
                  />
                  <Input
                    label="Location"
                    name="contact.location"
                    value={values.contact?.location}
                    onChange={handleChange}
                  />
                </div>
              </Card>

              {/* Professional Summary */}
              <Card padding="lg" className="form-section">
                <h2>Professional Summary</h2>
                <textarea
                  name="summary"
                  value={values.summary}
                  onChange={handleChange}
                  placeholder="Write a brief summary of your professional background..."
                  rows="4"
                  className="form-textarea"
                />
              </Card>

              {/* Experience */}
              <Card padding="lg" className="form-section">
                <div className="section-header">
                  <h2>Work Experience</h2>
                  <Button size="sm" icon={Plus} variant="primary">
                    Add Experience
                  </Button>
                </div>
                {values.experience?.map((exp, idx) => (
                  <div key={idx} className="experience-item">
                    <div className="item-header">
                      <h3>{exp.company}</h3>
                      <Button size="sm" variant="ghost" icon={X} />
                    </div>
                    <div className="form-row">
                      <Input
                        label="Company"
                        value={exp.company}
                        onChange={(e) => {
                          const newExp = [...values.experience];
                          newExp[idx].company = e.target.value;
                        }}
                      />
                      <Input
                        label="Position"
                        value={exp.position}
                      />
                    </div>
                  </div>
                ))}
              </Card>

              {/* Education */}
              <Card padding="lg" className="form-section">
                <div className="section-header">
                  <h2>Education</h2>
                  <Button size="sm" icon={Plus} variant="primary">
                    Add Education
                  </Button>
                </div>
              </Card>

              {/* Skills */}
              <Card padding="lg" className="form-section">
                <div className="section-header">
                  <h2>Skills</h2>
                  <Button size="sm" icon={Plus} variant="primary">
                    Add Skill
                  </Button>
                </div>
              </Card>

              {/* Projects */}
              <Card padding="lg" className="form-section">
                <div className="section-header">
                  <h2>Projects</h2>
                  <Button size="sm" icon={Plus} variant="primary">
                    Add Project
                  </Button>
                </div>
              </Card>
            </form>
          </div>
        )}

        {/* Preview */}
        {previewMode && (
          <div className="resume-preview">
            <div className="resume-document">
              {/* Resume Content */}
              <div className="resume-header">
                <h1>{values.contact?.name}</h1>
                <div className="contact-info">
                  <span>{values.contact?.email}</span>
                  <span>•</span>
                  <span>{values.contact?.phone}</span>
                  <span>•</span>
                  <span>{values.contact?.location}</span>
                </div>
              </div>

              {values.summary && (
                <div className="resume-section">
                  <h2>Professional Summary</h2>
                  <p>{values.summary}</p>
                </div>
              )}

              {values.experience?.length > 0 && (
                <div className="resume-section">
                  <h2>Work Experience</h2>
                  {values.experience.map((exp, idx) => (
                    <div key={idx} className="resume-item">
                      <div className="item-header">
                        <h3>{exp.position}</h3>
                        <span className="date">2020 - Present</span>
                      </div>
                      <p className="company">{exp.company}</p>
                      <p>{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {values.skills?.length > 0 && (
                <div className="resume-section">
                  <h2>Skills</h2>
                  <div className="skills-list">
                    {values.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeBuilder;