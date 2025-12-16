import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import UploadVideoModal from './UploadVideoModal';

function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isUploadOpen, setIsUploadOpen] = useState(false);

    return (
        <div className="min-h-screen bg-bgLight">
            {/* 1. Header (Fixed at Top, Height = h-16) */}
            <Header 
                toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
                onUploadClick={() => setIsUploadOpen(true)}
            />

            {/* 2. Container with Top Padding (pt-16) to account for Header */}
            <div className="pt-12 flex">
                
                {/* 3. Sidebar (Fixed at Left, Width = w-64) */}
                {/* We wrap it in a div to ensure it stays fixed on the left */}
                <div className="hidden md:block w-64 fixed left-0 top-16 bottom-0 overflow-y-auto border-r border-gray-100 bg-white z-40">
                    <Sidebar isOpen={sidebarOpen} />
                </div>
                
                {/* Mobile Sidebar (Slide-over logic usually handled inside Sidebar component or here) */}
                <div className="md:hidden">
                    <Sidebar isOpen={sidebarOpen} />
                </div>

                {/* 4. Main Content */}
                {/* flex-1: Take remaining space */}
                {/* md:ml-64: On Desktop, push content 64 units (16rem) to the right to clear Sidebar */}
                <main className="flex-1 p-4 md:p-8 w-full md:ml-64 min-h-[calc(100vh-4rem)]">
                    <Outlet />
                </main>
            </div>

            {/* Upload Modal */}
            {isUploadOpen && (
                <UploadVideoModal onClose={() => setIsUploadOpen(false)} />
            )}
        </div>
    );
}

export default Layout;