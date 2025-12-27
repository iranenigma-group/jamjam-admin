import axiosInstance, { endpoints } from "src/utils/axios";

export const getAdmins = (params) => axiosInstance.get(endpoints.admin.list, { params })

export const getAdminDetail = (id) => axiosInstance.get(`${endpoints.admin.list}/${id}`)

export const createAdmin = (data) => axiosInstance.post(endpoints.admin.new, data)

export const updateAdmin = (id, data) => axiosInstance.put(`${endpoints.admin.new}/${id}`, data)

export const deleteAdmin = (id) => axiosInstance.delete(`${endpoints.admin.list}/${id}`)