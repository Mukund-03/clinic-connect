export function logout() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('tokenType');
  localStorage.removeItem('expiresAt');
  localStorage.removeItem('auth');
  window.location.href = '/login';
}

export default logout;
