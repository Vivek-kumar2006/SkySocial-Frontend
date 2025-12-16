import React, { useEffect, useState } from 'react';
import { Video, Upload } from 'lucide-react'; // Import icons
import VideoCard from '../components/VideoCard';
import axiosInstance from '../utils/axiosInstance';
import Button from '../components/Button';

function Home() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                // Connects to your backend: router.route("/").get(getAllVideos)
                const res = await axiosInstance.get('/videos');
                
                // Backend sends: new ApiResponse(200, videos, "...")
                // So the data is inside res.data.data
                setVideos(res.data.data); 
            } catch (error) {
                console.error("Error fetching videos:", error);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchVideos();
    }, []);

    // 1. Loading State
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center mt-20 space-y-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-textLight font-medium">Loading your feed...</p>
            </div>
        );
    }

    // 2. Error State
    if (error) {
        return (
            <div className="text-center mt-20">
                <p className="text-red-500 font-medium">Failed to load videos.</p>
                <button 
                    onClick={() => window.location.reload()} 
                    className="mt-4 text-primary hover:underline"
                >
                    Try Again
                </button>
            </div>
        );
    }

    // 3. Empty State (No Videos Found)
    if (videos.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center mt-20 text-center">
                <div className="w-20 h-20 bg-sky-50 rounded-full flex items-center justify-center mb-6">
                    <Video size={40} className="text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-textMain">No videos yet</h2>
                <p className="text-textLight mt-2 max-w-md">
                    Be the first to share content with the community! 
                    Click the upload button in the header to get started.
                </p>
                {/* We can trigger the modal via the Header, so we just point them there */}
                <div className="mt-8 p-4 bg-white border border-gray-100 rounded-lg shadow-sm flex items-center gap-3 text-sm text-textLight">
                    <Upload size={18} />
                    <span>Look for the "Upload" button at the top right ↗</span>
                </div>
            </div>
        );
    }

    // 4. Success State (The Grid)
    return (
        <div>
            {/* Grid Layout: 1 col mobile, 2 col tablet, 3 col desktop, 4 col large screens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-8">
                {videos.map((video) => (
                    <VideoCard key={video._id} video={video} />
                ))}
            </div>
        </div>
    );
}

export default Home;