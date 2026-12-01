const express = require('express');
const cors = require('cors');
const UserRepository = require('./repositories/UserRepository');
const DeviceRepository = require('./repositories/DeviceRepository');
const TransactionRepository = require('./repositories/TransactionRepository');
const PickupRepository = require('./repositories/PickupRepository');
const AuthService = require('./services/AuthService');
const DeviceService = require('./services/DeviceService');
const BalanceService = require('./services/BalanceService');
const PickupService = require('./services/PickupService');
const CustomerService = require('./services/CustomerService');
const AuthController = require('./controllers/AuthController');
const DeviceController = require('./controllers/DeviceController');
const BalanceController = require('./controllers/BalanceController');
const PickupController = require('./controllers/PickupController');
const CustomerController = require('./controllers/CustomerController');
const createRoutes = require('./routes');

const userRepository = new UserRepository();
const deviceRepository = new DeviceRepository();
const transactionRepository = new TransactionRepository();
const pickupRepository = new PickupRepository();
const authService = new AuthService(userRepository);

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || true }));
app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'SetorMinyak API' }));
app.use('/api', createRoutes({
  authService,
  authController: new AuthController(authService),
  deviceController: new DeviceController(new DeviceService(deviceRepository)),
  balanceController: new BalanceController(new BalanceService(userRepository, transactionRepository)),
  pickupController: new PickupController(new PickupService(pickupRepository, userRepository)),
  customerController: new CustomerController(new CustomerService(userRepository, pickupRepository))
}));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.statusCode || 500).json({ error: error.statusCode ? error.message : 'Terjadi kesalahan pada server.' });
});

const port = Number(process.env.PORT || 4000);
if (require.main === module) {
  app.listen(port, () => console.log(`SetorMinyak API berjalan di http://localhost:${port}`));
}

module.exports = app;
