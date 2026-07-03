import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import BookRide from "./pages/BookRide";
import RideHistory from "./pages/RideHistory";
import Profile from "./pages/Profile";
import DriverLogin from "./pages/DriverLogin";
import DriverHome from "./pages/DriverHome";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Users from "./pages/Users";
import Drivers from "./pages/Drivers";
import Rides from "./pages/Rides";
import Reports from "./pages/Reports";
import MyRides from "./pages/MyRides";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/bookride" element={<BookRide />} />
        <Route path="/history" element={<RideHistory />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/driverlogin" element={<DriverLogin />} />
        <Route path="/driver" element={<DriverHome />} />

        <Route path="/adminlogin" element={<AdminLogin />} />

        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/drivers" element={<Drivers />} />
        <Route path="/rides" element={<Rides />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/myrides" element={<MyRides />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;