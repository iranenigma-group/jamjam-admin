import axiosInstance, { endpoints } from "src/utils/axios";

export const getPosters = (params) => axiosInstance.get(endpoints.poster.list, { params })

export const getPosterDetail = (id) => axiosInstance.get(`${endpoints.poster.list}/${id}`)

export const createPoster = (data) => axiosInstance.post(endpoints.poster.new, data)

export const updatePoster = (id, data) => axiosInstance.put(`${endpoints.poster.new}/${id}`, data)

export const deletePoster = (id) => axiosInstance.delete(`${endpoints.poster.list}/${id}`)