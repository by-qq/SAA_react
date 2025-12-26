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

// 角色管理接口
export const listRoles = async () => {
  try {
    const response = await apiClient.get('/rbac/roles');
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const listPermissions = async (module = null) => {
  try {
    const params = module ? { module } : {};
    const response = await apiClient.get('/rbac/permissions', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getRolePermissions = async (roleCode) => {
  try {
    const response = await apiClient.get(`/rbac/roles/${roleCode}/permissions`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const setRolePermissions = async (roleCode, permCodes) => {
  try {
    const response = await apiClient.put(`/rbac/roles/${roleCode}/permissions`, {
      prem_codes: permCodes
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// 用户角色管理接口
export const getUserRoles = async (username) => {
  try {
    const response = await apiClient.get(`/rbac/users/${username}/roles`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const setUserRoles = async (username, roleCodes) => {
  try {
    const response = await apiClient.put(`/rbac/users/${username}/roles`, {
      role_codes: roleCodes
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// 用户管理接口（获取用户列表）
export const listUsers = async () => {
  try {
    const response = await apiClient.get('/users');
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};