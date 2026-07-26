import { useEffect, useState } from "react";
import api from "../services/api";
import { updateDriverLocation } from "../services/driverService";

function DriverHome() {

    const [rides, setRides] = useState([]);

    useEffect(() => {
        loadPendingRides();
    }, []);

    const loadPendingRides = async () => {

        try {

            const response = await api.get("/rides/pending");

            setRides(response.data.rides);

        } catch (error) {

            console.log(error);

            alert("Failed to Load Pending Rides");

        }

    };

    const acceptRide = async (rideId) => {

        try {

            alert("Sending API Request");

            const token = localStorage.getItem("driverToken");

            console.log("Driver Token:", token);

            if (!token) {

                alert("Driver Token Not Found");

                return;

            }

            const response = await api.put(
                `/rides/accept/${rideId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(response.data);

            alert(response.data.message);

            loadPendingRides();

        } catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Accept Failed");

        }

    };
const sendLocation = () => {

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            try {

                await updateDriverLocation(

                    position.coords.latitude,

                    position.coords.longitude

                );

                console.log("Driver Location Updated");

            }

            catch (error) {

                console.log(error);

            }

        },

        (error) => {

            console.log(error);

        }

    );

};
    return (

        <div className="container mt-5">

            <h2 className="text-center mb-4">
                🚖 Driver Dashboard
            </h2>

            <table className="table table-bordered">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Pickup</th>
                        <th>Destination</th>
                        <th>Fare</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {rides.length === 0 ? (

                        <tr>
                            <td colSpan="5" className="text-center">
                                No Pending Rides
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

                                    <button
                                        className="btn btn-success"
                                        onClick={() => acceptRide(ride.id)}
                                    >
                                        Accept
                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}

export default DriverHome;