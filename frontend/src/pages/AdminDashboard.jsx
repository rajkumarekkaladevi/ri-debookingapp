import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getDashboard } from "../services/admin";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState({
        totalUsers: 0,
        totalDrivers: 0,
        totalRides: 0,
    });

    const navigate = useNavigate();

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getDashboard();

            setDashboard(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to load dashboard");

        }

    };

    const logout = () => {

        localStorage.removeItem("adminToken");

        navigate("/adminlogin");

    };

    return (

        <div className="container-fluid">

            <div className="row">

                {/* Sidebar */}

                <div className="col-md-3 bg-dark text-white vh-100 p-4">

                    <h2 className="text-center">
                        Admin Panel
                    </h2>

                    <hr />

                    <div className="d-grid gap-3">

                        <Link
                            to="/admindashboard"
                            className="btn btn-outline-light"
                        >
                            📊 Dashboard
                        </Link>

                        <Link
                            to="/users"
                            className="btn btn-outline-light"
                        >
                            👤 Users
                        </Link>

                        <Link
                            to="/drivers"
                            className="btn btn-outline-light"
                        >
                            🚖 Drivers
                        </Link>

                        <Link
                            to="/rides"
                            className="btn btn-outline-light"
                        >
                            🚕 Rides
                        </Link>

                        <Link
                            to="/reports"
                            className="btn btn-outline-light"
                        >
                            📈 Reports
                        </Link>

                        <button
                            className="btn btn-danger"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    </div>

                </div>

                {/* Main Content */}

                <div className="col-md-9 p-4">

                    <h1 className="mb-4">
                        📊 Admin Dashboard
                    </h1>

                    <div className="row">

                        {/* Users */}

                        <div className="col-md-4 mb-4">

                            <div className="card shadow text-center">

                                <div className="card-body">

                                    <h3>👤 Users</h3>

                                    <h1 className="text-primary">
                                        {dashboard.totalUsers}
                                    </h1>

                                </div>

                            </div>

                        </div>

                        {/* Drivers */}

                        <div className="col-md-4 mb-4">

                            <div className="card shadow text-center">

                                <div className="card-body">

                                    <h3>🚖 Drivers</h3>

                                    <h1 className="text-success">
                                        {dashboard.totalDrivers}
                                    </h1>

                                </div>

                            </div>

                        </div>

                        {/* Rides */}

                        <div className="col-md-4 mb-4">

                            <div className="card shadow text-center">

                                <div className="card-body">

                                    <h3>🚕 Rides</h3>

                                    <h1 className="text-danger">
                                        {dashboard.totalRides}
                                    </h1>

                                </div>

                            </div>

                        </div>

                    </div>

                    <hr />

                    <div className="card shadow">

                        <div className="card-body">

                            <h4>
                                Welcome Admin 👋
                            </h4>

                            <p>
                                Use the left menu to manage Users, Drivers,
                                Rides and Reports.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;