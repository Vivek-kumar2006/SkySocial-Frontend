import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ThumbsUp, Share2 } from 'lucide-react';
import axiosInstance from '../utils/axiosInstance';
import Button from '../components/Button';

function VideoDetail() {
    const { videoId } = useParams();
    const [video, setVideo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                const res = await axiosInstance.get(`/videos/${videoId}`);
                setVideo(res.data.data);
            } catch (error) {
                console.error("Error fetching video:", error);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchVideo();
    }, [videoId]);

    // --- HELPER: Fix Cloudinary URLs ---
    // Forces HTTPS and ensures the format is always MP4 (playable in all browsers)
    const getCleanVideoUrl = (url) => {
        if (!url) return "";
        let newUrl = url.replace("http://", "https://");
        
        // Fix 1: If Cloudinary thinks it's an image, force it to be a video
        if (newUrl.includes("/image/upload/")) {
            newUrl = newUrl.replace("/image/upload/", "/video/upload/");
        }
        
        // Fix 2: Force MP4 format if it's not already
        if (newUrl.includes("cloudinary.com") && !newUrl.includes("/f_mp4")) {
            newUrl = newUrl.replace("/upload/", "/upload/f_mp4/");
        }
        return newUrl;
    };

    if (loading) return (
        <div className="flex justify-center items-center h-[50vh]">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (error || !video) return (
        <div className="text-center mt-20">
            <h2 className="text-xl font-bold text-textMain">Video not found</h2>
            <Link to="/" className="text-primary hover:underline mt-2 block">Back to Home</Link>
        </div>
    );

    const playableUrl = getCleanVideoUrl(video.videoFile);

    return (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 p-4">
            
            {/* LEFT COLUMN: Player & Info */}
            <div className="lg:col-span-2 space-y-4">
                
                {/* 1. Video Player */}
                <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
                    <video 
                        src={playableUrl} 
                        poster={video.thumbnail}
                        controls 
                        autoPlay 
                        className="w-full h-full object-contain"
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>

                {/* 2. Title & Actions */}
                <div className="space-y-2">
                    <h1 className="text-xl md:text-2xl font-bold text-textMain line-clamp-2">
                        {video.title}
                    </h1>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        {/* Owner Info */}
                        <div className="flex items-center gap-3">
                            <Link to={`/c/${video.owner?.username}`}>
                                <img 
                                    src={video.owner?.avatar} 
                                    alt={video.owner?.username} 
                                    className="w-10 h-10 rounded-full object-cover border border-gray-200" 
                                />
                            </Link>
                            <div>
                                <Link to={`/c/${video.owner?.username}`} className="font-semibold text-textMain hover:text-primary">
                                    {video.owner?.username}
                                </Link>
                                <p className="text-xs text-textLight">{video.owner?.subscribersCount || 0} subscribers</p>
                            </div>
                            <Button className="ml-4 bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition-colors">
                                Subscribe
                            </Button>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2">
                            <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-sm font-medium transition-colors text-textMain">
                                <ThumbsUp size={18} />
                                <span>Like</span>
                            </button>
                            <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-sm font-medium transition-colors text-textMain">
                                <Share2 size={18} />
                                <span>Share</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3. Description Box */}
                <div className="bg-gray-100/50 p-4 rounded-xl text-sm whitespace-pre-wrap">
                    <div className="font-bold text-textMain mb-2">
                        {video.views} views • {new Date(video.createdAt).toLocaleDateString()}
                    </div>
                    <p className="text-textMain leading-relaxed">{video.description}</p>
                </div>
            </div>

            {/* RIGHT COLUMN: Up Next (Placeholder) */}
            <div className="hidden lg:block space-y-4">
                <h3 className="font-bold text-textMain text-lg">Up Next</h3>
                {/* You can duplicate VideoCard logic here later for a list */}
                <div className="p-6 bg-sky-50 border border-sky-100 rounded-lg text-center">
                    <p className="text-textMain font-medium">More videos coming soon!</p>
                    <p className="text-xs text-textLight mt-1">Upload more content to populate this list.</p>
                </div>
            </div>

        </div>
    );
}

export default VideoDetail;