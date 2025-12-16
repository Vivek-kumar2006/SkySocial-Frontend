import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { X, UploadCloud, Image as ImageIcon, Film } from 'lucide-react';
import Button from './Button';
import Input from './Input';
import axiosInstance from '../utils/axiosInstance';

function UploadVideoModal({ onClose }) {
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const [uploading, setUploading] = useState(false);
    
    // Watch files to show previews
    const videoFile = watch("videoFile");
    const thumbnailFile = watch("thumbnail");

    const publishVideo = async (data) => {
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("title", data.title);
            formData.append("description", data.description);
            formData.append("videoFile", data.videoFile[0]);
            formData.append("thumbnail", data.thumbnail[0]);

            // Make sure your backend route matches this exactly
            await axiosInstance.post("/videos/publish", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            alert("Video Published Successfully!");
            onClose(); 
            window.location.reload(); // Reload to show new video in feed
        } catch (error) {
            console.error("Upload failed", error);
            alert("Failed to upload video. Check console.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-textMain">Upload Video</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
                        <X size={24} className="text-textLight" />
                    </button>
                </div>

                {/* Scrollable Form Area */}
                <div className="overflow-y-auto p-6 space-y-6">
                    <form id="upload-form" onSubmit={handleSubmit(publishVideo)}>
                        
                        {/* Video Drop Zone */}
                        <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${videoFile?.[0] ? 'border-primary bg-sky-50' : 'border-gray-300 hover:border-primary/50'}`}>
                            <input 
                                type="file" 
                                id="video-upload" 
                                accept="video/*"
                                className="hidden" 
                                {...register("videoFile", { required: true })}
                            />
                            <label htmlFor="video-upload" className="cursor-pointer flex flex-col items-center gap-2">
                                {videoFile?.[0] ? (
                                    <>
                                        <Film size={48} className="text-primary" />
                                        <span className="text-primary font-medium">{videoFile[0].name}</span>
                                    </>
                                ) : (
                                    <>
                                        <div className="w-16 h-16 bg-sky-100 text-primary rounded-full flex items-center justify-center mb-2">
                                            <UploadCloud size={32} />
                                        </div>
                                        <span className="text-lg font-semibold text-textMain">Click to upload video</span>
                                        <span className="text-sm text-textLight">MP4, WebM, MKV</span>
                                    </>
                                )}
                            </label>
                            {errors.videoFile && <p className="text-red-500 text-sm mt-2">Video file is required</p>}
                        </div>

                        {/* Thumbnail Drop Zone */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-textLight">Thumbnail</label>
                            <div className="border border-gray-200 rounded-lg p-2 flex items-center gap-4">
                                <input 
                                    type="file" 
                                    id="thumb-upload" 
                                    accept="image/*"
                                    className="hidden" 
                                    {...register("thumbnail", { required: true })}
                                />
                                <label htmlFor="thumb-upload" className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium text-textMain transition">
                                    Select Image
                                </label>
                                <span className="text-sm text-textLight truncate">
                                    {thumbnailFile?.[0] ? thumbnailFile[0].name : "No file chosen"}
                                </span>
                            </div>
                            {errors.thumbnail && <p className="text-red-500 text-sm">Thumbnail is required</p>}
                        </div>

                        {/* Text Fields */}
                        <Input 
                            label="Title" 
                            placeholder="Give your video a catchy title" 
                            {...register("title", { required: true })}
                        />
                        
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-textLight pl-1">Description</label>
                            <textarea 
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 text-textMain focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all h-32 resize-none"
                                placeholder="Tell viewers about your video..."
                                {...register("description", { required: true })}
                            ></textarea>
                        </div>
                    </form>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                    <Button 
                        onClick={onClose} 
                        bgColor="bg-white" 
                        textColor="text-textMain" 
                        className="border border-gray-200 hover:bg-gray-100"
                    >
                        Cancel
                    </Button>
                    <Button 
                        type="submit" 
                        form="upload-form"
                        disabled={uploading}
                        className="min-w-[120px]"
                    >
                        {uploading ? "Uploading..." : "Publish Video"}
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default UploadVideoModal;