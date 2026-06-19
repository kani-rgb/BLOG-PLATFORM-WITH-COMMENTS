import api from './api';

export const getCommentsByPost = async (postId) => {
  const { data } = await api.get(`/comments/${postId}`);
  return data;
};

export const createComment = async (postId, text) => {
  const { data } = await api.post(`/comments/${postId}`, { text });
  return data;
};

export const deleteComment = async (commentId) => {
  const { data } = await api.delete(`/comments/${commentId}`);
  return data;
};
