import axiosInstance, { endpoints } from "src/utils/axios";

export const getSliders = (params) => axiosInstance.get(endpoints.slider.list , {params})

export const getSliderDetail = (id) => axiosInstance.get(`${endpoints.slider.list}/${id}`)

export const createSlider = (data) => axiosInstance.post(endpoints.slider.new ,data)

export const updateSlider = (id , data) => axiosInstance.put(`${endpoints.slider.new}/${id}` ,data)

export const deleteSlider = (id) => axiosInstance.delete(`${endpoints.slider.list}/${id}`)