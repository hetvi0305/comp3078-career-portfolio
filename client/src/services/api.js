import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// Personal
export const getPersonal = () => API.get("/personal");

// Credentials
export const getCredentials = () => API.get("/credentials");

// Academic Work
export const getAcademicWorks = () => API.get("/academic");

// Capstone
export const getCapstone = () => API.get("/capstone");

// Professional
export const getProfessional = () => API.get("/professional");