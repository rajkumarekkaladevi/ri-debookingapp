import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {

    const [user, setUser] = useState({});

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/users/profile", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setUser(response.data);

        } catch (error) {

            alert(error.response?.data?.message || "Failed");

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="mb-4">
                    👤 My Profile
                </h2>

                <table className="table">

                    <tbody>

                        <tr>
                            <th>Name</th>
                            <td>{user.full_name}</td>
                        </tr>

                        <tr>
                            <th>Mobile</th>
                            <td>{user.mobile}</td>
                        </tr>

                        <tr>
                            <th>Email</th>
                            <td>{user.email}</td>
                        </tr>

                        <tr>
                            <th>Joined</th>
                            <td>{user.created_at}</td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Profile;