// Quick test for single product API
const axios = require('axios');

async function quickTest() {
  try {
    const response = await axios.get('http://localhost:8000/api/products/1');
    console.log('✅ API Response Status:', response.status);
    console.log('📦 Product Data:');
    console.log('- ID:', response.data.id);
    console.log('- Name:', response.data.name);
    console.log('- Price:', response.data.price);
    console.log('- Description:', response.data.description);
    console.log('- Pics:', response.data.pics);
    console.log('- Types:', response.data.types);
    console.log('- Colors:', response.data.colors);
    console.log('- Stock:', response.data.stock);
    console.log('- Discount:', response.data.discount);
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
  }
}

quickTest();
