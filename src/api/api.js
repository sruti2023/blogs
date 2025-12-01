import axios from "axios";

const API = "https://jsonplaceholder.typicode.com";

// Blogs
export const getAllBlogs = () => axios.get(`${API}/posts`);
export const getBlogComments = (id) => axios.get(`${API}/posts/${id}/comments`);

// Users
export const getAllUsers = () => axios.get(`${API}/users`);
export const getUserDetails = (id) => axios.get(`${API}/users/${id}`);
export const getUserComments = (id) => axios.get(`${API}/users/${id}/comments`);
export const getUserBlogs = (id) => axios.get(`${API}/users/${id}/posts`);
