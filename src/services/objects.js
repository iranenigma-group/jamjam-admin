import axiosInstance, { endpoints } from "src/utils/axios";

export const getObjects = (params , config = {}) => axiosInstance.get(endpoints.objects.list , {params , ...config})

export const getObjectDetail = (id) => axiosInstance.get(`${endpoints.objects.list}/${id}`)

export const createObject = (data) => axiosInstance.post(endpoints.objects.new ,data)

export const updateObject = (id , data) => axiosInstance.put(`${endpoints.objects.new}/${id}` ,data)

export const deleteObject = (id) => axiosInstance.delete(`${endpoints.objects.list}/${id}`)