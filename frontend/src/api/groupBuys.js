import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

export const getGroupBuys = () => api.get('/group-buys').then(res => res.data);

export const getGroupBuy = (id) => api.get(`/group-buys/${id}`).then(res => res.data);

export const createGroupBuy = (data) => api.post('/group-buys', data).then(res => res.data);

export const joinGroupBuy = (id) => api.post(`/group-buys/${id}/join`).then(res => res.data);
