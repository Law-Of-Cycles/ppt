// Simple test script to verify PPT renderer functionality
// Run this script in browser console at http://localhost:5173/ppt-demo

console.log('Testing PPT Renderer...');

// Test 1: Check if PPT renderer is loaded
const pptRenderer = document.querySelector('.ppt-renderer');
if (pptRenderer) {
  console.log('✓ PPT renderer loaded successfully');
} else {
  console.error('✗ PPT renderer not found');
}

// Test 2: Check if slides are rendered
const slides = document.querySelector('.slide');
if (slides) {
  console.log('✓ Slides are rendered');
} else {
  console.error('✗ Slides not found');
}

// Test 3: Check navigation controls
const prevBtn = document.querySelector('.ppt-prev');
const nextBtn = document.querySelector('.ppt-next');
if (prevBtn && nextBtn) {
  console.log('✓ Navigation controls present');
} else {
  console.error('✗ Navigation controls missing');
}

// Test 4: Check thumbnails
const thumbnails = document.querySelectorAll('.ppt-thumbnail');
if (thumbnails.length > 0) {
  console.log(`✓ ${thumbnails.length} thumbnails rendered`);
} else {
  console.error('✗ No thumbnails found');
}

// Test 5: Test navigation
if (nextBtn && !nextBtn.disabled) {
  nextBtn.click();
  setTimeout(() => {
    const indicator = document.querySelector('.ppt-slide-indicator');
    if (indicator && indicator.textContent.includes('2')) {
      console.log('✓ Navigation working correctly');
    } else {
      console.error('✗ Navigation not working');
    }
  }, 100);
}

// Test 6: Check responsive scaling
const slideContainer = document.querySelector('.slide');
if (slideContainer) {
  const transform = window.getComputedStyle(slideContainer).transform;
  if (transform && transform !== 'none') {
    console.log('✓ Responsive scaling applied');
  } else {
    console.error('✗ Responsive scaling not applied');
  }
}

console.log('Test complete!');
