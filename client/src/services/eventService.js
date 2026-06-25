import API from "./api";

// CREATE EVENT
export const createEvent = async (eventData) => {
  return await API.post("/events/create", eventData);
};

// GET ALL EVENTS
export const getAllEvents = async () => {
  return await API.get("/events/all");
};

// DELETE EVENT
export const deleteEvent = async (id) => {
  return await API.delete(`/events/delete/${id}`);
};

// GET EVENT BY ID
export const getEventById = async (id) => {
  return await API.get(`/events/${id}`);
};

// UPDATE EVENT
export const updateEvent = async (id, eventData) => {
  return await API.put(`/events/update/${id}`, eventData);
};
