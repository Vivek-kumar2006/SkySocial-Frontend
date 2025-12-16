import React from 'react';
import { Link } from 'react-router-dom';

function VideoCard({ video }) {
    // Helper to format duration
    const formatDuration = (seconds) => {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    return (
      <div className="group flex flex-col gap-3">
            
            {/* 1. THUMBNAIL with Hover Zoom & Shadow */}
            <Link to={`/watch/${video._id}`} className="relative aspect-video rounded-2xl overflow-hidden shadow-sm group-hover:shadow-xl group-hover:shadow-indigo-500/10 transition-all duration-300">
                <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-md">
                    {formatDuration(video.duration)}
                </div>
                {/* Play Icon Overlay (Visible on Hover) */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                </div>
            </Link>

            {/* 2. INFO SECTION */}
            <div className="flex gap-3 px-1">
                {/* Avatar with Ring */}
                <Link to={`/c/${video.owner?.username}`} className="flex-shrink-0">
                    <img 
                        src={video.owner?.avatar} 
                        alt="avatar" 
                        className="w-10 h-10 rounded-full object-cover border-2 border-transparent group-hover:border-primary transition-colors"
                    />
                </Link>

                <div className="flex flex-col">
                    {/* Title */}
                    <Link to={`/watch/${video._id}`}>
                        <h3 className="font-bold text-gray-900 leading-snug line-clamp-2 text-base group-hover:text-primary transition-colors">
                            {video.title}
                        </h3>
                    </Link>

                    {/* Metadata */}
                    <div className="text-sm text-gray-500 mt-1 font-medium">
                        <Link to={`/c/${video.owner?.username}`} className="hover:text-gray-800 transition-colors">
                            {video.owner?.username}
                        </Link>
                        <div className="flex items-center gap-1">
                            <span>{video.views} views</span>
                            <span className="text-[10px]">•</span>
                            <span>{new Date(video.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default VideoCard;


// import React from 'react';
// import { Link } from 'react-router-dom';

// function VideoCard({ video }) {
//     // Helper to format duration (optional logic)
//     const formatDuration = (seconds) => {
//         const min = Math.floor(seconds / 60);
//         const sec = Math.floor(seconds % 60);
//         return `${min}:${sec < 10 ? '0' : ''}${sec}`;
//     };

//     return (
//         <div className="group flex flex-col gap-3 cursor-pointer">
//             {/* Thumbnail */}
//             <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
//                 <img 
//                     src={video.thumbnail} 
//                     alt={video.title} 
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                 />
//                 <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
//                     {formatDuration(video.duration)}
//                 </span>
//             </div>

//             {/* Info */}
//             <div className="flex gap-3">
//                 <Link to={`/c/${video.owner.username}`}>
//                     <img 
//                         src={video.owner.avatar} 
//                         alt="avatar" 
//                         className="w-9 h-9 rounded-full object-cover border border-white shadow-sm"
//                     />
//                 </Link>
//                 <div className="flex flex-col">
//                     <h3 className="font-semibold text-textMain line-clamp-2 leading-tight group-hover:text-primary transition-colors">
//                         {video.title}
//                     </h3>
//                     <Link to={`/c/${video.owner.username}`} className="text-sm text-textLight mt-1 hover:text-textMain">
//                         {video.owner.username}
//                     </Link>
//                     <div className="text-xs text-textLight mt-0.5">
//                         {video.views} views • {video.createdAt}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default VideoCard;    1 and 2 were all set