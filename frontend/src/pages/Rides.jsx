import { useEffect, useState } from "react";
import { getRides } from "../services/admin";

function Rides() {

    const [rides, setRides] = useState([]);

    useEffect(() => {
        loadRides();
    }, []);

    const loadRides = async () => {

        try {

            const response = await getRides();

            setRides(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to load rides");

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                🚕 Ride Management
            </h2>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>
                        <th>Ride ID</th>
                        <th>User ID</th>
                        <th>Driver ID</th>
                        <th>Pickup</th>
                        <th>Destination</th>
                        <th>Fare</th>
                        <th>Status</th>
                    </tr>

                </thead>

                <tbody>

                    {rides.map((ride) => (

                        <tr key={ride.id}>

                            <td>{ride.id}</td>
                            <td>{ride.user_id}</td>
                            <td>{ride.driver_id}</td>
                            <td>{ride.pickup}</td>
                            <td>{ride.destination}</td>
                            <td>₹{ride.fare}</td>
                            <td>{ride.status}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default Rides;