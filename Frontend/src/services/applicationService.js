 
import API from "./api";

export const getDashboardStats = async () => {
  const response = await API.get("/applications/stats");
  return response.data;
};

export const getApplications = async () => {
  const response = await API.get("/applications");
  return response.data;
};

export const updateApplication = async (id, updatedData) => {
  const response = await API.put(`/applications/${id}`, updatedData);
  return response.data;
};

export const deleteApplication = async (id) => {
  const response = await API.delete(`/applications/${id}`);
  return response.data;
};
