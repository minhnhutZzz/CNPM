    // Products page JavaScript - Main entry point
let productManager;

// Load products khi trang được tải
document.addEventListener('DOMContentLoaded', function() {
    console.log('Products page DOM loaded, initializing...');
    
    // Khởi tạo Product Manager
    productManager = new ProductManager();
    productManager.init();
    
    // Expose productManager ra global để các modules khác có thể sử dụng
    window.productManager = productManager;
    
    // Xử lý tìm kiếm từ URL parameter
    handleSearchFromUrl();
    
    console.log('ProductManager initialized:', productManager);
    console.log('Global addToCart function:', typeof window.addToCart);
});

/**
 * Xử lý tìm kiếm từ URL parameter
 */
function handleSearchFromUrl() {
    // Lấy search term từ URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    
    if (searchTerm && searchTerm.trim()) {
        console.log('Search term from URL:', searchTerm);
        
        // Thực hiện tìm kiếm sau khi ProductManager đã khởi tạo
        setTimeout(() => {
            if (productManager && typeof productManager.searchProducts === 'function') {
                productManager.searchProducts(searchTerm.trim());
            } else {
                console.error('ProductManager not available or searchProducts method not found');
            }
        }, 1000); // Đợi 1 giây để đảm bảo ProductManager đã khởi tạo xong
    }
}

// Legacy functions - kept for backward compatibility
// These will be handled by ProductManager now

// Global functions for HTML onclick events
// These are set up by ProductManager.setupGlobalFunctions()

// Note: All functionality has been moved to modules:
// - productApi.js: API calls
// - productUI.js: UI rendering and pagination
// - productGallery.js: Image gallery functionality
// - productUtils.js: Utility functions
// - productManager.js: Main controller