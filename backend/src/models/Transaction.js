class Transaction {
  constructor({ id, userId, type, description, liters = 0, amount, status = 'Berhasil', date = new Date().toISOString() }) {
    Object.assign(this, { id, userId, type, description, liters, amount, status, date });
  }
}

module.exports = Transaction;
