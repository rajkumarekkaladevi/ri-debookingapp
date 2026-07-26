import { useEffect, useState } from "react";
import api from "../services/api";

function MyRides() {

    const [rides, setRides] = useState([]);

    useEffect(() => {
        loadMyRides();
    }, []);

    const loadMyRides = async () => {

        try {

            const token = localStorage.getItem("driverToken");

            const response = await api.get("/drivers/rides", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setRides(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to Load Driver Rides");

        }

    };

    const startRide = async (rideId) => {

        try {

            const token = localStorage.getItem("driverToken");

            await api.put(
                `/rides/start/${rideId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Ride Started");

            loadMyRides();

        } catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Failed to Start Ride");

        }

    };

    const endRide = async (rideId) => {

        try {

            const token = localStorage.getItem("driverToken");

            await api.put(
                `/rides/end/${rideId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Ride Completed");

            loadMyRides();

        } catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Failed to End Ride");

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="text-center mb-4">
                🚖 My Rides
            </h2>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Pickup</th>
                        <th>Destination</th>
                        <th>Fare</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {rides.length === 0 ? (

                        <tr>

                            <td colSpan="6" className="text-center">
                                No Assigned Rides
                            </td>

                        </tr>

                    ) : (

                        rides.map((ride) => (

                            <tr key={ride.id}>

                                <td>{ride.id}</td>

                                <td>{ride.pickup}</td>

                                <td>{ride.destination}</td>

                                <td>₹{ride.fare}</td>

                                <td>

                                    {ride.status === "pending" && (
                                        <span className="badge bg-warning">
                                            Pending
                                        </span>
                                    )}

                                    {ride.status === "accepted" && (
                                        <span className="badge bg-info">
                                            Accepted
                                        </span>
                                    )}

                                    {ride.status === "started" && (
                                        <span className="badge bg-primary">
                                            Started
                                        </span>
                                    )}

                                    {ride.status === "completed" && (
                                        <span className="badge bg-success">
                                            Completed
                                        </span>
                                    )}

                                </td>

                                <td>

                                    {ride.status === "accepted" && (

                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => startRide(ride.id)}
                                        >
                                            Start Ride
                                        </button>

                                    )}

                                    {ride.status === "started" && (

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => endRide(ride.id)}
                                        >
                                            End Ride
                                        </button>

                                    )}

                                    {ride.status === "completed" && (

                                        <span className="text-success">
                                            ✅ Ride Completed
                                        </span>

                                    )}

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}

export default MyRides;