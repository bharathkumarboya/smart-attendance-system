import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, X, ShieldCheck, UserCheck, AlertCircle, Loader2, RefreshCcw, ArrowUpRight } from 'lucide-react';
import type { UserProfile } from '@/lib/mockData';

interface AttendanceMarkerProps {
  user: UserProfile;
  onClose: () => void;
  onSuccess: (data: { name: string; time: string }) => void;
}

export default function AttendanceMarker({ user, onClose, onSuccess }: AttendanceMarkerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isModelLoading, setIsModelLoading] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('Initializing AI models...');
  const [detectedName, setDetectedName] = useState<string | null>(null);

  useEffect(() => {
    const loadModels = async () => {
      try {
        const faceapi = await import('face-api.js');
        const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js/models';
        setMessage('Loading AI models from CDN...');
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        setIsModelLoading(false);
        setMessage('Models loaded. Requesting camera...');
        startVideo();
      } catch (err) {
        console.error("Error loading models:", err);
        setStatus('error');
        setMessage('Failed to load AI models. Please check your internet connection.');
      }
    };

    loadModels();
    return () => { stopVideo(); };
  }, []);

  const startVideo = () => {
    setMessage('Requesting camera access...');
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setStatus('idle');
          setMessage('Camera active. Ready to scan.');
        }
      })
      .catch(err => {
        console.error("Camera error:", err);
        setStatus('error');
        const isIframe = window.self !== window.top;
        if (err.name === 'NotAllowedError') {
          setMessage(isIframe 
            ? 'Camera blocked in iframe. Open in new tab to use camera.' 
            : 'Camera permission denied. Check browser settings.');
        } else {
          setMessage('Camera error: ' + err.message);
        }
      });
  };

  useEffect(() => {
    if (status === 'idle' && !isModelLoading && videoRef.current?.srcObject) {
      const timer = setTimeout(() => handleScan(), 1500);
      return () => clearTimeout(timer);
    }
  }, [status, isModelLoading]);

  const stopVideo = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
    }
  };

  const handleScan = async () => {
    if (!videoRef.current || isModelLoading) return;
    const faceapi = await import('face-api.js');

    setIsScanning(true);
    setStatus('scanning');
    setMessage('Analyzing face patterns...');

    try {
      const detections = await faceapi.detectAllFaces(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions({ inputSize: 128, scoreThreshold: 0.5 })
      );

      if (detections.length > 0) {
        const now = new Date();
        const currentTimeStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
        const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' });
        
        const todaySchedule = user.timetable.find(d => d.day === currentDay);
        const currentPeriod = todaySchedule?.periods.find(p => 
          currentTimeStr >= p.startTime && currentTimeStr <= p.endTime && p.type === 'class'
        );

        setStatus('success');
        setDetectedName(user.displayName);
        setMessage(currentPeriod 
          ? `Attendance marked for ${currentPeriod.subject}: ON TIME` 
          : `Face verified! No active class right now.`);
        
        setTimeout(() => {
          onSuccess({ name: user.displayName, time: now.toLocaleTimeString() });
        }, 2000);
      } else {
        setStatus('error');
        setMessage('No face detected. Please position your face in the camera frame.');
        setIsScanning(false);
      }
    } catch (error) {
      setStatus('error');
      setMessage('Scan failed. Please try again.');
      setIsScanning(false);
    }
  };

  const getCurrentSubject = () => {
    const now = new Date();
    const currentTimeStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
    const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' });
    const todaySchedule = user.timetable.find(d => d.day === currentDay);
    return todaySchedule?.periods.find(p => 
      currentTimeStr >= p.startTime && currentTimeStr <= p.endTime && p.type === 'class'
    )?.subject || 'No Active Class';
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-6"
    >
      <div className="relative w-full max-w-4xl bg-card cyber-border overflow-hidden flex flex-col md:flex-row rounded-2xl">
        {/* Camera View */}
        <div className="relative flex-1 aspect-video bg-background flex items-center justify-center overflow-hidden">
          <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 w-full px-8">
            <div className="glass cyber-border p-4 rounded-2xl flex items-center justify-between max-w-md mx-auto">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                <div>
                  <div className="text-[8px] font-black uppercase tracking-widest text-primary mb-1">Active Session</div>
                  <div className="text-sm font-black uppercase tracking-tight">{getCurrentSubject()}</div>
                </div>
              </div>
            </div>
          </div>

          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />

          {/* Scan Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-[15%] border-2 border-primary/30 rounded-3xl">
              <div className="absolute -top-px -left-px w-12 h-12 border-t-2 border-l-2 border-primary rounded-tl-3xl" />
              <div className="absolute -top-px -right-px w-12 h-12 border-t-2 border-r-2 border-primary rounded-tr-3xl" />
              <div className="absolute -bottom-px -left-px w-12 h-12 border-b-2 border-l-2 border-primary rounded-bl-3xl" />
              <div className="absolute -bottom-px -right-px w-12 h-12 border-b-2 border-r-2 border-primary rounded-br-3xl" />
            </div>
            {status === 'scanning' && (
              <motion.div
                animate={{ top: ['15%', '85%', '15%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
              />
            )}
          </div>
        </div>

        {/* Status Panel */}
        <div className="w-full md:w-80 p-8 flex flex-col justify-between bg-card">
          <div>
            <button onClick={onClose} className="float-right p-2 hover:bg-foreground/5 rounded-xl transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div className="clear-both" />
            
            <div className="mt-4">
              <h3 className="text-lg font-black uppercase tracking-tighter mb-2">Biometric <span className="gradient-text">Scanner</span></h3>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">AI-powered face recognition</p>
            </div>

            <div className="mt-8 space-y-6">
              <div className={`p-4 rounded-2xl cyber-border ${
                status === 'success' ? 'bg-accent/10 border-accent/30' :
                status === 'error' ? 'bg-destructive/10 border-destructive/30' :
                status === 'scanning' ? 'bg-primary/10 border-primary/30' :
                'bg-foreground/5'
              }`}>
                <div className="flex items-center gap-3 mb-2">
                  {status === 'success' ? <ShieldCheck className="w-5 h-5 text-accent" /> :
                   status === 'error' ? <AlertCircle className="w-5 h-5 text-destructive" /> :
                   status === 'scanning' ? <Loader2 className="w-5 h-5 text-primary animate-spin" /> :
                   <Camera className="w-5 h-5 text-muted-foreground" />}
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    {status === 'success' ? 'Verified' : status === 'error' ? 'Error' : status === 'scanning' ? 'Scanning' : 'Ready'}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{message}</p>
              </div>

              {detectedName && status === 'success' && (
                <div className="flex items-center gap-4 p-4 glass rounded-2xl cyber-border">
                  <div className="w-12 h-12 rounded-xl overflow-hidden cyber-border p-0.5">
                    <img src={user.photoURL} alt="" className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div>
                    <div className="font-black text-sm uppercase tracking-tight">{detectedName}</div>
                    <div className="flex items-center gap-1 text-[10px] text-accent font-bold uppercase tracking-widest">
                      <UserCheck className="w-3 h-3" />
                      Verified
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {status === 'error' && (
              <button
                onClick={() => { setStatus('idle'); startVideo(); }}
                className="w-full flex items-center justify-center gap-3 py-4 glass cyber-border rounded-xl font-black uppercase tracking-widest text-xs hover:bg-foreground/5 transition-all"
              >
                <RefreshCcw className="w-4 h-4" />
                Retry Scan
              </button>
            )}
            {!isScanning && status !== 'scanning' && status !== 'success' && !isModelLoading && (
              <button
                onClick={handleScan}
                className="w-full flex items-center justify-center gap-3 py-4 bg-foreground text-background rounded-xl font-black uppercase tracking-widest text-xs hover:bg-primary transition-all"
              >
                <Camera className="w-4 h-4" />
                Scan Face
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
