import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { uploadContent } from "../services/content.service";
import { Input } from "../components/UI/Input";
import { Select } from "../components/UI/Select";
import { Button } from "../components/UI/Button";
import toast from "react-hot-toast";
import { UploadCloud, FileImage, X, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/gif"];

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  subject: z.string().min(2, "Subject is required"),
  description: z.string().optional(),
  rotationDuration: z.string().optional(),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
}).refine((data) => {
  return new Date(data.endTime) > new Date(data.startTime);
}, {
  message: "End time must be after start time",
  path: ["endTime"]
});

export default function Upload() {
  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm({
    resolver: zodResolver(schema),
  });
  const navigate = useNavigate();
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [fileError, setFileError] = useState("");
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const validateAndSetFile = (file) => {
    setFileError("");
    
    if (!file) {
      setSelectedFile(null);
      setPreview(null);
      return false;
    }
    
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setFileError("Only JPG, PNG, and GIF files are allowed.");
      return false;
    }
    
    if (file.size > MAX_FILE_SIZE) {
      setFileError("File size must be less than 10MB.");
      return false;
    }
    
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    return true;
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    validateAndSetFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSetFile(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  React.useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const onSubmit = async (data) => {
    if (!selectedFile) {
      setFileError("File upload is required");
      return;
    }

    try {
      setIsUploading(true);
      
      const contentData = {
        title: data.title,
        subject: data.subject,
        description: data.description,
        rotationDuration: data.rotationDuration,
        startTime: data.startTime,
        endTime: data.endTime,
        fileInfo: {
          name: selectedFile.name,
          type: selectedFile.type,
          size: selectedFile.size
        }
      };

      await uploadContent(contentData);
      toast.success("Content uploaded successfully and is pending review!");
      navigate("/teacher/my-content");
    } catch (error) {
      toast.error("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Upload Content</h1>
        <p className="mt-2 text-gray-600">Share your educational material to be broadcasted to students.</p>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Title *" {...register("title")} error={errors.title?.message} placeholder="e.g. Advanced Calculus Ch 4" />
            <Select 
              label="Subject *" 
              {...register("subject")} 
              error={errors.subject?.message}
              options={[
                { value: "", label: "Select a subject..." },
                { value: "Mathematics", label: "Mathematics" },
                { value: "Science", label: "Science" },
                { value: "History", label: "History" },
                { value: "English", label: "English" },
                { value: "Computer Science", label: "Computer Science" },
                { value: "Geography", label: "Geography" },
              ]}
            />
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                {...register("description")} 
                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-3 min-h-[100px] text-sm"
                placeholder="Provide a brief description of the content..."
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Scheduling</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input label="Start Time *" type="datetime-local" {...register("startTime")} error={errors.startTime?.message} />
            <Input label="End Time *" type="datetime-local" {...register("endTime")} error={errors.endTime?.message} />
            <Input label="Rotation Duration (min)" type="number" min="1" {...register("rotationDuration")} placeholder="e.g. 5" />
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Media Upload *</h2>
          
          <div 
            className={`mt-2 flex justify-center rounded-xl border-2 border-dashed px-6 py-12 transition-all duration-200
              ${isDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-gray-400 bg-gray-50/50'}
              ${preview ? 'hidden' : 'block'}
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="text-center cursor-pointer">
              <UploadCloud className="mx-auto h-12 w-12 text-gray-400" aria-hidden="true" />
              <div className="mt-4 flex text-sm leading-6 text-gray-600 justify-center">
                <span className="relative rounded-md font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
                  <span>Upload a file</span>
                  <input ref={fileInputRef} type="file" className="sr-only" onChange={handleFileChange} accept="image/jpeg,image/png,image/gif" />
                </span>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs leading-5 text-gray-500 mt-2">JPG, PNG, GIF up to 10MB</p>
            </div>
          </div>

          {fileError && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" /> {fileError}
            </p>
          )}

          {preview && (
            <div className="mt-4 relative rounded-xl overflow-hidden border border-gray-200 bg-gray-50 group">
              <img src={preview} alt="Preview" className="w-full h-auto max-h-[400px] object-contain" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <button 
                  type="button" 
                  onClick={removeFile}
                  className="bg-white/10 hover:bg-white/20 text-white rounded-full p-3 backdrop-blur-md transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <div className="flex items-center text-white">
                  <FileImage className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium truncate">{selectedFile?.name}</span>
                  <span className="text-xs text-gray-300 ml-auto">{(selectedFile?.size / 1024 / 1024).toFixed(2)} MB</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-4 pb-12">
          <Button 
            type="button" 
            variant="outline" 
            className="mr-4" 
            onClick={() => navigate('/teacher/dashboard')}
            disabled={isUploading}
          >
            Cancel
          </Button>
          <Button type="submit" size="lg" isLoading={isUploading} className="min-w-[150px]">
            {isUploading ? "Uploading..." : "Submit for Review"}
          </Button>
        </div>
      </form>
    </div>
  );
}