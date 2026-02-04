import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./Home/Home";
import Navbar from "./Home/components/Navbar";
import StudentLogin from "./Student/Login";
import StudentRegister from "./Student/Register";
import AdminLogin from "./Admin/Login";
import AdminRegister from "./Admin/Regesiter";
import StudentDashboard from "./Student/Dashboard/StudentDashobard";
import RaiseComplaint from "./Student/Dashboard/RaiseComplaint";
import MyComplaints from "./Student/Dashboard/MyComplaints";
import AdminDashboard from "./Admin/Dahboard/AdminDashboard";

function App() {
  const location = useLocation();

  // Jahan Navbar hide karna ho
  const hideNavbarRoutes = ["/student/dashboard"];

  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/register" element={<StudentRegister />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />

        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/raise-complaint" element={<RaiseComplaint />} />
        <Route path="/student/my-complaints" element={<MyComplaints />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;
