// src/services/api.js
export const fetchComments = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/comments');
  if (!response.ok) {
    throw new Error('Failed to fetch comments');
  }
  return await response.json();
};
