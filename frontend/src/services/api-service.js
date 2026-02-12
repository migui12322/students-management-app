import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getStudents = (params) =>
  apiClient.get("/students", { params });

export const getStudentById = (id) =>
  apiClient.get(`/students/${id}`);

export const createStudent = (studentData) =>
  apiClient.post("/students", studentData);

export const updateStudent = (id, studentData) =>
  apiClient.put(`/students/${id}`, studentData);

export const deleteStudent = (id) =>
  apiClient.delete(`/students/${id}`);

export const getStatistics = () =>
  apiClient.get("/statistics");
