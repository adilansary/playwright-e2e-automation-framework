const { faker } = require('@faker-js/faker');

class TestDataGenerator {
  static generateShippingInfo() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      postalCode: faker.location.zipCode(),
    };
  }

  static invalidShippingInfo() {
    return {
      missingFirstName: {
        firstName: '',
        lastName: faker.person.lastName(),
        postalCode: faker.location.zipCode(),
      },
      missingLastName: {
        firstName: faker.person.firstName(),
        lastName: '',
        postalCode: faker.location.zipCode(),
      },
      missingPostalCode: {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        postalCode: '',
      },
    };
  }

  static generateUserCredentials() {
    return {
      username: faker.internet.username(),
      password: faker.internet.password({ length: 12 }),
    };
  }
}

module.exports = { TestDataGenerator };
