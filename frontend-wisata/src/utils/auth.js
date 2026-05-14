const DUMMY_USER = {
  email: "Samsul@gmail.com",
  password: "123456",
  name: "Samsul",
};

const DUMMY_Admin = {
  email: "Admin@gmail.com",
  password: "123456",
  name: "ADMIN",
};

export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

export const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

export const registerUser = (newUser) => {
  const users = getUsers();

  const exists = users.find((u) => u.email === newUser.email);
  if (exists) {
    return { success: false, message: "Email sudah terdaftar" };
  }

  users.push(newUser);
  saveUsers(users);

  return { success: true };
};

// Login
export const loginUser = (email, password) => {
  if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
    localStorage.setItem("user", JSON.stringify(DUMMY_USER));
    return { success: true };
  }

  return {
    success: false,
    message: "Email atau password salah",
  };
};

// GET USER
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const logoutUser = () => {
  localStorage.removeItem("user");
};

// 🔥 DEBUG HELPER
export const setGuestMode = () => {
  localStorage.removeItem("user");
};

export const setLoginMode = () => {
  localStorage.setItem("user", JSON.stringify(DUMMY_USER));
};

// ADMIN
export const getAdmin = () => {
  return JSON.parse(localStorage.getItem("admin"));
};

export const setAdminSession = (data) => {
  localStorage.setItem("admin", JSON.stringify(data));
};

export const logoutAdmin = () => {
  localStorage.removeItem("admin");
};

export const setAdminLoginMode = () => {
  localStorage.setItem("admin", JSON.stringify(DUMMY_Admin));
};

//  Console untuk cek
//  login
// localStorage.setItem("user", JSON.stringify({
//   email: "test@gmail.com",
//   name: "Samsul"
// }));

//  LE guest
// localStorage.removeItem("user");
