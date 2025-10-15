// Authentication utilities using localStorage
export const signUp = (email, password, username) => {
  const users = JSON.parse(localStorage.getItem('anchortrading_users')) || [];
  
  // Check if user already exists
  if (users.find(user => user.email === email)) {
    throw new Error('User already exists');
  }

  const newUser = {
    id: Date.now().toString(),
    email,
    password, // In real app, you would hash this password!
    username,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem('anchortrading_users', JSON.stringify(users));
  localStorage.setItem('anchortrading_current_user', JSON.stringify(newUser));
  
  return newUser;
};

export const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem('anchortrading_users')) || [];
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Invalid email or password');
  }

  localStorage.setItem('anchortrading_current_user', JSON.stringify(user));
  return user;
};

export const logout = () => {
  localStorage.removeItem('anchortrading_current_user');
  localStorage.removeItem('anchortrading_wallet');
};

export const checkAuth = () => {
  const userData = localStorage.getItem('anchortrading_current_user');
  if (userData) {
    return {
      isAuthenticated: true,
      user: JSON.parse(userData)
    };
  }
  return {
    isAuthenticated: false,
    user: null
  };
};

export const getCurrentUser = () => {
  const userData = localStorage.getItem('anchortrading_current_user');
  return userData ? JSON.parse(userData) : null;
};

export const updateUserProfile = (updatedUserData) => {
  const users = JSON.parse(localStorage.getItem('anchortrading_users')) || [];
  const currentUser = getCurrentUser();
  
  if (!currentUser) {
    throw new Error('No user logged in');
  }

  // Update user in users array
  const updatedUsers = users.map(user => 
    user.id === currentUser.id 
      ? { ...user, ...updatedUserData }
      : user
  );

  // Update current user
  const updatedUser = { ...currentUser, ...updatedUserData };
  
  localStorage.setItem('anchortrading_users', JSON.stringify(updatedUsers));
  localStorage.setItem('anchortrading_current_user', JSON.stringify(updatedUser));
  
  return updatedUser;
};