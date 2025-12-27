import axiosInstance, { endpoints } from "src/utils/axios";

export const getComments = (params) => axiosInstance.get(endpoints.comment.list, { params })

export const getCommentDetail = (id) => axiosInstance.get(`${endpoints.comment.list}/${id}`)

export const createComment = (data) => axiosInstance.post(endpoints.comment.new, data)

export const updateComment = (id, data) => axiosInstance.put(`${endpoints.comment.new}/${id}`, data)

export const deleteComment = (id) => axiosInstance.delete(`${endpoints.comment.list}/${id}`)