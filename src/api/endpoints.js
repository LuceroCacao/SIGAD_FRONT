// src/api/endpoints.js
import api from "./axios";

// *** IMPORTANTE: NO poner "/api/..." aquí, porque baseURL ya termina en /api ***

export const getStudents = async () => {
  const { data } = await api.get("/students");
  return data;
};

export const getTeachers = async () => {
  const { data } = await api.get("/teachers");
  return data;
};

export const getGrades = async () => {
  const { data } = await api.get("/grades");
  return data;
};

export const getCourses = async () => {
  const { data } = await api.get("/courses");
  return data;
};

export const getGeneralReports = async () => {
  const { data } = await api.get("/reports/general");
  return data;
};

export const getStudentReports = async (studentId) => {
  const { data } = await api.get(`/student-reports/${studentId}`);
  return data;
};
