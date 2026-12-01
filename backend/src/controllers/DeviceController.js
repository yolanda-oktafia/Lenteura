class DeviceController {
  constructor(deviceService) { this.deviceService = deviceService; }
  list = (_req, res) => res.json({ devices: this.deviceService.getAllDevices() });
  alert = (req, res, next) => {
    try { res.json(this.deviceService.checkDeviceAlerts(req.params.id)); } catch (error) { next(error); }
  };
}

module.exports = DeviceController;
