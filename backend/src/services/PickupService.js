const PickupRequest = require('../models/PickupRequest');

class PickupService {
  constructor(pickupRepository, userRepository) {
    this.pickupRepository = pickupRepository;
    this.userRepository = userRepository;
  }

  getRequests(user) {
    const requests = user.role === 'ADMIN'
      ? this.pickupRepository.findAll()
      : this.pickupRepository.findByUserId(user.id);
    return requests.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  createRequest(user, payload) {
    const estimatedLiters = Number(payload.estimatedLiters);
    if (!Number.isFinite(estimatedLiters) || estimatedLiters <= 10) {
      const error = new Error('Layanan penjemputan tersedia untuk setoran lebih dari 10 liter.');
      error.statusCode = 400;
      throw error;
    }
    if (!payload.address || !payload.scheduledAt) {
      const error = new Error('Alamat dan jadwal penjemputan wajib diisi.');
      error.statusCode = 400;
      throw error;
    }
    return this.pickupRepository.save(new PickupRequest({
      id: `PU-${Date.now()}`, userId: user.id, userName: user.name,
      address: payload.address.trim(), estimatedLiters, scheduledAt: payload.scheduledAt,
      note: payload.note || '', photoName: payload.photoName || ''
    }));
  }

  updateRequest(id, { status, driver }) {
    const request = this.pickupRepository.findById(id);
    if (!request) {
      const error = new Error('Permohonan tidak ditemukan.');
      error.statusCode = 404;
      throw error;
    }
    const allowedStatuses = ['Disetujui', 'Dalam perjalanan', 'Selesai', 'Ditolak'];
    if (status && !allowedStatuses.includes(status)) {
      const error = new Error('Status penjemputan tidak valid.');
      error.statusCode = 400;
      throw error;
    }
    if (status) request.status = status;
    if (driver !== undefined) request.driver = driver || null;
    return request;
  }
}

module.exports = PickupService;
