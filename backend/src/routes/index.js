const express = require('express');

function createRoutes({ authService, authController, deviceController, balanceController, pickupController, customerController }) {
  const router = express.Router();
  const authenticate = (req, res, next) => {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    const user = authService.getUserForToken(token);
    if (!user) return res.status(401).json({ error: 'Sesi tidak valid. Silakan masuk kembali.' });
    req.user = user;
    next();
  };
  const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'ADMIN') return res.status(403).json({ error: 'Akses khusus admin.' });
    next();
  };

  router.post('/auth/login', authController.login);
  router.post('/auth/register', authController.register);
  router.get('/auth/me', authenticate, authController.me);
  router.get('/dashboard', authenticate, balanceController.dashboard);
  router.post('/balance/withdraw', authenticate, balanceController.withdraw);
  router.get('/devices', authenticate, deviceController.list);
  router.get('/devices/:id/alerts', authenticate, deviceController.alert);
  router.get('/customers', authenticate, requireAdmin, customerController.list);
  router.get('/pickups', authenticate, pickupController.list);
  router.post('/pickups', authenticate, pickupController.create);
  router.patch('/pickups/:id', authenticate, requireAdmin, pickupController.update);
  return router;
}

module.exports = createRoutes;
