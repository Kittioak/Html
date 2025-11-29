// Thai Art & Culture - Main Script

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setupLogout();
});

const checkAuth = () => {
    const user = localStorage.getItem('thaiCultureUser');
    const path = window.location.pathname;
    const isAuthPage = path.includes('login.html') || path.includes('signup.html');

    // If user IS logged in and IS on an auth page, redirect to index
    if (user && isAuthPage) {
        window.location.href = 'index.html';
    }

    // Update UI based on auth state
    if (user) {
        updateHeader(JSON.parse(user));
    }
};

const updateHeader = (userData) => {
    const nav = document.querySelector('nav ul');
    if (nav) {
        // Remove Login button if it exists
        const loginBtn = nav.querySelector('.auth-btn');
        if (loginBtn && loginBtn.innerText === 'Login') {
            loginBtn.parentElement.remove();
        }

        // Add User Info and Logout
        if (!nav.querySelector('#logout-btn')) {
            const userLi = document.createElement('li');
            userLi.innerHTML = `<span>Welcome, ${userData.name}</span>`;
            nav.appendChild(userLi);

            const logoutLi = document.createElement('li');
            logoutLi.innerHTML = `<a href="#" id="logout-btn" class="auth-btn" style="background-color: var(--accent-color);">Logout</a>`;
            nav.appendChild(logoutLi);

            // Re-bind logout listener since we added it dynamically
            setupLogout();
        }
    }
};

const setupLogout = () => {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('thaiCultureUser');
            window.location.href = 'login.html';
        });
    }
};

// Login Function
const handleLogin = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;

    if (username && password) {
        // Simulate successful login
        const mockUser = {
            name: username,
            username: username
        };
        localStorage.setItem('thaiCultureUser', JSON.stringify(mockUser));
        window.location.href = 'index.html';
    } else {
        alert('Please enter username and password');
    }
};

// Signup Function
const handleSignup = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const surname = e.target.surname.value;
    const province = e.target.province.value;
    const nationality = e.target.nationality.value;

    if (name && surname) {
        // Simulate successful signup -> auto login
        const newUser = {
            name: name,
            surname: surname,
            province: province,
            nationality: nationality
        };
        localStorage.setItem('thaiCultureUser', JSON.stringify(newUser));
        alert('Registration Successful! Welcome to Thai Art & Culture.');
        window.location.href = 'index.html';
    } else {
        alert('Please fill in all required fields');
    }
};
