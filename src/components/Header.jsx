import React from 'react';
import { Search, Upload, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

function Header({ toggleSidebar, onUploadClick }) { 
    const { user } = useAuth();

    return (
        <header className="h-16 bg-cardWhite border-b border-gray-100 fixed top-0 right-0 left-0 z-50 px-4 md:px-8 flex items-center justify-between">
            {/* Left: Logo & Mobile Menu */}
            <div className="flex items-center gap-4">
                <button onClick={toggleSidebar} className="md:hidden text-textLight">
                    <Menu size={24} />
                </button>
                <Link to="/" className="text-2xl font-bold text-primary tracking-tight">
                    SkySocial
                </Link>
            </div>

            {/* Center: Search Bar */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
                <div className="relative w-full">
                    <input 
                        type="text" 
                        placeholder="Search videos..." 
                        className="w-full pl-10 pr-4 py-2 rounded-full bg-bgLight border-none text-textMain focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                    />
                    <Search size={18} className="absolute left-3 top-2.5 text-textLight" />
                </div>
            </div>

            {/* Right: Actions & Profile */}
            <div className="flex items-center gap-4">
                {/* --- FIX IS HERE: Added onClick={onUploadClick} --- */}
                <Button 
                    onClick={onUploadClick}
                    className="flex items-center gap-2 py-2 px-4 text-sm"
                >
                    <Upload size={18} />
                    <span className="hidden sm:inline">Upload</span>
                </Button>
                
                {user && (
                    <Link to={`/c/${user.username}`}>
                        <img 
                            src={user.avatar} 
                            alt={user.username} 
                            className="w-9 h-9 rounded-full object-cover border border-gray-200"
                        />
                    </Link>
                )}
            </div>
        </header>
    );
}

export default Header;