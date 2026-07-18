import api from './axiosInstance';

export const getBooks = () => api.get('/books');
export const uploadBook = (formData) => api.post('/books', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
});
export const completeAndRateBook = (id, rating) => 
    api.put(`/books/${id}/complete?rating=${rating}`);