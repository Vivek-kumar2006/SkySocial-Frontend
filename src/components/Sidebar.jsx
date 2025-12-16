import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, History, User, LogOut, Video } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Sidebar() {
    const { user, logout } = useAuth();

    const navItems = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'History', path: '/history', icon: History },
        { name: 'My Channel', path: `/c/${user?.username}`, icon: User },
    ];

    return (
        <aside className="w-64 bg-cardWhite border-r border-gray-100 h-screen fixed left-0 top-0 flex flex-col pt-20 pb-6 px-4 hidden md:flex z-40">
            <div className="space-y-2 flex-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                                isActive 
                                ? 'bg-sky-50 text-primary font-medium' 
                                : 'text-textLight hover:bg-gray-50 hover:text-primary'
                            }`
                        }
                    >
                        <item.icon size={20} />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </div>

            <button 
                onClick={logout}
                className="flex items-center gap-3 px-4 py-3 text-textLight hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            >
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </aside>
    );
}

export default Sidebar;