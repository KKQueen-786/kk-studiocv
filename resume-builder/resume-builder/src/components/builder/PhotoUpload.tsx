import { useState, useCallback, useRef } from 'react';
import { useResume } from '@/hooks/use-resume';
import { Button } from '@/components/ui/button';
import { UploadCloud, X } from 'lucide-react';

export function PhotoUpload() {
  const { data, updatePersonalInfo, updateSettings } = useResume();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      updatePersonalInfo({ photoUrl: url });
    };
    reader.readAsDataURL(file);
  }, [updatePersonalInfo]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  return (
    <div className="space-y-4">
      <div 
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          isDragging ? 'border-primary bg-primary/5' : 'border-slate-200 hover:border-slate-300 bg-slate-50'
        }`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFile(e.target.files[0]);
            }
          }}
        />
        
        {data.personalInfo.photoUrl ? (
          <div className="relative inline-block">
            <img 
              src={data.personalInfo.photoUrl} 
              alt="Profile" 
              className={`w-24 h-24 object-cover ${data.settings.photoShape === 'circle' ? 'rounded-full' : 'rounded-md'}`}
              style={{ border: `2px solid ${data.settings.photoBorderColor}` }}
            />
            <button 
              className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 shadow-sm hover:bg-destructive/90"
              onClick={(e) => {
                e.stopPropagation();
                updatePersonalInfo({ photoUrl: null });
              }}
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-2 text-slate-500">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border">
              <UploadCloud className="w-5 h-5 text-slate-400" />
            </div>
            <div className="text-sm font-medium">Click or drag photo here</div>
            <div className="text-xs text-slate-400">JPEG, PNG up to 2MB</div>
          </div>
        )}
      </div>

      {data.personalInfo.photoUrl && (
        <div className="grid grid-cols-2 gap-4 pt-2 border-t">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-700">Shape</label>
            <div className="flex bg-slate-100 p-1 rounded-md">
              <button 
                onClick={() => updateSettings({ photoShape: 'circle' })}
                className={`flex-1 text-xs py-1.5 rounded-sm transition-colors ${data.settings.photoShape === 'circle' ? 'bg-white shadow-sm font-medium text-primary' : 'text-slate-600'}`}
              >
                Circle
              </button>
              <button 
                onClick={() => updateSettings({ photoShape: 'square' })}
                className={`flex-1 text-xs py-1.5 rounded-sm transition-colors ${data.settings.photoShape === 'square' ? 'bg-white shadow-sm font-medium text-primary' : 'text-slate-600'}`}
              >
                Square
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-700">Border Color</label>
            <div className="flex items-center gap-2">
              <input 
                type="color" 
                value={data.settings.photoBorderColor}
                onChange={(e) => updateSettings({ photoBorderColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border-0 p-0"
              />
              <span className="text-xs text-slate-500">{data.settings.photoBorderColor}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
