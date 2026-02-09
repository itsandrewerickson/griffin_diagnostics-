'use client';

import { useState, useCallback } from 'react';
import { Upload, X, File, Image, Film, Music, AlertCircle, Loader2 } from 'lucide-react';

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ACCEPTED_TYPES = {
  'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.heic'],
  'video/*': ['.mp4', '.mov', '.avi', '.webm'],
  'audio/*': ['.mp3', '.wav', '.m4a', '.ogg'],
};

interface FileUploadProps {
  onFilesChange: (files: File[]) => void;
  maxFiles?: number;
}

interface UploadedFile {
  file: File;
  id: string;
  preview?: string;
}

function getFileIcon(type: string) {
  if (type.startsWith('image/')) return Image;
  if (type.startsWith('video/')) return Film;
  if (type.startsWith('audio/')) return Music;
  return File;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function FileUpload({ onFilesChange, maxFiles = 5 }: FileUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    if (file.size > MAX_FILE_SIZE) {
      return `File "${file.name}" exceeds 50MB limit`;
    }

    const isValidType = Object.keys(ACCEPTED_TYPES).some((type) => {
      const [category] = type.split('/');
      return file.type.startsWith(category + '/');
    });

    if (!isValidType) {
      return `File "${file.name}" is not a supported type`;
    }

    return null;
  };

  const addFiles = useCallback(
    (newFiles: FileList | File[]) => {
      setError(null);
      const fileArray = Array.from(newFiles);

      // Check if adding these files would exceed the limit
      if (files.length + fileArray.length > maxFiles) {
        setError(`Maximum ${maxFiles} files allowed`);
        return;
      }

      const validFiles: UploadedFile[] = [];

      for (const file of fileArray) {
        const validationError = validateFile(file);
        if (validationError) {
          setError(validationError);
          continue;
        }

        const uploadedFile: UploadedFile = {
          file,
          id: Math.random().toString(36).substring(7),
        };

        // Create preview for images
        if (file.type.startsWith('image/')) {
          uploadedFile.preview = URL.createObjectURL(file);
        }

        validFiles.push(uploadedFile);
      }

      const updatedFiles = [...files, ...validFiles];
      setFiles(updatedFiles);
      onFilesChange(updatedFiles.map((f) => f.file));
    },
    [files, maxFiles, onFilesChange]
  );

  const removeFile = useCallback(
    (id: string) => {
      const fileToRemove = files.find((f) => f.id === id);
      if (fileToRemove?.preview) {
        URL.revokeObjectURL(fileToRemove.preview);
      }

      const updatedFiles = files.filter((f) => f.id !== id);
      setFiles(updatedFiles);
      onFilesChange(updatedFiles.map((f) => f.file));
      setError(null);
    },
    [files, onFilesChange]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      addFiles(e.dataTransfer.files);
    },
    [addFiles]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        addFiles(e.target.files);
      }
    },
    [addFiles]
  );

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
          isDragging
            ? 'border-[#3461D2] bg-[#3461D2]/5'
            : 'border-white/10 hover:border-white/20'
        }`}
      >
        <input
          type="file"
          multiple
          accept="image/*,video/*,audio/*"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={files.length >= maxFiles}
        />

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] flex items-center justify-center">
            <Upload className="w-6 h-6 text-[#3461D2]" />
          </div>
          <div>
            <p className="text-[#F0F0F0] font-medium">
              {isDragging ? 'Drop files here' : 'Drag & drop files or click to browse'}
            </p>
            <p className="text-sm text-[#A0A0A0] mt-1">
              Images, videos, and audio files up to 50MB each
            </p>
          </div>
          <p className="text-xs text-[#A0A0A0]">
            {files.length} of {maxFiles} files uploaded
          </p>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-center gap-2 text-sm text-[#D23434]">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((uploadedFile) => {
            const FileIcon = getFileIcon(uploadedFile.file.type);
            return (
              <div
                key={uploadedFile.id}
                className="flex items-center gap-3 bg-[#1A1A1A] border border-white/5 rounded-lg p-3"
              >
                {uploadedFile.preview ? (
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={uploadedFile.preview}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-[#0F0F0F] flex items-center justify-center flex-shrink-0">
                    <FileIcon className="w-5 h-5 text-[#3461D2]" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#F0F0F0] truncate">{uploadedFile.file.name}</p>
                  <p className="text-xs text-[#A0A0A0]">
                    {formatFileSize(uploadedFile.file.size)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(uploadedFile.id)}
                  className="p-1.5 rounded-lg text-[#A0A0A0] hover:text-[#D23434] hover:bg-[#D23434]/10 transition-colors"
                  aria-label="Remove file"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
