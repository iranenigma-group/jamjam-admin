import axiosInstance, { endpoints } from "src/utils/axios";

export const getSocials = (params) => axiosInstance.get(endpoints.social.list , {params})

export const getSocialDetail = (id) => axiosInstance.get(`${endpoints.social.list}/${id}`)

export const createSocial = (data) => axiosInstance.post(endpoints.social.new ,data)

export const updateSocial = (id , data) => axiosInstance.put(`${endpoints.social.new}/${id}` ,data)

export const deleteSocial = (id) => axiosInstance.delete(`${endpoints.social.list}/${id}`)