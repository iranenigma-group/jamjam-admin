import axiosInstance, { endpoints } from "src/utils/axios";

export const getFeedbacks = (params) => axiosInstance.get(endpoints.feedback.list , {params})

export const getFeedbackDetail = (id) => axiosInstance.get(`${endpoints.feedback.list}/${id}`)

export const createFeedback = (data) => axiosInstance.post(endpoints.feedback.new ,data)

export const updateFeedback = (id , data) => axiosInstance.put(`${endpoints.feedback.new}/${id}` ,data)

export const deleteFeedback = (id) => axiosInstance.delete(`${endpoints.feedback.list}/${id}`)