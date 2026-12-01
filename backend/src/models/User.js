class User {
  constructor({ id, name, email, password, role = 'USER', balance = 0, totalLiters = 0, phone = '' }) {
    Object.assign(this, { id, name, email, password, role, balance, totalLiters, phone });
  }

  toPublicProfile() {
    const { password, ...profile } = this;
    return profile;
  }
}

module.exports = User;
