import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

async function testServer() {
  try {
    console.log('🧪 Testing Interview.AI Server...\n');

    // Test 1: Health Check
    console.log('1️⃣  Testing Health Endpoint...');
    const healthRes = await axios.get(`${API_URL}/health`);
    console.log('✅ Health Check:', healthRes.data);

    // Test 2: Register User
    console.log('\n2️⃣  Testing Registration...');
    const registerRes = await axios.post(`${API_URL}/auth/register`, {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'password123',
    });
    console.log('✅ Registration:', registerRes.data);
    const token = registerRes.data.token;

    // Test 3: Login
    console.log('\n3️⃣  Testing Login...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: `test${Date.now()}@example.com`,
      password: 'password123',
    });
    console.log('✅ Login:', loginRes.data);

    // Test 4: Get User Profile
    console.log('\n4️⃣  Testing Protected Route (Profile)...');
    const profileRes = await axios.get(`${API_URL}/users/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log('✅ Profile:', profileRes.data);

    // Test 5: Get Interviews
    console.log('\n5️⃣  Testing Get Interviews...');
    const interviewsRes = await axios.get(`${API_URL}/interviews`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log('✅ Interviews:', interviewsRes.data);

    console.log('\n✅ All tests passed!');
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testServer();