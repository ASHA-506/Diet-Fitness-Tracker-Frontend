import axiosService from "../api/axiosServices";

// --- Meals APIs ---

export const addMealAPI = async (reqBody) => {
  return await axiosService("POST", '/meals', reqBody);
};

export const getUserMealsAPI = async (userId) => {
  return await axiosService("GET", `/meals?userId=${userId}`,{});
};

export const updateMealAPI = async (id,reqBody) => {
  return await axiosService("PUT", `/meals/${id}`,reqBody);
};

// -------Workout APIs------------

export const addWorkoutAPI = async(reqBody)=>{
  return await axiosService("POST",'/workouts',reqBody)
}
export const getWorkoutAPI = async(userId)=>{
  return await axiosService("GET",`/workouts?userId=${userId}`,{})
}
export const deleteWorkoutAPI = async(id)=>{
  return await axiosService("DELETE",`/workouts/${id}`,{})
}
// ---------Water Intake----------------------------

export const addWaterAPI = async (reqBody) => {
  return await axiosService("POST", '/water', reqBody);
};

export const getUserWaterAPI = async (userId) => {
  return await axiosService("GET", `/water?userId=${userId}`, {});
};

export const updateWaterAPI = async (id, reqBody) => {
  return await axiosService("PUT", `/water/${id}`, reqBody);
};
// -------Schedule APIs------------

export const addScheduleAPI = async(reqBody)=>{
  return await axiosService("POST",'/schedules',reqBody)
}
export const getScheduleAPI = async(userId)=>{
  return await axiosService("GET",`/schedules?userId=${userId}`,{})
}
export const deleteScheduleAPI = async(id)=>{
  return await axiosService("DELETE",`/schedules/${id}`,{})
}
// Save downloaded report to logs

export const addLogAPI = async (reqBody) => {
  return await axiosService('POST', '/logs', reqBody)
}

// List all logs

export const viewAllLogsAPI = async () => {
  return await axiosService('GET', '/logs', {})
}

// Delete a log from history

export const deleteLogAPI = async (id) => {
  return await axiosService('DELETE', `/logs/${id}`, {})
}
// Update an existing log

export const updateLogAPI = async (id, reqBody) => {
  return await axiosService('PUT', `/logs/${id}`, reqBody)
}