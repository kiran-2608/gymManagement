import { Navigate, Route, Routes } from "react-router-dom";
import LoadingSpinner from "./components/LoadingSpinner";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/authStore";
import { useEffect } from "react";

import DashboardPage from "./Pages/DashboardPage";
import LoginPage from "./Pages/LoginPage";
import ForgotPasswordPage from "./Pages/ForgotPasswordPage";
import EmailVerificationPage from "./Pages/EmailVerificationPage";
import ResetPasswordPage from "./Pages/ResetPasswordPage";
import SignUpPage from "./Pages/SignUpPage";
import MembersPage from "./Pages/MembersPage";
import AddMemberPage from "./Pages/AddMemberModal";
import PaymentsPage from "./Pages/PaymentsPage";
import TrainersPage from "./Pages/TrainersPage"; // 1. Import the new page

// protect routes that require authentication
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, user } = useAuthStore();

    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (!user.isVerified) return <Navigate to="/verify-email" replace />;

    return children;
};

// redirect authenticated users
const RedirectAuthenticatedUser = ({ children }) => {
    const { isAuthenticated, user } = useAuthStore();

    if (isAuthenticated && user.isVerified) {
        return <Navigate to="/" replace />;
    }

    return children;
};

function App() {
    const { isCheckingAuth, checkAuth } = useAuthStore();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    if (isCheckingAuth) return <LoadingSpinner />;

    return (
        <div className="min-h-screen bg-black text-white">
            <Routes>
                {/* --- Main Dashboard --- */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <DashboardPage />
                        </ProtectedRoute>
                    }
                />

                {/* --- AUTH ROUTES --- */}
                <Route path="/signup" element={<RedirectAuthenticatedUser><SignUpPage /></RedirectAuthenticatedUser>} />
                <Route path="/login" element={<RedirectAuthenticatedUser><LoginPage /></RedirectAuthenticatedUser>} />
                <Route path="/verify-email" element={<EmailVerificationPage />} />
                <Route path="/forgot-password" element={<RedirectAuthenticatedUser><ForgotPasswordPage /></RedirectAuthenticatedUser>} />
                <Route path="/reset-password/:token" element={<RedirectAuthenticatedUser><ResetPasswordPage /></RedirectAuthenticatedUser>} />

                {/* --- GYM MANAGEMENT ROUTES (All Protected) --- */}
                <Route 
                    path="/view-members" 
                    element={<ProtectedRoute><MembersPage /></ProtectedRoute>} 
                />

				<Route 
    path="/add-member" 
    element={<ProtectedRoute><AddMemberPage /></ProtectedRoute>} 
/>
                
                <Route 
                    path="/trainers" 
                    element={<ProtectedRoute><TrainersPage /></ProtectedRoute>} 
                />


                <Route 
                    path="/payments" 
                    element={<ProtectedRoute><PaymentsPage /></ProtectedRoute>} 
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <Toaster />
        </div>
    );
}

export default App;