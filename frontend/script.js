const API_URL = 'http://localhost:3000/api/products';

// Global variables
let allProducts = [];
let currentEditId = null;

// Load products when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupEventListeners();
});

// Setup all event listeners
function setupEventListeners() {
    document.getElementById('productForm').addEventListener('submit', handleFormSubmit);
    
    const searchBox = document.querySelector('.search-box');
    if (searchBox) {
        searchBox.addEventListener('input', handleSearch);
    }
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const submitButton = document.querySelector('#productForm button[type="submit"]');
    const originalText = submitButton.textContent;
    
    try {
        submitButton.innerHTML = '<div class="loading"></div>';
        submitButton.disabled = true;
        
        const product = {
            name: document.getElementById('name').value,
            category: document.getElementById('category').value,
            price: parseFloat(document.getElementById('price').value),
            quantity: parseInt(document.getElementById('quantity').value),
            size: document.getElementById('size').value
        };

        let response;
        if (currentEditId) {
            response = await fetch(`${API_URL}/${currentEditId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product)
            });
            
            if (response.ok) {
                showNotification('Product updated successfully', 'success');
                resetForm();
                currentEditId = null;
            }
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product)
            });

            if (response.ok) {
                showNotification('Product added successfully', 'success');
                resetForm();
            }
        }

        await loadProducts();
        
    } catch (error) {
        console.error('Error:', error);
        showNotification('Error saving product', 'error');
    } finally {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Load all products
async function loadProducts() {
    try {
        showLoadingState();
        const response = await fetch(API_URL);
        allProducts = await response.json();
        displayProducts(allProducts);
        updateStats();
    } catch (error) {
        console.error('Error loading products:', error);
        showErrorState();
    }
}

// Display products in table
function displayProducts(products) {
    const productsList = document.getElementById('productsList');
    
    if (products.length === 0) {
        productsList.innerHTML = `
            <div class="empty-state">
                <h3>No products found</h3>
                <p>Add your first product to get started</p>
            </div>
        `;
        return;
    }

    productsList.innerHTML = `
        <table class="products-table">
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Size</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${products.map(product => `
                    <tr>
                        <td>
                            <div class="product-name">${product.name}</div>
                            <small style="color: #7f8c8d; font-size: 0.8rem;">ID: ${product.id}</small>
                        </td>
                        <td><span class="product-category">${product.category}</span></td>
                        <td class="product-price">$${product.price}</td>
                        <td>
                            <span class="product-quantity ${getQuantityClass(product.quantity)}">
                                ${product.quantity}
                            </span>
                        </td>
                        <td>${product.size}</td>
                        <td>
                            <div class="product-actions">
                                <button class="edit-btn" onclick="editProduct(${product.id})">Edit</button>
                                <button class="delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Get CSS class for quantity based on stock level
function getQuantityClass(quantity) {
    if (quantity < 5) return 'critical';
    if (quantity < 15) return 'low';
    return '';
}

// Edit product
function editProduct(id) {
    const product = allProducts.find(p => p.id === id);
    if (product) {
        document.getElementById('name').value = product.name;
        document.getElementById('category').value = product.category;
        document.getElementById('price').value = product.price;
        document.getElementById('quantity').value = product.quantity;
        document.getElementById('size').value = product.size;
        
        currentEditId = id;
        const submitButton = document.querySelector('#productForm button[type="submit"]');
        submitButton.textContent = 'Update Product';
        
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// Delete product
async function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                showNotification('Product deleted successfully', 'success');
                await loadProducts();
            }
        } catch (error) {
            console.error('Error:', error);
            showNotification('Error deleting product', 'error');
        }
    }
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.size.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredProducts);
}

// Update statistics
function updateStats() {
    const totalProducts = allProducts.length;
    const totalValue = allProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    const lowStock = allProducts.filter(product => product.quantity < 10).length;
    
    document.querySelector('.stat-card:nth-child(1) h3').textContent = totalProducts;
    document.querySelector('.stat-card:nth-child(2) h3').textContent = `$${totalValue.toFixed(2)}`;
    document.querySelector('.stat-card:nth-child(3) h3').textContent = lowStock;
}

// Reset form
function resetForm() {
    document.getElementById('productForm').reset();
    currentEditId = null;
    const submitButton = document.querySelector('#productForm button[type="submit"]');
    submitButton.textContent = 'Add Product';
}

// Show notification
function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 6px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        border: 1px solid ${type === 'success' ? '#219653' : '#c0392b'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Show loading state
function showLoadingState() {
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div class="loading" style="width: 30px; height: 30px; margin: 0 auto;"></div>
            <p style="margin-top: 15px; color: #7f8c8d;">Loading products...</p>
        </div>
    `;
}

// Show error state
function showErrorState() {
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = `
        <div class="empty-state">
            <h3>Unable to load products</h3>
            <p>Please check if the server is running</p>
            <button onclick="loadProducts()" style="
                padding: 8px 16px;
                background: #2c3e50;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                margin-top: 10px;
            ">Try Again</button>
        </div>
    `;
}