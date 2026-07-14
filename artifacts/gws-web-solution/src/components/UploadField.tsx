import { useState } from "react";
import { uploadFile } from "../lib/upload";
import { Loader2, UploadCloud, Video, Image as ImageIcon } from "lucide-react";

interface UploadFieldProps {
  label: string;
  value: string | null | undefined;
  onChange: (url: string) => void;
  accept?: string;
  type?: "image" | "video";
}

export function UploadField({ label, value, onChange, accept = "image/*", type = "image" }: UploadFieldProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const objectPath = await uploadFile(file);
      onChange(objectPath);
    } catch (err) {
      console.error("Upload failed", err);
      alert("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const Icon = type === "video" ? Video : ImageIcon;
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">{label}</label>
      <div className="flex items-center gap-4">
        {value ? (
          <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-border bg-muted flex items-center justify-center shrink-0">
            {type === "image" ? (
              <img src={`${baseUrl}/api${value}`} alt="" className="w-full h-full object-cover" />
            ) : (
              <video src={`${baseUrl}/api${value}`} className="w-full h-full object-cover" />
            )}
          </div>
        ) : (
          <div className="w-24 h-24 rounded-lg border-2 border-dashed border-border bg-muted flex flex-col items-center justify-center text-muted-foreground shrink-0">
            {isUploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Icon className="w-6 h-6 mb-1" />}
            <span className="text-[10px]">{isUploading ? "Uploading" : "No file"}</span>
          </div>
        )}
        <div className="flex-1">
          <label className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors">
            {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
            {isUploading ? "Uploading..." : "Select File"}
            <input 
              type="file" 
              className="hidden" 
              accept={accept} 
              onChange={handleFileChange} 
              disabled={isUploading}
            />
          </label>
          <p className="text-xs text-muted-foreground mt-2">
            Max 50MB. {accept.replace(/\*/g, ' files')}
          </p>
        </div>
      </div>
    </div>
  );
}
