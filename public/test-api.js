// Test script to verify frontend-backend communication
// Run this in browser console when frontend is loaded

async function testAPIConnection() {
  console.log('🧪 Testing API connection...');

  try {
    // Test basic API endpoint
    const response = await fetch('/api/song/list');
    const data = await response.json();

    console.log('✅ API connection successful!');
    console.log('📊 Response status:', response.status);
    console.log('📦 Data received:', data);

    return { success: true, data };
  } catch (error) {
    console.error('❌ API connection failed:', error);
    return { success: false, error: error.message };
  }
}

// Auto-run test
testAPIConnection();