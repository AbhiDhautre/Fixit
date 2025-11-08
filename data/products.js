

// data/products.js
const products = [
    
    {
      id: 1,
      title: 'Repair Washing Machine',
      description: 'This is a description for Product 3.',
      price: 19.99,
      imageUrl: 'https://example.com/product3.jpg',
      navigateToRepairs: (navigation) => navigation.navigate('Repairs', { productId: 3 }),
    },
    
];

export default products;