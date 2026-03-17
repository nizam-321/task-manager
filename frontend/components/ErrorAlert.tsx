'use client';

import { AlertCircle, X } from 'lucide-react';

interface ErrorAlertProps {
  message: string;
  onClose: () => void;
}

export default function ErrorAlert({ message, onClose }: ErrorAlertProps) {
  if (!message) return null;

  return (
    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex items-center gap-3 animate-fade-in">
      <AlertCircle className="w-5 h-5 flex-shrink-0" />
      <p className="text-sm font-medium flex-1">{message}</p>
      <button 
        onClick={onClose}
        className="p-1 hover:bg-red-100 rounded-full transition-colors"
        aria-label="Close error message"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
