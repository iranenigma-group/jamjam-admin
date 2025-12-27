import axiosInstance, { endpoints } from "src/utils/axios";

export const getGenres = (params) => axiosInstance.get(endpoints.genre.list , {params})

export const getGenreDetail = (id) => axiosInstance.get(`${endpoints.genre.list}/${id}`)

export const createGenre = (data) => axiosInstance.post(endpoints.genre.new ,data)

export const updateGenre = (id , data) => axiosInstance.put(`${endpoints.genre.new}/${id}` ,data)

export const deleteGenre = (id) => axiosInstance.delete(`${endpoints.genre.list}/${id}`)