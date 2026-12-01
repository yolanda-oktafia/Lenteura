class AuthController {
  constructor(authService) { this.authService = authService; }
  login = (req, res, next) => {
    try { res.json(this.authService.login(req.body)); } catch (error) { next(error); }
  };
  register = (req, res, next) => {
    try { res.status(201).json(this.authService.register(req.body)); } catch (error) { next(error); }
  };
  me = (req, res) => res.json({ user: req.user.toPublicProfile() });
}

module.exports = AuthController;
