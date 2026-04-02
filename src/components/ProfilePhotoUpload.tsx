import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Upload, X, Check, RotateCcw, Plus } from 'lucide-react';

interface ProfilePhotoUploadProps {
  currentPhoto: string;
  onPhotoChange: (photoDataUrl: string) => void;
}

export default function ProfilePhotoUpload({ currentPhoto, onPhotoChange }: ProfilePhotoUploadProps) {
  const [showModal, setShowModal] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  const startCamera = async () => {
    setPreviewPhoto(null);
    setCapturedPhoto(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 480, height: 480 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
    } catch {
      alert('Camera access denied.');
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = 300;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const size = Math.min(video.videoWidth, video.videoHeight);
    const sx = (video.videoWidth - size) / 2;
    const sy = (video.videoHeight - size) / 2;
    ctx.drawImage(video, sx, sy, size, size, 0, 0, 300, 300);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedPhoto(dataUrl);
    stopCamera();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    e.target.value = '';
    stopCamera();
    setCapturedPhoto(null);

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const size = Math.min(img.width, img.height);
        const sx = (img.width - size) / 2;
        const sy = (img.height - size) / 2;
        ctx.drawImage(img, sx, sy, size, size, 0, 0, 300, 300);
        setPreviewPhoto(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const confirmPhoto = (photo: string) => {
    onPhotoChange(photo);
    localStorage.setItem('profilePhoto', photo);
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setCapturedPhoto(null);
    setPreviewPhoto(null);
    stopCamera();
  };

  const photoToConfirm = capturedPhoto || previewPhoto;

  return (
    <>
      {/* Avatar with + badge */}
      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="relative group w-24 h-24 rounded-full overflow-hidden cyber-border flex-shrink-0 mx-auto block focus:outline-none"
      >
        <img src={currentPhoto} alt="Profile" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Plus className="w-6 h-6 text-primary" />
        </div>
        <div className="absolute bottom-0 right-0 w-7 h-7 bg-primary rounded-full flex items-center justify-center border-2 border-background">
          <Plus className="w-3.5 h-3.5 text-primary-foreground" />
        </div>
      </button>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-xl p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass p-6 rounded-2xl cyber-border w-full max-w-xs space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-black uppercase tracking-widest text-primary">Update Photo</h3>
                <button type="button" onClick={closeModal} className="p-1.5 hover:bg-foreground/5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Camera view */}
              {cameraActive && (
                <div className="space-y-3">
                  <div className="rounded-xl overflow-hidden cyber-border aspect-square">
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={capturePhoto} className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground font-bold text-xs rounded-xl">
                      <Camera className="w-4 h-4" /> Capture
                    </button>
                    <button type="button" onClick={stopCamera} className="px-4 py-3 bg-foreground/5 text-xs font-bold rounded-xl hover:bg-foreground/10 transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Preview */}
              {photoToConfirm && !cameraActive && (
                <div className="space-y-3">
                  <div className="rounded-xl overflow-hidden cyber-border aspect-square">
                    <img src={photoToConfirm} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => confirmPhoto(photoToConfirm)} className="flex-1 flex items-center justify-center gap-2 py-3 bg-accent text-accent-foreground font-bold text-xs rounded-xl">
                      <Check className="w-4 h-4" /> Use Photo
                    </button>
                    <button type="button" onClick={() => { setCapturedPhoto(null); setPreviewPhoto(null); }} className="px-4 py-3 bg-foreground/5 text-xs font-bold rounded-xl hover:bg-foreground/10 transition-colors">
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Actions */}
              {!cameraActive && !photoToConfirm && (
                <div className="space-y-2">
                  <div className="w-20 h-20 rounded-full overflow-hidden cyber-border mx-auto">
                    <img src={currentPhoto} alt="Current" className="w-full h-full object-cover" />
                  </div>
                  <button type="button" onClick={startCamera} className="w-full flex items-center gap-3 p-3 rounded-xl bg-foreground/5 hover:bg-foreground/10 transition-colors">
                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Camera className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-bold">Take Photo</span>
                  </button>
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full flex items-center gap-3 p-3 rounded-xl bg-foreground/5 hover:bg-foreground/10 transition-colors">
                    <div className="w-9 h-9 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Upload className="w-4 h-4 text-secondary" />
                    </div>
                    <span className="text-sm font-bold">Upload Photo</span>
                  </button>
                </div>
              )}

              <canvas ref={canvasRef} className="hidden" />
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
