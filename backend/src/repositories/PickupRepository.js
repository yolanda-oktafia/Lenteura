const PickupRequest = require('../models/PickupRequest');

class PickupRepository {
  constructor() {
    this.requests = [
      new PickupRequest({ id: 'PU-2041', userId: 'user-1', userName: 'Ayu Pratiwi', address: 'Jl. Tebet Barat Dalam II No. 18, Jakarta Selatan', estimatedLiters: 18, scheduledAt: '2026-10-16T10:00:00.000Z', note: 'Minyak jelantah tersimpan dalam jeriken tertutup.', status: 'Disetujui', driver: 'Budi Santoso', createdAt: '2026-10-13T07:30:00.000Z' }),
      new PickupRequest({ id: 'PU-2040', userId: 'user-1', userName: 'Ayu Pratiwi', address: 'Jl. Tebet Barat Dalam II No. 18, Jakarta Selatan', estimatedLiters: 25, scheduledAt: '2026-10-18T14:00:00.000Z', note: 'Mohon hubungi sebelum tiba.', status: 'Menunggu persetujuan', createdAt: '2026-10-13T08:45:00.000Z' })
    ];
  }

  findAll() { return this.requests; }
  findByUserId(userId) { return this.requests.filter((request) => request.userId === userId); }
  findById(id) { return this.requests.find((request) => request.id === id) || null; }
  save(request) { this.requests.unshift(request); return request; }
}

module.exports = PickupRepository;
