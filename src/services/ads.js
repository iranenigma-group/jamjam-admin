import axiosInstance, { endpoints } from "src/utils/axios";

export const getAds = (params) => axiosInstance.get(endpoints.ads.list, { params })

export const getAdDetail = (id) => axiosInstance.get(`${endpoints.ads.list}/${id}`)

export const createAd = (data) => axiosInstance.post(endpoints.ads.new, data)

export const updateAd = (id, data) => axiosInstance.put(`${endpoints.ads.new}/${id}`, data)

export const deleteAd = (id) => axiosInstance.delete(`${endpoints.ads.list}/${id}`)

// Midroll

export const getMidrolls = (params) => axiosInstance.get(endpoints.midroll.list, { params })

export const getMidrollDetail = (id) => axiosInstance.get(`${endpoints.midroll.list}/${id}`)

export const createMidroll = (data) => axiosInstance.post(endpoints.midroll.new, data)

export const updateMidroll = (id, data) => axiosInstance.put(`${endpoints.midroll.new}/${id}`, data)

export const deleteMidroll = (id) => axiosInstance.delete(`${endpoints.midroll.list}/${id}`)

// Picture AD

export const getPictureAds = (params) => axiosInstance.get(endpoints.pictureAd.list, { params })

export const getPictureAdDetail = (id) => axiosInstance.get(`${endpoints.pictureAd.list}/${id}`)

export const createPictureAd = (data) => axiosInstance.post(endpoints.pictureAd.new, data)

export const updatePictureAd = (id, data) => axiosInstance.put(`${endpoints.pictureAd.new}/${id}`, data)

export const deletePictureAd = (id) => axiosInstance.delete(`${endpoints.pictureAd.list}/${id}`)

// Moving AD

export const getMovingAds = (params) => axiosInstance.get(endpoints.movingAd.list, { params })

export const getMovingAdDetail = (id) => axiosInstance.get(`${endpoints.movingAd.list}/${id}`)

export const createMovingAd = (data) => axiosInstance.post(endpoints.movingAd.new, data)

export const updateMovingAd = (id, data) => axiosInstance.put(`${endpoints.movingAd.new}/${id}`, data)

export const deleteMovingAd = (id) => axiosInstance.delete(`${endpoints.movingAd.list}/${id}`)