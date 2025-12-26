// 存储 Token 到 localStorage
export const setAuthToken = (token) => {
  localStorage.setItem('auth_token', token);
};

// 从 localStorage 获取 Token
export const getAuthToken = () => {
  return localStorage.getItem('auth_token');
};

// 移除 Token
export const removeAuthToken = () => {
  localStorage.removeItem('auth_token');
};

// 检查用户是否已登录
export const isAuthenticated = () => {
  return !!getAuthToken();
};

// 获取 Authorization header
export const getAuthHeader = () => {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};