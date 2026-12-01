const User = require("../models/User");

class UserRepository {
  constructor() {
    this.users = [
      new User({
        id: "user-1",
        name: "Jane Doe",
        email: "user@setorminyak.id",
        password: "demo123",
        role: "USER",
        balance: 186000,
        totalLiters: 31,
        phone: "0812 3456 7890",
      }),
      new User({
        id: "user-2",
        name: "Admin BioDrop",
        email: "admin@setorminyak.id",
        password: "demo123",
        role: "ADMIN",
        balance: 0,
        totalLiters: 0,
      }),
    ];
  }

  findAll() {
    return this.users;
  }
  findById(id) {
    return this.users.find((user) => user.id === id) || null;
  }
  findByEmail(email) {
    return (
      this.users.find(
        (user) => user.email.toLowerCase() === email.toLowerCase(),
      ) || null
    );
  }
  save(user) {
    this.users.push(user);
    return user;
  }
}

module.exports = UserRepository;
