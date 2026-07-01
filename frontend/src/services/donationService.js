import api from "../api/axios";

export const getDashboard = async () => {
    const response = await api.get("/donation/dashboard");
    return response.data.data;
};

export const getMyDonations = async () => {
    const response = await api.get("/donation/my");
    return response.data.data;
};

export const getDonationById = async (id) => {
    const response = await api.get(`/donation/${id}`);
    return response.data.data;
};

export const updateDonation = async (id, data) => {
    const response = await api.put(`/donation/${id}`, data);
    return response.data.data;
};

export const createDonation = async (data) => {
    const response = await api.post("/donation", data);
    return response.data.data;
};

export const deleteDonation = async (id) => {
    const response = await api.delete(`/donation/${id}`);
    return response.data;
};

export const getAvailableDonations = async () => {
    const response = await api.get("/donation");
    return response.data.data;
};