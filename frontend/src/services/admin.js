import api from "./api";

// ================= Dashboard =================

export const getDashboard = async () => {

    const token = localStorage.getItem("adminToken");

    return await api.get("/admin/dashboard", {

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

};

// ================= Users =================

export const getUsers = async () => {

    const token = localStorage.getItem("adminToken");

    return await api.get("/admin/users", {

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

};

// ================= Drivers =================

export const getDrivers = async () => {

    const token = localStorage.getItem("adminToken");

    return await api.get("/admin/drivers", {

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

};

// ================= Rides =================

export const getRides = async () => {

    const token = localStorage.getItem("adminToken");

    return await api.get("/admin/rides", {

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

};