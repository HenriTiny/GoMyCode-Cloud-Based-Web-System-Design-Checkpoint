import api from "../api/axios";

export const getDashboard = async () => {
    const response = await api.get("/reservation/dashboard");
    return response.data.data;
};

export const reserveDonation = async (donationId) => {
    const response = await api.post("/reservation", {
        donation: donationId,
    });
    return response.data;
};

export const getReservations = async () => {
    const response = await api.get("/reservation");
    return response.data.data.reservations;
};

export const cancelReservation = async (id) => {
    const response = await api.patch(`/reservation/${id}/cancel`);
    return response.data.data;
};

export const completeReservation = async (id) => {
    const response = await api.patch(`/reservation/${id}/complete`);
    return response.data.data;
};