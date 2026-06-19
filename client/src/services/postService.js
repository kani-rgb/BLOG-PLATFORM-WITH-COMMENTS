import api from './api';

export const getPosts = async (params = {}) => {
  const { data } = await api.get('/posts', { params });
  return data;
};

export const getRecentPosts = async () => {
  const { data } = await api.get('/posts/recent');
  return data;
};

export const getPostById = async (id) => {
  const { data } = await api.get(`/posts/${id}`);
  return data;
};

export const createPost = async (postData) => {
  const { data } = await api.post('/posts', postData);
  return data;
};

export const updatePost = async (id, postData) => {
  const { data } = await api.put(`/posts/${id}`, postData);
  return data;
};

export const deletePost = async (id) => {
  const { data } = await api.delete(`/posts/${id}`);
  return data;
};

export const getMyBlogs = async () => {
  const { data } = await api.get('/posts/user/myblogs');
  return data;
};
