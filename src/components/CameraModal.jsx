import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Camera, X, RefreshCw, Check } from 'lucide-react';

const CameraModal = ({ isOpen, onClose, onCapture }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [error, setError] = useState(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Tidak bisa mengakses kamera. Pastikan kamu sudah memberikan izin.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
      setCapturedImage(null);
    }
    return () => stopCamera();
  }, [isOpen]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      const dataUrl = canvas.toDataURL('image/png');
      setCapturedImage(dataUrl);
      stopCamera();
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    startCamera();
  };

  const handleConfirm = () => {
    onCapture();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <Button variant="ghost" size="icon" className="absolute top-2 right-2 rounded-full" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
            <h2 className="text-xl font-bold text-center mb-4 gradient-text">Analisis Ekspresi</h2>
            <div className="aspect-video bg-slate-200 rounded-lg overflow-hidden relative flex items-center justify-center">
              {error && <p className="text-red-500 text-center p-4">{error}</p>}
              {!error && (
                <>
                  <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover ${capturedImage ? 'hidden' : 'block'}`}></video>
                  {capturedImage && <img-replace src={capturedImage} alt="Captured expression" className="w-full h-full object-cover" />}
                  <canvas ref={canvasRef} className="hidden"></canvas>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-center space-x-4">
              {!capturedImage ? (
                <Button onClick={handleCapture} disabled={!stream} className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-full px-6 py-3">
                  <Camera className="w-5 h-5 mr-2" />
                  Ambil Gambar
                </Button>
              ) : (
                <>
                  <Button onClick={handleRetake} variant="outline" className="rounded-full">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Ulangi
                  </Button>
                  <Button onClick={handleConfirm} className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-full">
                    <Check className="w-4 h-4 mr-2" />
                    Konfirmasi
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CameraModal;