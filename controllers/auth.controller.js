const axios = require('axios');

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const { data } = await axios.post(
      `${process.env.SUPABASE_URL}/auth/v1/token?grant_type=password`,
      {
        email,
        password,
      },
      {
        headers: {
          apiKey: process.env.SUPABASE_API_KEY,
          'Content-Type': 'application/json',
        },
      }
    );

    return res.json({ token: data.access_token, user: data.user });
  } catch (error) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }
};