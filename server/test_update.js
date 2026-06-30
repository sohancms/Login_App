import axios from 'axios';

async function run() {
  try {
    // 1. Register
    const regRes = await axios.post('http://localhost:8080/api/register', {
      username: 'testuser',
      password: 'password123',
      email: 'testuser@example.com',
      firstName: 'Test',
      lastName: 'User'
    });
    console.log('Registered:', regRes.data);

    // 2. Login
    const loginRes = await axios.post('http://localhost:8080/api/login', {
      username: 'testuser',
      password: 'password123'
    });
    const token = loginRes.data.token;
    console.log('Logged in, Token:', token);

    // 3. Update
    const updateRes = await axios.put('http://localhost:8080/api/updateuser', {
      firstName: 'UpdatedName'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Update result:', updateRes.data);
    
    // 4. Verify
    const userRes = await axios.get('http://localhost:8080/api/user/testuser');
    console.log('User data:', userRes.data);

  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

run();
