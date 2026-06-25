import API from "./api";

// REGISTER FOR FREE EVENT
export const registerFreeEvent = async (registrationData) => {
    return await API.post("/registrations/free", registrationData);
};

export const registerPaidEvent = async (registrationData) => {
    return await API.post("/registrations/paid", registrationData);
};

// GET USER ENROLLED EVENTS
export const getUserRegistrations = async (email) => {
    return await API.get(`/registrations/user/${email}`);
};

export const getUserPaidRegistrations = async (email) => {
    return await API.get(`/registrations/paid/user/${email}`);
};

export const getEventRegistrations = async (eventId) => {
    return await API.get(`/registrations/event/${eventId}`);
};

export const getEventPaidRegistrations = async (eventId) => {
    return await API.get(`/registrations/paid/event/${eventId}`);
};

// GET ALL REGISTRATIONS (ADMIN)
export const getAllRegistrations = async () => {
    return await API.get("/registrations/all");
};

export const getAllRegistrationCounts = async () => {
    return await API.get("/registrations/all-counts");
};

export const unenrollFree = async (id) => {
    return await API.delete(`/registrations/free/${id}`);
};

export const unenrollPaid = async (id) => {
    return await API.delete(`/registrations/paid/${id}`);
};

// --- NOTIFICATIONS ---
export const getNotifications = async (email) => {
    return await API.get(`/registrations/notifications/${email}`);
};

export const clearAllNotifications = async (email) => {
    return await API.delete(`/registrations/notifications/clear/${email}`);
};

export const markNotificationAsRead = async (id) => {
    return await API.post(`/registrations/notifications/read/${id}`);
};

// --- ADMIN NOTIFICATIONS ---
export const getAdminNotifications = async (email) => {
    return await API.get(`/registrations/admin-notifications/${email}`);
};

export const clearAllAdminNotifications = async (email) => {
    return await API.delete(`/registrations/admin-notifications/clear/${email}`);
};

export const markAdminNotificationAsRead = async (id) => {
    return await API.post(`/registrations/admin-notifications/read/${id}`);
};
