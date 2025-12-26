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

// 在现有代码后添加

// 清除所有认证和聊天相关数据
export const clearAllAuthData = () => {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('username');
  localStorage.removeItem('email');
  localStorage.removeItem('current_session');
  // 可以添加更多需要清理的数据
};

// 登出函数
export const logoutUser = () => {
  clearAllAuthData();
  window.location.href = '/login'; // 强制刷新到登录页
};