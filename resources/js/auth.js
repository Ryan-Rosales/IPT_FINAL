export const auth = {
  set(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    if (window.axios) {
      window.axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  },
  clear() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    if (window.axios) {
      delete window.axios.defaults.headers.common['Authorization'];
    }
  },
  token() {
    return localStorage.getItem('token');
  },
  user() {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  }
};
