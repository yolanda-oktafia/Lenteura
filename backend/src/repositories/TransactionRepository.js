const Transaction = require('../models/Transaction');

class TransactionRepository {
  constructor() {
    this.transactions = [
      new Transaction({ id: 'TX-1003', userId: 'user-1', type: 'DEPOSIT', description: 'Setoran BioDrop · Sudirman', liters: 12, amount: 72000, date: '2026-10-12T09:30:00.000Z' }),
      new Transaction({ id: 'TX-1002', userId: 'user-1', type: 'WITHDRAWAL', description: 'Penarikan ke GoPay', amount: -50000, date: '2026-10-08T14:00:00.000Z' }),
      new Transaction({ id: 'TX-1001', userId: 'user-1', type: 'DEPOSIT', description: 'Setoran BioDrop · Blok M', liters: 19, amount: 114000, date: '2026-10-03T11:15:00.000Z' })
    ];
  }

  findByUserId(userId) { return this.transactions.filter((transaction) => transaction.userId === userId); }
  findAll() { return this.transactions; }
  save(transaction) { this.transactions.unshift(transaction); return transaction; }
}

module.exports = TransactionRepository;
