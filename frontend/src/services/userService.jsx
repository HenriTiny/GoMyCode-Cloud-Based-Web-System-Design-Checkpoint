import api from "../api/axios";

export const getUser = async (id) => {
    const response = await api.get(`/user/${id}`);
    return response.data.data.user;

};

export const updateUser = async (id, data) => {
    const response = await api.put(`/user/${id}`, data);
    return response.data.data.user;
};