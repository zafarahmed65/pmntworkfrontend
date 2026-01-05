// API Configuration
// Update this file when the backend URL changes

const API_BASE_URL = "https://6aryyofbr5.execute-api.eu-north-1.amazonaws.com";

export const API_ENDPOINTS = {
  BASE: API_BASE_URL,
  USERS: `${API_BASE_URL}/api/users`,
  COURSES: `${API_BASE_URL}/api/courses`,
  TOOLS: `${API_BASE_URL}/api/tools`,
  CATEGORY: `${API_BASE_URL}/api/category`,
  SUBCATEGORY: `${API_BASE_URL}/api/subCategory`,
  PLATFORM: `${API_BASE_URL}/api/platform`,
};

export default API_BASE_URL;
