import axiosInstance, { endpoints } from "src/utils/axios";

export const getVideos = (params) => axiosInstance.get(endpoints.video.list , {params})

export const getVideoDetail = (id) => axiosInstance.get(`${endpoints.video.list}/${id}`)

export const createVideo = (data) => axiosInstance.post(endpoints.video.new ,data)

export const updateVideo = (id , data) => axiosInstance.put(`${endpoints.video.new}/${id}` ,data)

export const deleteVideo = (id) => axiosInstance.delete(`${endpoints.video.list}/${id}`)