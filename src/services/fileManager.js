import axiosInstance, { endpoints } from "src/utils/axios";

export const getFileManagers = (params) => axiosInstance.get(endpoints.fileManager.list, { params })

export const getFileManagerDetail = (id) => axiosInstance.get(`${endpoints.fileManager.list}/${id}`)

export const createFileManager = (data) => axiosInstance.post(endpoints.fileManager.new, data)

export const updateFileManager = (id, data) => axiosInstance.put(`${endpoints.fileManager.new}/${id}`, data)

export const deleteFileManager = (id) => axiosInstance.delete(`${endpoints.fileManager.list}/${id}`)

export const uploadFileApi = (data, option) => axiosInstance.post(`${endpoints.fileManager.new}/upload`, data, option)