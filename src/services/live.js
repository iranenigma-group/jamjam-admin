import axiosInstance, { endpoints } from "src/utils/axios";

export const getLives = (params) => axiosInstance.get(endpoints.live.list, { params })

export const getLiveDetail = (id) => axiosInstance.get(`${endpoints.live.list}/${id}`)

export const createLive = (data) => axiosInstance.post(endpoints.live.new, data)

export const updateLive = (id, data) => axiosInstance.put(`${endpoints.live.new}/${id}`, data)

export const deleteLive = (id) => axiosInstance.delete(`${endpoints.live.list}/${id}`)