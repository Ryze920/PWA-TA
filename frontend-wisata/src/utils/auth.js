// src/utils/auth.js

// SIMPAN DATA LOGIN DARI BACKEND
export const saveAuth = ({ token, user }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};

// AMBIL TOKEN
export const getToken = () => {
  return localStorage.getItem("token");
};

// AMBIL USER LOGIN
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// CEK APAKAH USER LOGIN
export const isLoggedIn = () => {
  return !!getToken() && !!getCurrentUser();
};

// CEK APAKAH ADMIN
export const isAdmin = () => {
  const user = getCurrentUser();
  return user?.role === "ADMIN";
};

// LOGOUT SEMUA ROLE
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// ALIAS LAMA BIAR KODE LAMA TIDAK LANGSUNG ERROR
export const logoutUser = logout;

// GUEST MODE
export const setGuestMode = () => {
  logout();
};

// ADMIN HELPER
export const getAdmin = () => {
  const user = getCurrentUser();
  return user?.role === "ADMIN" ? user : null;
};

export const logoutAdmin = logout;
