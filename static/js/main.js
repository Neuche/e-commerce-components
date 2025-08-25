// Import Alpine.js
import Alpine from 'alpinejs'

// Initialize Alpine.js when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Alpine.js
  window.Alpine = Alpine
  Alpine.start()
  
  console.log('E-commerce component library initialized')
})

// Export Alpine for global access if needed
window.Alpine = Alpine
export default Alpine
