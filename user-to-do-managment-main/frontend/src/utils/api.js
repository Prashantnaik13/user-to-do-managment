const API_URL = 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('token');
}

async function apiCall(endpoint, method = 'GET', body = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const token = getToken();
  if (token) {
    options.headers['Authorization'] = token;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}${endpoint}`, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

export const authAPI = {
  register: (data) => apiCall('/auth/register', 'POST', data),
  login: (data) => apiCall('/auth/login', 'POST', data)
};

export const userAPI = {
  getProfile: () => apiCall('/user/profile'),
  updateProfile: (data) => apiCall('/user/profile', 'PUT', data),
  changePassword: (data) => apiCall('/user/change-password', 'PUT', data)
};

export const taskAPI = {
  getAll: () => apiCall('/tasks'),
  create: (data) => apiCall('/tasks', 'POST', data),
  update: (id, data) => apiCall(`/tasks/${id}`, 'PUT', data),
  delete: (id) => apiCall(`/tasks/${id}`, 'DELETE')
};
