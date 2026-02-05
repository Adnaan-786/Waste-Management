const API_BASE = 'http://localhost:3001/api';

// Helper for making authenticated requests
async function fetchAPI(endpoint, options = {}) {
    const token = localStorage.getItem('token');

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
    };

    const response = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'API request failed');
    }

    return data;
}

// Auth
export const auth = {
    login: (email, password) =>
        fetchAPI('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        }),
    register: (name, email, password, role = 'citizen') =>
        fetchAPI('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password, role }),
        }),
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
};

// Users
export const users = {
    getMe: () => fetchAPI('/users/me'),
    updatePoints: (points) =>
        fetchAPI('/users/me/points', {
            method: 'PATCH',
            body: JSON.stringify({ points }),
        }),
};

// Stats
export const stats = {
    getDashboard: () => fetchAPI('/stats'),
    getDetailed: () => fetchAPI('/stats/detailed'),
};

// Schedules
export const schedules = {
    getAll: () => fetchAPI('/schedules'),
    getNext: () => fetchAPI('/schedules/next'),
    create: (schedule) =>
        fetchAPI('/schedules', {
            method: 'POST',
            body: JSON.stringify(schedule),
        }),
    updateStatus: (id, status) =>
        fetchAPI(`/schedules/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        }),
};

// Violations
export const violations = {
    getAll: () => fetchAPI('/violations'),
    report: (violation) =>
        fetchAPI('/violations', {
            method: 'POST',
            body: JSON.stringify(violation),
        }),
    updateStatus: (id, status) =>
        fetchAPI(`/violations/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        }),
};

// Safety Checks
export const safetyChecks = {
    getAll: () => fetchAPI('/safety-checks'),
    getToday: () => fetchAPI('/safety-checks/today'),
    submit: (check) =>
        fetchAPI('/safety-checks', {
            method: 'POST',
            body: JSON.stringify(check),
        }),
};

export default {
    auth,
    users,
    stats,
    schedules,
    violations,
    safetyChecks,
};
