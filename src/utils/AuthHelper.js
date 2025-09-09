// Save user data to localStorage
export const saveUser = (user) => {
  localStorage.setItem("user_" + user.phone, JSON.stringify(user));
};

// Retrieve user data by phone number
export const getUser = (phone) => {
  return JSON.parse(localStorage.getItem("user_" + phone));
};

// Set currently logged-in user's phone
export const setLoggedInUser = (phone) => {
  localStorage.setItem("loggedInUser", phone);
};

// Get currently logged-in user's phone
export const getLoggedInUser = () => {
  return localStorage.getItem("loggedInUser");
};

// Logout user (clear current session)
export const logout = () => {
  localStorage.removeItem("loggedInUser");
};
     