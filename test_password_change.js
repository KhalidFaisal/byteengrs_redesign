import axios from 'axios';

const API_URL = 'https://www.byteengrs.com/api';

async function test() {
    try {
        // 1. Login
        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            username: 'admin',
            password: 'admin123' // Assuming this is still the password
        });

        if (!loginRes.data.success) {
            console.error('Login failed:', loginRes.data);
            return;
        }

        const token = loginRes.data.data.token;
        console.log('Login successful.');

        // 2. Change Password
        console.log('Attempting to change password...');
        // We'll try to change it to the SAME password just to test the update query
        // Or a new one if we want to be sure. Let's try "admin123" -> "admin123" first.
        // If the DB updates 0 rows, it should still return success (true).

        const changeRes = await axios.post(`${API_URL}/auth/change-password`, {
            current_password: 'admin123',
            new_password: 'admin123'
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log('Response:', JSON.stringify(changeRes.data, null, 2));

    } catch (error) {
        console.error('Error Status:', error.response?.status);
        console.error('Error Data:', JSON.stringify(error.response?.data, null, 2));
    }
}

test();
