import axios from 'axios';

// Configuration
const API_URL = 'https://www.byteengrs.com/api'; // User's live URL
// const API_URL = 'http://localhost/api'; // Local testing

async function test() {
    try {
        console.log('1. Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            username: 'admin',
            password: 'admin123'
        });

        if (!loginRes.data.success) {
            console.error('Login failed:', loginRes.data);
            return;
        }

        const token = loginRes.data.data.token;
        console.log('Login successful. Token:', token.substring(0, 20) + '...');

        console.log('\n2. Sending a test message...');
        const msgRes = await axios.post(`${API_URL}/messages`, {
            name: 'Test User',
            email: 'test@example.com',
            subject: 'Test Subject',
            message: 'This is a test message from the verification script.'
        });

        console.log('Message sent:', msgRes.data);

        console.log('\n3. Fetching messages...');
        const getRes = await axios.get(`${API_URL}/messages`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (getRes.data.success) {
            const messages = getRes.data.data;
            console.log(`Fetched ${messages.length} messages.`);
            if (messages.length > 0) {
                console.log('Latest message:', messages[0]);
            } else {
                console.warn('No messages found!');
            }
        } else {
            console.error('Failed to fetch messages:', getRes.data);
        }

    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

test();
