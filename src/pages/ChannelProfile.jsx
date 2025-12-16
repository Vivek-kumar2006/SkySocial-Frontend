import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { UserPlus, Edit3, Mail, Users, Video } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../utils/axiosInstance';
import Button from '../components/Button';

function ChannelProfile() {
    const { username } = useParams(); // Get username from URL (e.g., /c/vivek)
    const { user: currentUser } = useAuth(); // Logged-in user
    const [channel, setChannel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchChannel = async () => {
            try {
                // Connects to your backend: router.route("/c/:username")
                const res = await axiosInstance.get(`/users/c/${username}`);
                setChannel(res.data.data);
            } catch (err) {
                setError("Channel not found");
            } finally {
                setLoading(false);
            }
        };

        if (username) fetchChannel();
    }, [username]);

    if (loading) return <div className="text-center mt-20 text-primary">Loading Profile...</div>;
    if (error) return <div className="text-center mt-20 text-red-500">{error}</div>;

    // Check if the logged-in user owns this profile
    const isOwner = currentUser?.username === channel.username;

    return (
        <div className="w-full max-w-6xl mx-auto space-y-6">
            
            {/* --- PROFILE HEADER CARD --- */}
            <div className="bg-cardWhite rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
                
                {/* 1. Cover Image */}
                <div className="h-48 md:h-64 w-full bg-sky-100 relative group">
                    {channel.coverImage ? (
                        <img 
                            src={channel.coverImage} 
                            alt="Cover" 
                            className="w-full h-full object-cover" 
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-primary/30 font-bold text-4xl">
                            SkySocial
                        </div>
                    )}
                    
                    {/* Edit Cover Button (Owner Only) */}
                    {isOwner && (
                        <button className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm">
                            <Edit3 size={18} />
                        </button>
                    )}
                </div>

                {/* 2. Profile Info Section */}
                <div className="px-6 md:px-10 pb-8">
                    <div className="flex flex-col md:flex-row items-center md:items-end -mt-16 md:-mt-20 gap-6">
                        
                        {/* Avatar */}
                        <div className="relative group">
                            <img 
                                src={channel.avatar} 
                                alt={channel.username} 
                                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-[6px] border-white object-cover shadow-md bg-white" 
                            />
                            {isOwner && (
                                <button className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm">
                                    <Edit3 size={24} />
                                </button>
                            )}
                        </div>

                        {/* Text Info */}
                        <div className="flex-1 text-center md:text-left space-y-1 mb-2">
                            <h1 className="text-3xl font-bold text-textMain">{channel.fullname}</h1>
                            <p className="text-textLight font-medium">@{channel.username}</p>
                            <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-textLight mt-2">
                                <span className="flex items-center gap-1">
                                    <Users size={16} /> {channel.subscribersCount} subscribers
                                </span>
                                <span className="flex items-center gap-1">
                                    <Video size={16} /> {channel.channelsSubscribedToCount || 0} subscribed
                                </span>
                            </div>
                            <div className="flex items-center justify-center md:justify-start gap-1 text-sm text-textLight">
                                <Mail size={16} /> {channel.email}
                            </div>
                        </div>

                        {/* Action Button */}
                        <div className="mb-4">
                            {isOwner ? (
                                <Button className="bg-gray-100 text-textMain hover:bg-gray-200 border border-gray-200">
                                    Manage Channel
                                </Button>
                            ) : (
                                <Button className={`flex items-center gap-2 ${channel.isSubscribed ? "bg-gray-200 text-textMain" : "bg-primary text-white"}`}>
                                    <UserPlus size={18} />
                                    {channel.isSubscribed ? "Subscribed" : "Subscribe"}
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- CONTENT TABS --- */}
            <div className="border-b border-gray-200 flex gap-8 px-4 text-textLight font-medium bg-cardWhite rounded-t-xl sticky top-16 z-10">
                <button className="py-4 border-b-2 border-primary text-primary">Videos</button>
                <button className="py-4 hover:text-textMain">Playlists</button>
                <button className="py-4 hover:text-textMain">About</button>
            </div>

            {/* --- VIDEO GRID --- */}
            <div className="bg-cardWhite min-h-[300px] p-8 rounded-b-xl shadow-sm text-center">
                {/* Since we haven't built 'getChannelVideos' yet, we show a placeholder */}
                <div className="flex flex-col items-center justify-center text-textLight py-10">
                    <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center mb-4 text-primary">
                        <Video size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-textMain">No videos yet</h3>
                    <p className="max-w-xs mx-auto mt-2">
                        {isOwner 
                            ? "Upload a video to get started with your channel!" 
                            : "This user hasn't uploaded any videos yet."}
                    </p>
                    {isOwner && (
                        <Button className="mt-6" onClick={() => alert("Open Upload Modal")}>
                            Upload Video
                        </Button>
                    )}
                </div>
            </div>

        </div>
    );
}

export default ChannelProfile;