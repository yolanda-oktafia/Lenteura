class PickupRequest {
  constructor({ id, userId, userName, address, estimatedLiters, scheduledAt, note = '', photoName = '', status = 'Menunggu persetujuan', driver = null, createdAt = new Date().toISOString() }) {
    Object.assign(this, {
      id, userId, userName, address, estimatedLiters, scheduledAt, note, photoName, status, driver, createdAt,
      estimatedReward: estimatedLiters * 6000,
      pickupFee: 0
    });
  }
}

module.exports = PickupRequest;
