import axiosInstance, { endpoints } from "src/utils/axios";

export const getPersons = (params) => axiosInstance.get(endpoints.person.list , {params})

export const getPersonDetail = (id) => axiosInstance.get(`${endpoints.person.list}/${id}`)

export const createPerson = (data) => axiosInstance.post(endpoints.person.new ,data)

export const updatePerson = (id , data) => axiosInstance.put(`${endpoints.person.new}/${id}` ,data)

export const deletePerson = (id) => axiosInstance.delete(`${endpoints.person.list}/${id}`)