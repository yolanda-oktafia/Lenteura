class BioDropDevice {
  constructor({ id, name, locationName, address, capacityPercentage, weightKg, connectionStatus, lastUpdated }) {
    Object.assign(this, {
      id, name, locationName, address, capacityPercentage, weightKg, connectionStatus, lastUpdated
    });
  }

  getAlertStatus() {
    if (this.capacityPercentage >= 95) return 'CRITICAL_FULL';
    if (this.capacityPercentage >= 80) return 'WARNING';
    return 'NORMAL';
  }
}

module.exports = BioDropDevice;
