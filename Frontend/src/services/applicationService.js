import API from "./api";

const getDashboardStats = async () => {
  const response = await API.get("/applications/stats");
  return response.data;
};

const getApplications = async () => {
  const response = await API.get("/applications");
  return response.data;
};

const updateApplication = async (id, updatedData) => {
  const response = await API.put(`/applications/${id}`, updatedData);
  return response.data;
};

const deleteApplication = async (id) => {
  const response = await API.delete(`/applications/${id}`);
  return response.data;
};

export {
  getDashboardStats,
  getApplications,
  updateApplication,
  deleteApplication,
};