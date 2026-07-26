import { useEffect, useState } from "react";
import api from "../services/api";

function RideHistory() {

    const [rides, setRides] = useState([]);

    useEffect(() => {
        loadRideHistory();
    }, []);

    const loadRideHistory = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(

                "/rides/history",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setRides(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to Load Ride History");

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="text-center mb-4">

                🚖 My Ride History

            </h2>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>

                        <th>Pickup</th>

                        <th>Destination</th>

                        <th>Driver</th>

                        <th>Mobile</th>

                        <th>Vehicle</th>

                        <th>Fare</th>

                        <th>Status</th>

                        <th>Date</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        rides.length === 0 ?

                        (

                            <tr>

                                <td
                                    colSpan="9"
                                    className="text-center"
                                >

                                    No Ride History

                                </td>

                            </tr>

                        )

                        :

                        (

                            rides.map((ride)=>(

                                <tr key={ride.id}>

                                    <td>{ride.id}</td>

                                    <td>{ride.pickup}</td>

                                    <td>{ride.destination}</td>

                                    <td>

                                        {ride.full_name || "-"}

                                    </td>

                                    <td>

                                        {ride.mobile || "-"}

                                    </td>

                                    <td>

                                        {

                                            ride.vehicle_type ?

                                            <>

                                                {ride.vehicle_type}

                                                <br/>

                                                <small>

                                                    {ride.vehicle_model}

                                                </small>

                                                <br/>

                                                <small>

                                                    {ride.vehicle_number}

                                                </small>

                                            </>

                                            :

                                            "-"

                                        }

                                    </td>

                                    <td className="text-success fw-bold">

                                        ₹{ride.fare}

                                    </td>

                                    <td>

                                        {

                                            ride.status==="pending" &&

                                            <span className="badge bg-warning text-dark">

                                                Pending

                                            </span>

                                        }

                                        {

                                            ride.status==="accepted" &&

                                            <span className="badge bg-info">

                                                Accepted

                                            </span>

                                        }

                                        {

                                            ride.status==="started" &&

                                            <span className="badge bg-primary">

                                                Ride Started

                                            </span>

                                        }

                                        {

                                            ride.status==="completed" &&

                                            <span className="badge bg-success">

                                                Completed

                                            </span>

                                        }

                                    </td>

                                    <td>

                                        {

                                            new Date(
                                                ride.created_at
                                            ).toLocaleString()

                                        }

                                    </td>

                                </tr>

                            ))

                        )

                    }

                </tbody>

            </table>

        </div>

    );

}

export default RideHistory;