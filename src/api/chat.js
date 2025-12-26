import axios from 'axios';
import { getAuthToken } from '../utils/auth';

const API_BASE_URL = 'http://127.0.0.1:8002';

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 添加请求拦截器，自动添加认证 token
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 发送聊天消息
export const sendChatMessage = async (messageData) => {
  try {
    const response = await apiClient.post('/chat', messageData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// 获取聊天历史（如果需要）
export const getChatHistory = async (sessionId = null) => {
  try {
    const params = sessionId ? { session_id: sessionId } : {};
    const response = await apiClient.get('/chat/history', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// 清除聊天历史
export const clearChatHistory = async (sessionId = null) => {
  try {
    const response = await apiClient.delete('/chat/history', {
      params: sessionId ? { session_id: sessionId } : {}
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};