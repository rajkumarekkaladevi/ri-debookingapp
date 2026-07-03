import api from "./api";

export const updateDriverLocation = async (latitude, longitude) => {

    const token = localStorage.getItem("driverToken");

    return await api.put(

        "/drivers/location",

        {
            latitude,
            longitude
        },

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

};