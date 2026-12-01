class CustomerService {
  constructor(userRepository, pickupRepository) {
    this.userRepository = userRepository;
    this.pickupRepository = pickupRepository;
  }

  getCustomers() {
    return this.userRepository.findAll()
      .filter((user) => user.role === 'USER')
      .map((user) => ({
        ...user.toPublicProfile(),
        pickupCount: this.pickupRepository.findByUserId(user.id).length
      }));
  }
}

module.exports = CustomerService;
