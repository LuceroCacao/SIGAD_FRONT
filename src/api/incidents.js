import api from "./axios";
export const listIncidents = () => api.get("/api/incidents").then(r=>r.data);
export const createIncident = (payload) => api.post("/api/incidents", payload).then(r=>r.data);
