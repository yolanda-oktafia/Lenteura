class BalanceController {
  constructor(balanceService) { this.balanceService = balanceService; }
  dashboard = (req, res, next) => {
    try { res.json(this.balanceService.getDashboard(req.user.id)); } catch (error) { next(error); }
  };
  withdraw = (req, res, next) => {
    try { res.status(201).json(this.balanceService.withdraw(req.user.id, req.body)); } catch (error) { next(error); }
  };
}

module.exports = BalanceController;
