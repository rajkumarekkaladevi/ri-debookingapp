import { useEffect, useState } from "react";
import { getDrivers } from "../services/admin";

function Drivers() {

    const [drivers, setDrivers] = useState([]);

    useEffect(() => {
        loadDrivers();
    }, []);

    const loadDrivers = async () => {

        try {

            const response = await getDrivers();

            setDrivers(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to load drivers");

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                🚖 Drivers Management
            </h2>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Mobile</th>
                        <th>Email</th>
                        <th>Vehicle</th>
                        <th>Vehicle No</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        drivers.map((driver) => (

                            <tr key={driver.id}>

                                <td>{driver.id}</td>
                                <td>{driver.full_name}</td>
                                <td>{driver.mobile}</td>
                                <td>{driver.email}</td>
                                <td>{driver.vehicle_model}</td>
                                <td>{driver.vehicle_number}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Drivers;