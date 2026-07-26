import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");

        alert("Logged Out Successfully");

        navigate("/");

    };

    return (

        <div className="container mt-5">

            <h2 className="text-center mb-5">
                🚖 Ride Booking Dashboard
            </h2>

            <div className="row">

                <div className="col-md-3">

                    <div className="card shadow p-4 text-center">

                        <h4>🚖</h4>

                        <h5>Book Ride</h5>

                        <button
                            className="btn btn-primary mt-3"
                            onClick={() => navigate("/bookride")}
                        >
                            Open
                        </button>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow p-4 text-center">

                        <h4>📜</h4>

                        <h5>Ride History</h5>

                        <button
                            className="btn btn-success mt-3"
                            onClick={() => navigate("/history")}
                        >
                            Open
                        </button>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow p-4 text-center">

                        <h4>👤</h4>

                        <h5>Profile</h5>

                        <button
                            className="btn btn-warning mt-3"
                            onClick={() => navigate("/profile")}
                        >
                            Open
                        </button>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow p-4 text-center">

                        <h4>🚪</h4>

                        <h5>Logout</h5>

                        <button
                            className="btn btn-danger mt-3"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Home;