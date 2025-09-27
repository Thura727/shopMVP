// Test single product API endpoint
const axios = require('axios');

async function testSingleProduct() {
  try {
    console.log('='.repeat(80));
    console.log('TESTING SINGLE PRODUCT API ENDPOINT');
    console.log('='.repeat(80));
    
    // Test product ID 1
    const response = await axios.get('http://localhost:8000/api/products/1', {
      headers: {
        'Accept': 'application/json',
        'Cache-Control': 'no-cache'
      }
    });
    
    console.log('\n📊 SINGLE PRODUCT API RESPONSE');
    console.log('-'.repeat(40));
    console.log(`Status Code: ${response.status}`);
    console.log('\n📦 PRODUCT DETAILS');
    console.log('='.repeat(50));
    
    const product = response.data;
    console.log(`ID: ${product.id}`);
    console.log(`Name: ${product.name}`);
    console.log(`Description: ${product.description || 'No description'}`);
    console.log(`Price: $${product.price}`);
    console.log(`Discount: ${product.discount}%`);
    console.log(`Stock: ${product.stock}`);
    console.log(`Types: ${product.types || 'Not specified'}`);
    console.log(`Colors: ${product.colors || 'Not specified'}`);
    console.log(`Video: ${product.video || 'No video'}`);
    console.log(`Image (pics): ${product.pics || 'No image'}`);
    console.log(`Status: ${product.status || 'active'}`);
    
    if (product.category) {
      console.log(`Category: ${product.category.name} (ID: ${product.category.id})`);
    }
    
    if (product.shop) {
      console.log(`Shop: ${product.shop.name} (ID: ${product.shop.id})`);
    }
    
    console.log(`Created: ${product.created_at}`);
    console.log(`Updated: ${product.updated_at}`);
    
    console.log('\n📋 COMPLETE JSON RESPONSE');
    console.log('='.repeat(80));
    console.log(JSON.stringify(response.data, null, 2));
    
    return response.data;
  } catch (error) {
    console.error('\n❌ API ERROR');
    console.error('-'.repeat(20));
    console.error('Error Message:', error.message);
    if (error.response) {
      console.error('Response Status:', error.response.status);
      console.error('Response Data:', JSON.stringify(error.response.data, null, 2));
    }
    return null;
  }
}

testSingleProduct();
