import axiosInstance, { endpoints } from "src/utils/axios";

// QIUZ

export const getQuizzes = (params) => axiosInstance.get(endpoints.quiz.list, { params })

export const getQuizDetail = (id) => axiosInstance.get(`${endpoints.quiz.list}/${id}`)

export const createQuiz = (data) => axiosInstance.post(endpoints.quiz.new, data)

export const updateQuiz = (id, data) => axiosInstance.put(`${endpoints.quiz.new}/${id}`, data)

export const deleteQuiz = (id) => axiosInstance.delete(`${endpoints.quiz.list}/${id}`)

// Serial QIUZ

export const getSerialQuizzes = (params) => axiosInstance.get(endpoints.serializedQuiz.list, { params })

export const getSerialQuizDetail = (id) => axiosInstance.get(`${endpoints.serializedQuiz.list}/${id}`)

export const createSerialQuiz = (data) => axiosInstance.post(endpoints.serializedQuiz.new, data)

export const updateSerialQuiz = (id, data) => axiosInstance.put(`${endpoints.serializedQuiz.new}/${id}`, data)

export const deleteSerialQuiz = (id) => axiosInstance.delete(`${endpoints.serializedQuiz.list}/${id}`)

// Question

export const getQuestions = (params) => axiosInstance.get(endpoints.question.list, { params })

export const getQuestionDetail = (id) => axiosInstance.get(`${endpoints.question.list}/${id}`)

export const createQuestion = (data) => axiosInstance.post(endpoints.question.new, data)

export const updateQuestion = (id, data) => axiosInstance.put(`${endpoints.question.new}/${id}`, data)

export const deleteQuestion = (id) => axiosInstance.delete(`${endpoints.question.list}/${id}`)

// User Question

export const getUserQuestions = (params) => axiosInstance.get(endpoints.question.userquestions.list, { params })

export const getUserQuestionDetail = (id) => axiosInstance.get(`${endpoints.question.userquestions.list}/${id}`)

export const createUsersQuestion = (data) => axiosInstance.post(endpoints.question.userquestions.new, data)

export const updateUsersQuestion = (id, data) => axiosInstance.put(`${endpoints.question.userquestions.new}/${id}`, data)

export const deleteUsersQuestion = (id) => axiosInstance.delete(`${endpoints.question.userquestions.list}/${id}`)