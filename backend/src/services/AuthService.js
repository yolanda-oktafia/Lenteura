const { randomBytes } = require('crypto');
const User = require('../models/User');

class AuthService {
  constructor(userRepository) {
    this.userRepository = userRepository;
    this.sessions = new Map();
  }

  login({ email, password }) {
    const user = this.userRepository.findByEmail(email);
    if (!user || user.password !== password) {
      const error = new Error('Email atau kata sandi tidak sesuai.');
      error.statusCode = 401;
      throw error;
    }
    const token = randomBytes(24).toString('hex');
    this.sessions.set(token, user.id);
    return { token, user: user.toPublicProfile() };
  }

  register({ name, email, password, phone = '' }) {
    if (!name || !email || !password || password.length < 6) {
      const error = new Error('Nama, email, dan kata sandi minimal 6 karakter wajib diisi.');
      error.statusCode = 400;
      throw error;
    }
    if (this.userRepository.findByEmail(email)) {
      const error = new Error('Email sudah terdaftar.');
      error.statusCode = 409;
      throw error;
    }
    const user = this.userRepository.save(new User({
      id: `user-${Date.now()}`, name: name.trim(), email: email.trim(), password, phone, role: 'USER'
    }));
    return this.createSession(user);
  }

  createSession(user) {
    const token = randomBytes(24).toString('hex');
    this.sessions.set(token, user.id);
    return { token, user: user.toPublicProfile() };
  }

  getUserForToken(token) {
    const userId = this.sessions.get(token);
    return userId ? this.userRepository.findById(userId) : null;
  }
}

module.exports = AuthService;
