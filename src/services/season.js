import axiosInstance, { endpoints } from "src/utils/axios";

export const getSeasons = (params) => axiosInstance.get(endpoints.season.list , {params})

export const getSeasonDetail = (id) => axiosInstance.get(`${endpoints.season.list}/${id}`)

export const createSeason = (data) => axiosInstance.post(endpoints.season.new ,data)

export const updateSeason = (id , data) => axiosInstance.put(`${endpoints.season.new}/${id}` ,data)

export const deleteSeason = (id) => axiosInstance.delete(`${endpoints.season.list}/${id}`)