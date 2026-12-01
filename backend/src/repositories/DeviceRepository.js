const BioDropDevice = require('../models/BioDropDevice');

class DeviceRepository {
  constructor() {
    this.devices = [
      new BioDropDevice({ id: 'BD-001', name: 'BioDrop Sudirman', locationName: 'SPBU Pertamina 31.102.02', address: 'Jl. Jend. Sudirman, Jakarta Pusat', capacityPercentage: 40, weightKg: 82.4, connectionStatus: 'ONLINE', lastUpdated: new Date().toISOString() }),
      new BioDropDevice({ id: 'BD-002', name: 'BioDrop Blok M', locationName: 'SPBU Pertamina 34.121.01', address: 'Jl. Panglima Polim, Jakarta Selatan', capacityPercentage: 85, weightKg: 174.8, connectionStatus: 'ONLINE', lastUpdated: new Date().toISOString() }),
      new BioDropDevice({ id: 'BD-003', name: 'BioDrop Kelapa Gading', locationName: 'SPBU Pertamina 31.142.01', address: 'Jl. Boulevard Raya, Jakarta Utara', capacityPercentage: 96, weightKg: 196.2, connectionStatus: 'OFFLINE', lastUpdated: new Date().toISOString() })
    ];
  }

  findAll() { return this.devices; }
  findById(id) { return this.devices.find((device) => device.id === id) || null; }
}

module.exports = DeviceRepository;
