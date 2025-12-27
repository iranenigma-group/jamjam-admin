import axiosInstance, { endpoints } from "src/utils/axios";

export const getUsers = (params) => axiosInstance.get(endpoints.user.list, { params })

export const getUserDetail = (id) => axiosInstance.get(`${endpoints.user.list}/${id}`)

export const createUser = (data) => axiosInstance.post(endpoints.user.new, data)

export const updateUser = (id, data) => axiosInstance.put(`${endpoints.user.new}/${id}`, data)

export const deleteUser = (id) => axiosInstance.delete(`${endpoints.user.list}/${id}`)