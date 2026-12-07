// =====================================================================================
// Imports

import {
    Routes,
    Route
} from 'react-router-dom';

import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import EmployeeLayout from '../layouts/EmployeeLayout';

import ProtectedRoute from './ProtectedRoute';

import HomePage from '../pages/public/HomePage';
import NotFoundPage from '../pages/public/NotFoundPage';
import EmergencyPage from '../pages/emergency/EmergencyPage';

import LoginPage from '../pages/auth/LoginPage';
import RegisterCompanyPage from '../pages/auth/RegisterCompanyPage';
import RegisterInvitedUserPage from '../pages/auth/RegisterInvitedUserPage';
import AccessDeniedPage from '../pages/auth/AccessDeniedPage';

import SelectCompanyPage from '../pages/auth/SelectCompanyPage';
import NoMembershipPage from '../pages/auth/NoMembershipPage';
import MyInvitationsPage from '../pages/auth/MyInvitationsPage';

import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminEmployeesPage from '../pages/admin/AdminEmployeesPage';
import AdminInvitationsPage from '../pages/admin/AdminInvitationsPage';

import EmployeeDashboardPage from '../pages/employee/EmployeeDashboardPage';
import EmployeeClinicalProfilePage from '../pages/employee/EmployeeClinicalProfilePage';
import EmployeeCredentialsPage from '../pages/employee/EmployeeCredentialsPage';

// =====================================================================================
// Main Component

function AppRoutes() {

    return (

        <Routes>

            {/* Emergency Routes */}

            <Route
                path="/emergency/:token"
                element={<EmergencyPage />}
            />

            <Route
                path="/emergency"
                element={<EmergencyPage />}
            />

            {/* Institutional Routes */}

            <Route element={<PublicLayout />}>

                <Route
                    index
                    element={<HomePage />}
                />

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

                <Route
                    path="/register/invitation"
                    element={<RegisterInvitedUserPage />}
                />

            </Route>

            {/* Authentication Routes */}

            <Route
                path="/login"
                element={<LoginPage />}
            />

            <Route
                path="/register/company"
                element={<RegisterCompanyPage />}
            />

            {/* Authenticated Routes */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/access-denied"
                    element={<AccessDeniedPage />}
                />

                <Route
                    path="/select-company"
                    element={<SelectCompanyPage />}
                />

                <Route
                    path="/no-membership"
                    element={<NoMembershipPage />}
                />

                <Route
                    path="/my-invitations"
                    element={<MyInvitationsPage />}
                />

            </Route>

            {/* Administrator Routes */}

            <Route
                element={
                    <ProtectedRoute allowedRoles={['admin']} />
                }
            >

                <Route element={<AdminLayout />}>

                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboardPage />}
                    />

                    <Route
                        path="/admin/employees"
                        element={<AdminEmployeesPage />}
                    />

                    <Route
                        path="/admin/invitations"
                        element={<AdminInvitationsPage />}
                    />

                </Route>

            </Route>

            {/* Employee Routes */}

            <Route
                element={
                    <ProtectedRoute allowedRoles={['employee']} />
                }
            >

                <Route element={<EmployeeLayout />}>

                    <Route
                        path="/employee/dashboard"
                        element={<EmployeeDashboardPage />}
                    />

                    <Route
                        path="/employee/clinical-profile"
                        element={<EmployeeClinicalProfilePage />}
                    />

                    <Route
                        path="/employee/credentials"
                        element={<EmployeeCredentialsPage />}
                    />

                </Route>

            </Route>

        </Routes>

    );

}

// =====================================================================================
// Export

export default AppRoutes;