import React, { useState, useRef } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';

interface AudioRecorderProps {
  onRecordingComplete: (base64Audio: string | null) => void;
}

export const AudioRecorder: React.FC<AudioRecorderProps> = ({ onRecordingComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        convertBlobToBase64(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const deleteRecording = () => {
    setAudioBlob(null);
    onRecordingComplete(null);
  };

  const convertBlobToBase64 = (blob: Blob) => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:audio/webm;base64,")
      const base64Data = base64String.split(',')[1];
      onRecordingComplete(base64Data);
    };
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      {!audioBlob && (
        <button
          onClick={isRecording ? stopRecording : startRecording}
          type="button"
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl w-full font-medium transition-all ${
            isRecording 
              ? 'bg-red-50 text-red-600 border border-red-200 animate-pulse' 
              : 'bg-stone-100 text-stone-600 border border-stone-200 hover:bg-stone-200'
          }`}
        >
          {isRecording ? (
            <>
              <Square size={18} fill="currentColor" /> Stop Recording
            </>
          ) : (
            <>
              <Mic size={18} /> Tap to Voice Note
            </>
          )}
        </button>
      )}

      {audioBlob && (
        <div className="flex items-center justify-between w-full bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-emerald-700 text-sm">
          <div className="flex items-center gap-2">
            <Mic size={16} />
            <span>Voice note recorded</span>
          </div>
          <button 
            onClick={deleteRecording}
            className="text-emerald-500 hover:text-red-500 p-1"
            title="Delete recording"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </div>
  );
};