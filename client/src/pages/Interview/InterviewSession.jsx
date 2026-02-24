import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { Mic, MicOff, Video, VideoOff, Phone, Clock, AlertCircle } from 'lucide-react';
import '../../styles/pages/interview-session.css';

const InterviewSession = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [showWarning, setShowWarning] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const res = await api.get(`/interviews/${interviewId}`);
        setInterview(res.data.data);
        startCamera();
        startTimer();
      } catch (error) {
        console.error('Error fetching interview:', error);
      }
    };

    fetchInterview();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, [interviewId]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setShowWarning(true);
    }
  };

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);
  };

  const toggleCamera = () => {
    if (videoRef.current?.srcObject) {
      const videoTracks = videoRef.current.srcObject.getVideoTracks();
      videoTracks.forEach(track => (track.enabled = !track.enabled));
      setIsCameraOn(!isCameraOn);
    }
  };

  const toggleMicrophone = () => {
    if (videoRef.current?.srcObject) {
      const audioTracks = videoRef.current.srcObject.getAudioTracks();
      audioTracks.forEach(track => (track.enabled = !track.enabled));
      setIsMicOn(!isMicOn);
    }
  };

  const toggleRecording = () => {
    if (!isRecording) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = videoRef.current?.videoWidth || 640;
      canvas.height = videoRef.current?.videoHeight || 480;

      const stream = videoRef.current?.srcObject;
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        console.log('Recording saved:', blob);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } else {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    }
  };

  const handleEndInterview = async () => {
    try {
      await api.post(`/interviews/${interviewId}/analyze`, {
        transcription: transcript,
        duration: timeElapsed,
      });

      setIsEnded(true);
      setTimeout(() => {
        navigate(`/interviews/${interviewId}/results`);
      }, 2000);
    } catch (error) {
      console.error('Error ending interview:', error);
    }
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!interview) {
    return <div className="interview-loading">Loading interview...</div>;
  }

  return (
    <div className="interview-session-container">
      {/* Header */}
      <div className="interview-header">
        <div className="interview-title">
          <h1>{interview.company || 'Mock Interview'}</h1>
          <p>{interview.position || interview.interviewType}</p>
        </div>

        <div className="interview-timer">
          <Clock size={24} />
          <span>{formatTime(timeElapsed)}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="interview-content">
        {/* Video Section */}
        <div className="interview-video-section">
          <video
            ref={videoRef}
            autoPlay
            muted
            className="interview-video"
          />

          {!isCameraOn && <div className="camera-off-overlay">Camera Off</div>}
        </div>

        {/* Question Section */}
        <div className="interview-question-section">
          <div className="question-container">
            <h3>Question {currentQuestion + 1}</h3>
            <p className="question-text">
              {interview.questions?.[currentQuestion] ||
                'Please wait for the next question...'}
            </p>

            <div className="question-info">
              <p>Speak your answer clearly.</p>
              <p>You have unlimited time to answer.</p>
            </div>
          </div>

          {/* Transcript */}
          <div className="transcript-section">
            <h4>Your Response</h4>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Your transcription will appear here..."
              className="transcript-textarea"
              disabled
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="interview-controls">
        <div className="control-buttons">
          <Button
            variant={isMicOn ? 'primary' : 'danger'}
            size="md"
            onClick={toggleMicrophone}
            icon={isMicOn ? Mic : MicOff}
          >
            {isMicOn ? 'Mic On' : 'Mic Off'}
          </Button>

          <Button
            variant={isCameraOn ? 'primary' : 'danger'}
            size="md"
            onClick={toggleCamera}
            icon={isCameraOn ? Video : VideoOff}
          >
            {isCameraOn ? 'Camera On' : 'Camera Off'}
          </Button>

          <Button
            variant={isRecording ? 'danger' : 'primary'}
            size="md"
            onClick={toggleRecording}
          >
            {isRecording ? 'Stop Recording' : 'Start Recording'}
          </Button>
        </div>

        <div className="navigation-buttons">
          {currentQuestion > 0 && (
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
            >
              Previous
            </Button>
          )}

          {currentQuestion < (interview.questions?.length || 1) - 1 ? (
            <Button
              variant="primary"
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
            >
              Next Question
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleEndInterview}
              icon={Phone}
            >
              End Interview
            </Button>
          )}
        </div>
      </div>

      {/* Warning Modal */}
      <Modal isOpen={showWarning} onClose={() => setShowWarning(false)} title="Camera Access Required">
        <div className="modal-warning">
          <AlertCircle size={48} color="var(--warning)" />
          <p>We couldn't access your camera or microphone.</p>
          <p>Please ensure you've granted the necessary permissions.</p>
        </div>
      </Modal>

      {/* End Interview Modal */}
      <Modal
        isOpen={isEnded}
        onClose={() => {}}
        title="Interview Completed"
      >
        <div className="modal-success">
          <div className="success-icon">✓</div>
          <p>Your interview has been submitted for analysis.</p>
          <p>Redirecting to results...</p>
        </div>
      </Modal>
    </div>
  );
};

export default InterviewSession;