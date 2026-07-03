import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function DriverLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/drivers/login", {
                email,
                password
            });

            localStorage.setItem(
                "driverToken",
                response.data.token
            );

            alert("Driver Login Successful");

            navigate("/driver");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div className="card p-4 shadow">

                <h2 className="text-center mb-4">
                    🚖 Driver Login
                </h2>

                <form onSubmit={login}>

                    <input
                        className="form-control mb-3"
                        placeholder="Email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        className="form-control mb-3"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                    />

                    <button
                        className="btn btn-success w-100"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    );

}

export default DriverLogin;