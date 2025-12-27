import axiosInstance, { endpoints } from "src/utils/axios";

export const getSubtitles = (params) => axiosInstance.get(endpoints.subtitle.list , {params})

export const getSubtitleDetail = (id) => axiosInstance.get(`${endpoints.subtitle.list}/${id}`)

export const createSubtitle = (data) => axiosInstance.post(endpoints.subtitle.new ,data)

export const updateSubtitle = (id , data) => axiosInstance.put(`${endpoints.subtitle.new}/${id}` ,data)

export const deleteSubtitle = (id) => axiosInstance.delete(`${endpoints.subtitle.list}/${id}`)