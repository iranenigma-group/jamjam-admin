import axiosInstance, { endpoints } from "src/utils/axios";

export const getUgcs = (params) => axiosInstance.get(endpoints.ugc.list , {params})

export const getUgcDetail = (id) => axiosInstance.get(`${endpoints.ugc.list}/${id}`)

export const createUgc = (data) => axiosInstance.post(endpoints.ugc.new ,data)

export const updateUgc = (id , data) => axiosInstance.put(`${endpoints.ugc.new}/${id}` ,data)

export const deleteUgc = (id) => axiosInstance.delete(`${endpoints.ugc.list}/${id}`)