class CustomerController {
  constructor(customerService) { this.customerService = customerService; }
  list = (_req, res) => res.json({ customers: this.customerService.getCustomers() });
}

module.exports = CustomerController;
