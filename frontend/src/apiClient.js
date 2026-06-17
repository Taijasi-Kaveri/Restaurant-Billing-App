export function getAuthHeaders() {
  // Update this to match how your backend issues JWTs.
  // Common options:
  // 1) Store in localStorage: localStorage.getItem('token')
  // 2) Store in sessionStorage: sessionStorage.getItem('token')
  // 3) Keep token in a global variable

  const token = window.localStorage?.getItem('token');
  if (!token) return {};

  return {
    Authorization: `Bearer ${token}`,
  };
}

