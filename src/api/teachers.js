import api from "./axios";
export const listTeachers = () => api.get("/api/teachers").then(r=>r.data);
export const createTeacher = (payload) => api.post("/api/teachers", payload).then(r=>r.data);
