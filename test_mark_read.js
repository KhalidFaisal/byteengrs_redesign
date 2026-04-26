import axios from 'axios';

const API_URL = 'https://www.byteengrs.com/api';

async function test() {
    try {
        // 1. Login
        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            username: 'admin',
            password: 'admin123'
        });

        if (!loginRes.data.success) {
            console.error('Login failed');
            return;
        }

        const token = loginRes.data.data.token;
        console.log('Login successful.');

        // 2. Get Messages
        console.log('Fetching messages...');
        const getRes = await axios.get(`${API_URL}/messages`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const messages = getRes.data.data;
        if (messages.length === 0) {
            console.log('No messages to test with.');
            return;
        }

        const targetMsg = messages[0];
        console.log(`Testing with message ID: ${targetMsg.id}, Current Status: ${targetMsg.is_read}`);

        // 3. Mark as Read
        console.log('Marking as read...');
        const markRes = await axios.put(`${API_URL}/messages/${targetMsg.id}/read`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Mark response:', markRes.data);

        // 4. Verify
        console.log('Verifying...');
        const verifyRes = await axios.get(`${API_URL}/messages`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const updatedMsg = verifyRes.data.data.find(m => m.id === targetMsg.id);
        console.log(`New Status: ${updatedMsg.is_read}`);

    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

test();
