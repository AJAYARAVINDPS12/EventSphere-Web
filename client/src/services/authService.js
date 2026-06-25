import API from "./api";

// REGISTER
export const registerUser = async (data) => {
  return await API.post("/auth/register", data);
};

// LOGIN
export const loginUser = async (data) => {
  return await API.post("/auth/login", data);
};

// ADMIN LOGIN
export const adminLoginUser = async (data) => {
  return await API.post("/auth/admin-login", data);
};

// GET ADMIN PROFILE
export const getAdminProfile = async () => {
  return await API.get("/auth/admin-profile");
};

// UPDATE ADMIN PASSWORD
export const updateAdminPassword = async (data) => {
  return await API.post("/auth/admin-update-password", data);
};

// GET ALL USERS for Admin Dashboard
export const getAllUsers = async () => {
  return await API.get("/auth/users/all");
};

// GET USER PROFILE BY EMAIL
export const getUserProfile = async (email) => {
  return await API.get(`/auth/user-profile/${email}`);
};

// UPDATE USER PASSWORD
export const updateUserPassword = async (data) => {
  return await API.post("/auth/user-update-password", data);
};

// UPDATE ACTIVE STATUS
export const updateUserStatus = async (email, status) => {
  return await API.post("/auth/update-status", { email, status });
};

// UPDATE USER PROFILE
export const updateUserProfile = async (data) => {
  return await API.post("/auth/user-update-profile", data);
};