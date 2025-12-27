import axiosInstance, { endpoints } from "src/utils/axios";

export const getTickets = (params) => axiosInstance.get(endpoints.ticket.list, { params })

export const getTicketDetail = (id) => axiosInstance.get(`${endpoints.ticket.list}/${id}`)

export const createTicket = (data) => axiosInstance.post(endpoints.ticket.new, data)

export const updateTicket = (id, data) => axiosInstance.put(`${endpoints.ticket.new}/${id}`, data)

export const deleteTicket = (id) => axiosInstance.delete(`${endpoints.ticket.list}/${id}`)

// Messages

export const getTicketMessages = (params) => axiosInstance.get(`${endpoints.ticket.messages.list}`, { params })

export const sendTicketMessages = (data) => axiosInstance.post(`${endpoints.ticket.messages.new}`, data)