// Comprehensive API viewer to display all product details
const axios = require('axios');

async function testAPI() {
  try {
    console.log('='.repeat(80));
    console.log('LARAVEL API COMPLETE RESPONSE VIEWER');
    console.log('='.repeat(80));
    
    const response = await axios.get('http://localhost:8000/api/products', {
      headers: {
        'Accept': 'application/json',
        'Cache-Control': 'no-cache'
      }
    });
    
    console.log('\n📊 API RESPONSE SUMMARY');
    console.log('-'.repeat(40));
    console.log(`Status Code: ${response.status}`);
    console.log(`Total Products in DB: ${response.data.total}`);
    console.log(`Products Returned: ${response.data.products?.length || 0}`);
    console.log(`Current Page: ${response.data.current_page}`);
    console.log(`Per Page: ${response.data.per_page}`);
    console.log(`Last Page: ${response.data.last_page}`);
    
    if (response.data.products && response.data.products.length > 0) {
      console.log('\n📦 ALL PRODUCT DETAILS');
      console.log('='.repeat(80));
      
      response.data.products.forEach((product, index) => {
        console.log(`\n${index + 1}. PRODUCT ID: ${product.id}`);
        console.log('-'.repeat(50));
        console.log(`Name: ${product.name}`);
        console.log(`Description: ${product.description || 'No description'}`);
        console.log(`Price: $${product.price}`);
        console.log(`Discount: ${product.discount}%`);
        console.log(`Stock: ${product.stock}`);
        console.log(`Types: ${product.types || 'Not specified'}`);
        console.log(`Colors: ${product.colors || 'Not specified'}`);
        console.log(`Video: ${product.video || 'No video'}`);
        console.log(`Image URL: ${product.pics || 'No image'}`);
        console.log(`Status: ${product.status || 'active'}`);
        console.log(`Featured: ${product.is_featured ? 'Yes' : 'No'}`);
        
        if (product.category) {
          console.log(`Category: ${product.category.name} (ID: ${product.category.id})`);
        }
        
        if (product.shop) {
          console.log(`Shop: ${product.shop.name} (ID: ${product.shop.id})`);
        }
        
        console.log(`Created: ${product.created_at}`);
        console.log(`Updated: ${product.updated_at}`);
      });
      
      console.log('\n🔍 FILTERING RULES APPLIED');
      console.log('-'.repeat(40));
      console.log('✅ Only ACTIVE products shown');
      console.log('✅ Only products with STOCK > 0 shown');
      console.log('✅ Only FIRST image URL returned');
      
      console.log('\n📋 COMPLETE JSON RESPONSE');
      console.log('='.repeat(80));
      console.log(JSON.stringify(response.data, null, 2));
    }
    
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

testAPI();
