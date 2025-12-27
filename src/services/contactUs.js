import axiosInstance, { endpoints } from "src/utils/axios";

export const getContactUs = (params) => axiosInstance.get(endpoints.contactUs.list , {params})

export const getContactUsDetail = (id) => axiosInstance.get(`${endpoints.contactUs.list}/${id}`)

export const createContactUs = (data) => axiosInstance.post(endpoints.contactUs.new ,data)

export const updateContactUs = (id , data) => axiosInstance.put(`${endpoints.contactUs.new}/${id}` ,data)

export const deleteContactUs = (id) => axiosInstance.delete(`${endpoints.contactUs.list}/${id}`)