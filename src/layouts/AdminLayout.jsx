// =====================================================================================
// Imports

import { useState } from 'react';

import { Outlet, useLocation } from 'react-router-dom';

import AdminSidebar from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';

import useAuth from '../hooks/useAuth';

// =====================================================================================
// Main Component

function AdminLayout() {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const { activeMembership } = useAuth();
    const { pathname } = useLocation();

    return (

        <div className="min-h-screen bg-background text-brand-navy">

            {/* Sidebar */}

            <AdminSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}

            <div className="min-w-0 lg:ml-64">

                <AdminHeader
                    onMenuClick={() => setIsSidebarOpen(true)}
                />

                <main
                    key={pathname}
                    className="mx-auto max-w-[1600px] px-5 py-6 sm:px-8 vc-fade-in"
                >

                    <Outlet key={activeMembership.id} />

                </main>

            </div>

        </div>
    );
}

// =====================================================================================
// Export

export default AdminLayout;