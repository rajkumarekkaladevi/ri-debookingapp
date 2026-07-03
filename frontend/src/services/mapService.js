import api from "./api";

export const getNearbyDrivers = async () => {

    const token = localStorage.getItem("token");

    const response = await api.get(
        "/drivers/nearby",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

};