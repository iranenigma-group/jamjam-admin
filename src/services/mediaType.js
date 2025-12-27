import axiosInstance, { endpoints } from "src/utils/axios";

export const getMediaTypes = (params) => axiosInstance.get(endpoints.mediatypes.list , {params})

export const getMediaTypeDetail = (id) => axiosInstance.get(`${endpoints.mediatypes.list}/${id}`)

export const createMediaType = (data) => axiosInstance.post(endpoints.mediatypes.new ,data)

export const updateMediaType = (id , data) => axiosInstance.put(`${endpoints.mediatypes.new}/${id}` ,data)

export const deleteMediaType = (id) => axiosInstance.delete(`${endpoints.mediatypes.list}/${id}`)