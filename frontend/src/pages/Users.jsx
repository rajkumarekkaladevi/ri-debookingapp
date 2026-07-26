import { useEffect, useState } from "react";
import { getUsers } from "../services/admin";

function Users() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        loadUsers();

    }, []);

    const loadUsers = async () => {

        try {

            const response = await getUsers();

            setUsers(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to load users");

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                👤 Users Management
            </h2>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>

                        <th>Full Name</th>

                        <th>Mobile</th>

                        <th>Email</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        users.map((user) => (

                            <tr key={user.id}>

                                <td>{user.id}</td>

                                <td>{user.full_name}</td>

                                <td>{user.mobile}</td>

                                <td>{user.email}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Users;