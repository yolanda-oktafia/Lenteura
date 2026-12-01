class DeviceService {
  constructor(deviceRepository) { this.deviceRepository = deviceRepository; }
  getAllDevices() { return this.deviceRepository.findAll(); }

  checkDeviceAlerts(deviceId) {
    const device = this.deviceRepository.findById(deviceId);
    if (!device) {
      const error = new Error('Perangkat tidak ditemukan.');
      error.statusCode = 404;
      throw error;
    }
    return {
      deviceId: device.id,
      locationName: device.locationName,
      capacityPercentage: device.capacityPercentage,
      status: device.getAlertStatus()
    };
  }
}

module.exports = DeviceService;
