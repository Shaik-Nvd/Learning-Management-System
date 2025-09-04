import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import LoginReg from "./pages/auth/LoginReg"
import ResetPassword from "./pages/auth/ResetPassword"
import SendPasswordResetEmail from "./pages/auth/SendPasswordResetEmail"
import Contact from "./pages/Contact"
import Dashboard from "./Learner/Dashboard"
import Home from "./pages/Home"
import Layout from "./pages/Layout"
import {} from "react-redux"
import ProfileDetails from "./pages/auth/ProfileDetails"
import TC from "./pages/auth/T&C"
import AdminLogin from "./pages/auth/AdminLogin"
import AdminDashboard from "./Admin/AdminDashboard"
import HostDashboard from "./Host/HostDashboard"
import AdminLayout from "./pages/AdminLayout"
import NewUsers from "./Admin/NewUsers"
import AllUsers from "./Admin/AllUsers"
import VerifiedUsers from "./Admin/VerifiedUsers"
import SelectedProfile from "./Admin/SelectedProfile"
import Welcome from "./Learner/Welcome"
import HostLayout from "./pages/HostLayout"
import Hostbar from "./Host/Hostbar"
import AttendanceMonitoring from "./Host/AttendanceMonitoring"
import AttendanceMarking from "./Host/AttendanceMarking"
import HostProfile from "./Host/HostProfile"
import ApplicationManagement from "./Host/ApplicationManagement"
import DeletedUsers from "./Admin/DeletedUsers"
function App() {
    const { access_token } = useSelector((state) => state.auth)
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="admin" element={<AdminLayout />}>
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="newUsers" element={<NewUsers />} />
                        <Route path="allUsers" element={<AllUsers />} />
                        <Route
                            path="verifiedUsers"
                            element={<VerifiedUsers />}
                        />
                        <Route
                            path="selectedProfile/:id"
                            element={<SelectedProfile />}
                        />
                        <Route path="deletedUsers" element={<DeletedUsers />} />
                    </Route>
                    <Route path="host" element={<HostLayout />}>
                        <Route path="dashboard" element={<Hostbar />} />
                        <Route
                            path="attendance"
                            element={<AttendanceMonitoring />}
                        />
                        <Route
                            path="attendanceMark"
                            element={<AttendanceMonitoring />}
                        />
                        <Route path="hostProfile" element={<HostProfile />} />
                        <Route
                            path="applicationMangement"
                            element={<ApplicationManagement />}
                        />

                        <Route path="newUsers" element={<NewUsers />} />
                        <Route path="allUsers" element={<AllUsers />} />
                        <Route
                            path="verifiedUsers"
                            element={<VerifiedUsers />}
                        />
                        <Route
                            path="selectedProfile/:id"
                            element={<SelectedProfile />}
                        />
                    </Route>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="contact" element={<Contact />} />
                        <Route path="adminLogin" element={<AdminLogin />} />
                        {/* <Route path="adminDashboard" element={<AdminDashboard />} /> */}
                        <Route
                            path="login"
                            element={
                                !access_token ? (
                                    <LoginReg />
                                ) : (
                                    <Navigate to="/learner/dashboard" />
                                )
                            }
                        />
                        <Route path="T&C" element={<TC />} />
                        <Route
                            path="sendpasswordresetemail"
                            element={<SendPasswordResetEmail />}
                        />
                        <Route
                            path="api/user/reset/:id/:token"
                            element={<ResetPassword />}
                        />
                    </Route>
                    <Route path="learner" element={<Layout />}>
                        {/* <Route path="profileDetails" element={access_token ? <ProfileDetails /> : <Navigate to="/login" />} /> */}
                        <Route
                            path="profileDetails"
                            element={<ProfileDetails />}
                        />
                        <Route
                            path="dashboard"
                            element={
                                access_token ? (
                                    <Dashboard />
                                ) : (
                                    <Navigate to="/login" />
                                )
                            }
                        />
                        <Route
                            path="welcome"
                            element={
                                access_token ? (
                                    <Welcome />
                                ) : (
                                    <Navigate to="/login" />
                                )
                            }
                        />
                    </Route>
                    {/* <Route path="/dashboard" element={access_token ? <Dashboard /> : <Navigate to="/login" />} /> */}
                    {/* Route pages here that should not have navbar  */}
                    <Route
                        path="*"
                        element={<h1>Error 404 Page not found !!</h1>}
                    />
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App
