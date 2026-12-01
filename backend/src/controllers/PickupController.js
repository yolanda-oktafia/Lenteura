class PickupController {
  constructor(pickupService) { this.pickupService = pickupService; }
  list = (req, res) => res.json({ requests: this.pickupService.getRequests(req.user) });
  create = (req, res, next) => {
    try { res.status(201).json({ request: this.pickupService.createRequest(req.user, req.body) }); } catch (error) { next(error); }
  };
  update = (req, res, next) => {
    try { res.json({ request: this.pickupService.updateRequest(req.params.id, req.body) }); } catch (error) { next(error); }
  };
}

module.exports = PickupController;
