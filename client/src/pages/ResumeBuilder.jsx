import { useState } from 'react';
import { Plus, Download, Save } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Tabs from '../components/ui/Tabs';
import toast from 'react-hot-toast';

const ResumeBuilder = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [resume, setResume] = useState({
    personal: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
    },
    experience: [],
    education: [],
    skills: [],
  });

  const tabs = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
  ];

  const handlePersonalChange = (field, value) => {
    setResume({
      ...resume,
      personal: { ...resume.personal, [field]: value },
    });
  };

  const handleSave = async () => {
    try {
      // TODO: Save to database
      toast.success('Resume saved successfully!');
    } catch (error) {
      toast.error('Failed to save resume');
    }
  };

  const handleDownload = () => {
    // TODO: Generate PDF and download
    toast.success('Downloading your resume...');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark mb-2">Resume Builder</h1>
          <p className="text-gray-600">Create a professional resume instantly</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" onClick={handleSave} className="gap-2">
            <Save size={20} />
            Save
          </Button>
          <Button variant="primary" onClick={handleDownload} className="gap-2">
            <Download size={20} />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor */}
        <div className="lg:col-span-2">
          <Card>
            <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
              {/* Personal Info Tab */}
              {activeTab === 'personal' && (
                <div className="space-y-4">
                  <Input
                    label="Full Name"
                    placeholder="John Doe"
                    value={resume.personal.fullName}
                    onChange={(e) =>
                      handlePersonalChange('fullName', e.target.value)
                    }
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="john@example.com"
                    value={resume.personal.email}
                    onChange={(e) =>
                      handlePersonalChange('email', e.target.value)
                    }
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={resume.personal.phone}
                    onChange={(e) =>
                      handlePersonalChange('phone', e.target.value)
                    }
                  />
                  <Input
                    label="Location"
                    placeholder="New York, NY"
                    value={resume.personal.location}
                    onChange={(e) =>
                      handlePersonalChange('location', e.target.value)
                    }
                  />
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">
                      Professional Summary
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Brief summary about yourself..."
                      value={resume.personal.summary}
                      onChange={(e) =>
                        handlePersonalChange('summary', e.target.value)
                      }
                      className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Other tabs content */}
              {activeTab === 'experience' && (
                <div>
                  <Button size="sm" className="gap-2 mb-4">
                    <Plus size={16} />
                    Add Experience
                  </Button>
                  {/* Experience items will render here */}
                </div>
              )}

              {activeTab === 'education' && (
                <div>
                  <Button size="sm" className="gap-2 mb-4">
                    <Plus size={16} />
                    Add Education
                  </Button>
                  {/* Education items will render here */}
                </div>
              )}

              {activeTab === 'skills' && (
                <div>
                  <Button size="sm" className="gap-2 mb-4">
                    <Plus size={16} />
                    Add Skill
                  </Button>
                  {/* Skills items will render here */}
                </div>
              )}
            </Tabs>
          </Card>
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <Card className="bg-gradient-to-b from-gray-900 to-gray-800 text-white">
            <h3 className="text-lg font-bold mb-6">Preview</h3>

            <div className="space-y-4">
              <div>
                <h4 className="text-2xl font-bold">
                  {resume.personal.fullName || 'Your Name'}
                </h4>
                <p className="text-sm text-gray-400">
                  {resume.personal.location || 'Your Location'}
                </p>
              </div>

              {resume.personal.email && (
                <p className="text-sm">{resume.personal.email}</p>
              )}

              {resume.personal.summary && (
                <div>
                  <p className="text-sm text-gray-300">
                    {resume.personal.summary}
                  </p>
                </div>
              )}

              <div className="pt-4 text-center text-gray-400 text-xs">
                This is a preview of your resume
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;