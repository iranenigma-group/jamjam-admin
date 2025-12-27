import axiosInstance, { endpoints } from "src/utils/axios";

export const getVideoCards = (params) => axiosInstance.get(endpoints.videoCard.list, { params })

export const getVideoCardDetail = (id) => axiosInstance.get(`${endpoints.videoCard.list}/${id}`)

export const createVideoCard = (data) => axiosInstance.post(endpoints.videoCard.new, data)

export const updateVideoCard = (id, data) => axiosInstance.put(`${endpoints.videoCard.new}/${id}`, data)

export const deleteVideoCard = (id) => axiosInstance.delete(`${endpoints.videoCard.list}/${id}`)