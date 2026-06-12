import { faker } from '@faker-js/faker'

// Generate a mock product payload
const fakeProduct = {
  name: faker.commerce.productName(),
  price: parseFloat(faker.commerce.price({ min: 5, max: 150, dec: 2 })),
  description: faker.commerce.productDescription(),
  category: faker.commerce.department(),
  stock: faker.number.int({ min: 10, max: 100 }),
  // Returns a highly realistic placeholder image url
  imageUrl: faker.image.urlLoremFlickr({ category: 'business' }),
}

console.log('📦 Generated Fake Product Matrix:', fakeProduct)