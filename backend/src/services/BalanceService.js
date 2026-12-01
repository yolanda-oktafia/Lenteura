const Transaction = require('../models/Transaction');

class BalanceService {
  constructor(userRepository, transactionRepository) {
    this.userRepository = userRepository;
    this.transactionRepository = transactionRepository;
  }

  getDashboard(userId) {
    const user = this.userRepository.findById(userId);
    if (!user) throw new Error('Pengguna tidak ditemukan.');
    return {
      user: user.toPublicProfile(),
      balance: user.balance,
      totalLiters: user.totalLiters,
      transactions: this.transactionRepository.findByUserId(userId)
    };
  }

  withdraw(userId, { amount, destination, accountName, accountNumber }) {
    const user = this.userRepository.findById(userId);
    const numericAmount = Number(amount);
    if (!Number.isInteger(numericAmount) || numericAmount < 10000) {
      const error = new Error('Minimum penarikan adalah Rp10.000.');
      error.statusCode = 400;
      throw error;
    }
    if (!destination || !accountName || !/^[\d\s-]{5,24}$/.test(String(accountNumber || ''))) {
      const error = new Error('Tujuan, nama pemilik, dan nomor rekening atau nomor HP yang valid wajib diisi.');
      error.statusCode = 400;
      throw error;
    }
    if (!user || user.balance < numericAmount) {
      const error = new Error('Saldo tidak mencukupi.');
      error.statusCode = 400;
      throw error;
    }
    user.balance -= numericAmount;
    const transaction = this.transactionRepository.save(new Transaction({
      id: `TX-${Date.now()}`, userId, type: 'WITHDRAWAL',
      description: `Penarikan ke ${destination}`, amount: -numericAmount
    }));
    return { balance: user.balance, transaction };
  }
}

module.exports = BalanceService;
