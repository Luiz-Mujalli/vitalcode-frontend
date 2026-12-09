// =====================================================================================
// Imports

import { useState } from 'react';

import { Outlet, useLocation } from 'react-router-dom';

import EmployeeSidebar from '../components/employee/EmployeeSidebar';
import EmployeeHeader from '../components/employee/EmployeeHeader';

import useAuth from '../hooks/useAuth';

// =====================================================================================
// Main Component

function EmployeeLayout() {

    // States

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Authentication Context

    const { activeMembership } = useAuth();
    const { pathname } = useLocation();

    // =================================================================================
    // Layout Content

    return (

        <div className="min-h-screen bg-background text-brand-navy">

            {/* Sidebar */}

            <EmployeeSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}

            <div className="min-w-0 lg:ml-64">

                <EmployeeHeader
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

export default EmployeeLayout;