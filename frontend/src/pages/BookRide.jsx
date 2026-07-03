import { useState } from "react";
import api from "../services/api";
import MapComponent from "../components/Map";

function BookRide() {

    const [pickup, setPickup] = useState("");
    const [destination, setDestination] = useState("");
    const [fare, setFare] = useState(0);

    const [pickupLocation, setPickupLocation] = useState(null);
    const [destinationLocation, setDestinationLocation] = useState(null);

    const [distance, setDistance] = useState(0);
    const [duration, setDuration] = useState(0);

    // Pickup Selected
    const handlePickupSelect = (location) => {

        setPickupLocation(location);

        setPickup(
            `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`
        );

    };

    // Destination Selected
    const handleDestinationSelect = (location) => {

        setDestinationLocation(location);

        setDestination(
            `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`
        );

    };

    // Route Details
    const handleRouteCalculated = (route) => {

        setDistance(route.distance);

        setDuration(route.duration);

        const totalFare = Math.round(
            40 + (route.distance * 12)
        );

        setFare(totalFare);

    };

    // Book Ride
    const bookRide = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const response = await api.post(

                "/rides/create",

                {

                    pickup,
                    destination,
                    fare

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert(response.data.message);

            setPickup("");
            setDestination("");
            setFare(0);

            setDistance(0);
            setDuration(0);

            setPickupLocation(null);
            setDestinationLocation(null);

        }

        catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Booking Failed"
            );

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">

                🚖 Book Ride

            </h2>

            {/* MAP */}

            <div className="mb-4">

                <MapComponent

                    onPickupSelect={handlePickupSelect}

                    onDestinationSelect={handleDestinationSelect}

                    pickupLocation={pickupLocation}

                    destinationLocation={destinationLocation}

                    onRouteCalculated={handleRouteCalculated}

                />

            </div>

            {/* FORM */}

            <div className="card shadow p-4">

                <form onSubmit={bookRide}>

                    <div className="mb-3">

                        <label className="form-label">

                            Pickup

                        </label>

                        <input

                            className="form-control"

                            value={pickup}

                            onChange={(e)=>setPickup(e.target.value)}

                            placeholder="Select Pickup From Map"

                            required

                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">

                            Destination

                        </label>

                        <input

                            className="form-control"

                            value={destination}

                            onChange={(e)=>setDestination(e.target.value)}

                            placeholder="Select Destination From Map"

                            required

                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">

                            Fare

                        </label>

                        <input

                            className="form-control"

                            value={fare}

                            readOnly

                        />

                    </div>

                    <div className="alert alert-success">

                        <h5>

                            Ride Details

                        </h5>

                        <p>

                            <strong>Distance :</strong>

                            {" "}

                            {distance.toFixed(2)} KM

                        </p>

                        <p>

                            <strong>Estimated Time :</strong>

                            {" "}

                            {duration.toFixed(0)} Minutes

                        </p>

                        <p>

                            <strong>Fare :</strong>

                            {" "}

                            ₹{fare}

                        </p>

                    </div>

                    <button

                        className="btn btn-primary w-100"

                        type="submit"

                    >

                        🚖 Book Ride

                    </button>

                </form>

            </div>

        </div>

    );

}

export default BookRide;