// Mock data and data management
let products = JSON.parse(localStorage.getItem("products")) || initializeMockData();

// Initialize with mock data
function initializeMockData() {
    const mockProducts = [
        {
            trackingId: "FT001234",
            farmerName: "Rahul Sharma",
            farmLocation: "Himachal Pradesh, India",
            productName: "Organic Tomatoes",
            quantity: 150,
            price: 45,
            customerName: "Rajesh Gupta",
            updates: [
                { location: "Himachal Pradesh, India", status: "Harvested", date: "2026-02-10 08:30 AM", customerName: "" },
                { location: "Processing Center, Delhi", status: "Packed", date: "2026-02-11 10:15 AM", customerName: "" },
                { location: "Delhi - Mumbai Route", status: "In Transit", date: "2026-02-12 06:00 AM", customerName: "" },
                { location: "Mumbai Distribution Center", status: "Delivered", date: "2026-02-13 04:30 PM", customerName: "Rajesh Gupta" }
            ]
        },
        {
            trackingId: "FT002456",
            farmerName: "Priya Desai",
            farmLocation: "Karnataka, India",
            productName: "Fresh Mangoes",
            quantity: 200,
            price: 120,
            customerName: "Anjali Nair",
            updates: [
                { location: "Karnataka, India", status: "Harvested", date: "2026-02-08 07:00 AM", customerName: "" },
                { location: "Bangalore Processing Center", status: "Packed", date: "2026-02-09 09:30 AM", customerName: "" },
                { location: "Bangalore - Pune Route", status: "In Transit", date: "2026-02-13 05:00 AM", customerName: "" }
            ]
        },
        {
            trackingId: "FT003789",
            farmerName: "Anil Kumar",
            farmLocation: "Punjab, India",
            productName: "Organic Wheat",
            quantity: 500,
            price: 35,
            customerName: "Whole Foods Mart",
            updates: [
                { location: "Punjab, India", status: "Harvested", date: "2026-02-05 06:30 AM", customerName: "" },
                { location: "Grain Mill, Ludhiana", status: "Packed", date: "2026-02-06 11:00 AM", customerName: "" },
                { location: "Delhi Distribution Hub", status: "In Transit", date: "2026-02-07 08:00 AM", customerName: "" },
                { location: "Delhi Central Market", status: "Delivered", date: "2026-02-09 03:00 PM", customerName: "Whole Foods Mart" }
            ]
        },
        {
            trackingId: "FT004567",
            farmerName: "Meera Singh",
            farmLocation: "Uttar Pradesh, India",
            productName: "Organic Spinach",
            quantity: 80,
            price: 55,
            customerName: "Premium Greens Store",
            updates: [
                { location: "Uttar Pradesh, India", status: "Harvested", date: "2026-02-11 09:00 AM", customerName: "" },
                { location: "Cold Storage, Lucknow", status: "Packed", date: "2026-02-11 02:00 PM", customerName: "" }
            ]
        },
        {
            trackingId: "FT005890",
            farmerName: "Vikas Patel",
            farmLocation: "Gujarat, India",
            productName: "Bell Peppers Mix",
            quantity: 120,
            price: 80,
            customerName: "Fresh Mart Hyderabad",
            updates: [
                { location: "Gujarat, India", status: "Harvested", date: "2026-02-12 07:30 AM", customerName: "" },
                { location: "Ahmedabad Hub", status: "Packed", date: "2026-02-12 03:00 PM", customerName: "" },
                { location: "Ahmedabad - Hyderabad Route", status: "In Transit", date: "2026-02-13 09:00 AM", customerName: "" },
                { location: "Hyderabad Fresh Market", status: "Delivered", date: "2026-02-14 05:30 PM", customerName: "Fresh Mart Hyderabad" }
            ]
        }
    ];
    localStorage.setItem("products", JSON.stringify(mockProducts));
    return mockProducts;
}

// Save data to localStorage
function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
}

// Show/Hide sections
function showSection(sectionId) {
    const sections = document.querySelectorAll(".section");
    sections.forEach(section => section.classList.remove("active"));
    document.getElementById(sectionId).classList.add("active");
    
    // Load relevant data when section opens
    if (sectionId === "dashboard") {
        updateDashboard();
    } else if (sectionId === "products") {
        displayAllProducts();
    } else if (sectionId === "manage") {
        displayManagedProducts();
    }
    window.scrollTo(0, 0);
}

// Add new product
function addProduct(event) {
    event.preventDefault();
    
    const farmerName = document.getElementById("farmerName").value.trim();
    const farmLocation = document.getElementById("farmLocation").value.trim();
    const productName = document.getElementById("productName").value.trim();
    const quantity = parseFloat(document.getElementById("productQuantity").value);
    const price = parseFloat(document.getElementById("productPrice").value);

    if (!farmerName || !farmLocation || !productName || !quantity || !price) {
        showMessage("Please fill all fields", "error", "generatedId");
        return;
    }

    const trackingId = "FT" + String(Math.floor(Math.random() * 1000000)).padStart(6, '0');

    const newProduct = {
        trackingId,
        farmerName,
        farmLocation,
        productName,
        quantity,
        price,
        customerName: "",
        updates: [
            {
                location: farmLocation,
                status: "Harvested",
                date: new Date().toLocaleString(),
                customerName: ""
            }
        ]
    };

    products.push(newProduct);
    saveData();

    showMessage(`✅ Product Registered! Tracking ID: <strong>${trackingId}</strong>`, "success", "generatedId");

    // Reset form
    document.querySelector(".form").reset();
    displayManagedProducts();
}

// Add status update
function addUpdate(event) {
    event.preventDefault();
    
    const trackingId = document.getElementById("trackingIdUpdate").value.trim();
    const location = document.getElementById("updateLocation").value.trim();
    const status = document.getElementById("updateStatus").value;
    const customerName = document.getElementById("customerName").value.trim();

    const product = products.find(p => p.trackingId === trackingId);

    if (!product) {
        alert("❌ Tracking ID not found!");
        return;
    }

    product.updates.push({
        location,
        status,
        date: new Date().toLocaleString(),
        customerName
    });

    if (status === "Delivered" && customerName) {
        product.customerName = customerName;
    }

    saveData();
    alert("✅ Update Added Successfully!");

    // Reset form
    document.querySelectorAll("#trackingIdUpdate, #updateLocation, #updateStatus, #customerName").forEach(el => el.value = "");
    displayManagedProducts();
}

// Get product icon by type
function getProductIcon(productName) {
    const name = productName.toLowerCase();
    if (name.includes("tomato")) return "🍅";
    if (name.includes("mango")) return "🥭";
    if (name.includes("wheat")) return "🌾";
    if (name.includes("spinach") || name.includes("greens")) return "🥬";
    if (name.includes("pepper")) return "🫑";
    if (name.includes("apple")) return "🍎";
    if (name.includes("carrot")) return "🥕";
    if (name.includes("potato")) return "🥔";
    return "🌱";
}

// Track product
function trackProduct() {
    const trackingId = document.getElementById("trackingIdSearch").value.trim();
    const product = products.find(p => p.trackingId === trackingId);
    const resultDiv = document.getElementById("trackingResult");

    if (!product) {
        resultDiv.innerHTML = `
            <p style="color: #d32f2f; font-weight: 600;">
                ❌ Product not found! Please check the Tracking ID and try again.
            </p>
        `;
        return;
    }

    const latestUpdate = product.updates[product.updates.length - 1];
    
    let html = `
        <div style="margin-bottom: 20px;">
            <h3 style="color: var(--primary-color); margin-bottom: 15px;">
                ${getProductIcon(product.productName)} ${product.productName}
            </h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                <div>
                    <p><strong>Farmer:</strong> ${product.farmerName}</p>
                    <p><strong>Farm Location:</strong> ${product.farmLocation}</p>
                    <p><strong>Quantity:</strong> ${product.quantity} kg</p>
                </div>
                <div>
                    <p><strong>Price:</strong> ₹${product.price}/kg</p>
                    <p><strong>Current Status:</strong> 
                        <span class="status-badge status-${latestUpdate.status.toLowerCase().replace(' ', '-')}">${latestUpdate.status}</span>
                    </p>
                    <p><strong>Last Updated:</strong> ${latestUpdate.date}</p>
                </div>
            </div>
        </div>

        <div style="background: #fafafa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <h4 style="margin-top: 0; color: var(--primary-color);">📍 Current Location</h4>
            <p style="margin: 0; font-weight: 600;">${latestUpdate.location}</p>
            ${latestUpdate.customerName ? `<p style="margin: 5px 0 0 0; color: #666;"><strong>Recipient:</strong> ${latestUpdate.customerName}</p>` : ""}
        </div>

        <h4 style="color: var(--primary-color); margin-bottom: 15px;">📦 Journey Timeline</h4>
        <div class="timeline">
    `;

    product.updates.forEach((update, index) => {
        const isCompleted = index < product.updates.length - 1;
        const markerClass = isCompleted ? "completed" : "current";
        
        html += `
            <div class="timeline-item">
                <div class="timeline-marker ${markerClass}">✓</div>
                <div class="timeline-content">
                    <div class="timeline-status">${update.status}</div>
                    <div class="timeline-location">📌 ${update.location}</div>
                    <div class="timeline-date">⏰ ${update.date}</div>
                    ${update.customerName ? `<div style="color: #2e7d32; font-weight: 600; margin-top: 5px;">👤 ${update.customerName}</div>` : ""}
                </div>
            </div>
        `;
    });

    html += `</div>`;
    resultDiv.innerHTML = html;
}

// Display all products
function displayAllProducts() {
    const searchTerm = document.getElementById("searchProduct").value.toLowerCase();
    const statusFilter = document.getElementById("statusFilter").value;
    let filteredProducts = [...products];

    // Filter by search term
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.productName.toLowerCase().includes(searchTerm) ||
            p.farmerName.toLowerCase().includes(searchTerm)
        );
    }

    // Filter by status
    if (statusFilter) {
        filteredProducts = filteredProducts.filter(p => {
            const latestUpdate = p.updates[p.updates.length - 1];
            return latestUpdate.status === statusFilter;
        });
    }

    const container = document.getElementById("allProductsList");

    if (filteredProducts.length === 0) {
        container.innerHTML = "<p style=\"text-align: center; color: #666; grid-column: 1/-1;\">No products found matching your criteria.</p>";
        return;
    }

    container.innerHTML = filteredProducts.map(product => {
        const latestUpdate = product.updates[product.updates.length - 1];
        const statusClass = `status-${latestUpdate.status.toLowerCase().replace(' ', '-')}`;
        
        return `
            <div class="product-card" onclick="document.getElementById('trackingIdSearch').value='${product.trackingId}'; showSection('track'); trackProduct();">
                <div class="product-header">
                    <div class="product-icon">${getProductIcon(product.productName)}</div>
                    <div class="product-name">${product.productName}</div>
                    <div class="product-farmer">by ${product.farmerName}</div>
                </div>
                <div class="product-body">
                    <div class="info-row">
                        <span class="info-label">Farmer</span>
                        <span class="info-value">${product.farmerName}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Farm Location</span>
                        <span class="info-value">${product.farmLocation}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Quantity</span>
                        <span class="info-value">${product.quantity} kg</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Price</span>
                        <span class="info-value">₹${product.price}/kg</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Current Status</span>
                        <span class="info-value">${latestUpdate.status}</span>
                    </div>
                    <span class="status-badge ${statusClass}">📍 ${latestUpdate.location}</span>
                </div>
            </div>
        `;
    }).join("");
}

// Display managed products
function displayManagedProducts() {
    const container = document.getElementById("managedProducts");

    if (products.length === 0) {
        container.innerHTML = "<p style=\"color: #666;\">No products registered yet.</p>";
        return;
    }

    container.innerHTML = products.map(product => {
        const latestUpdate = product.updates[product.updates.length - 1];
        
        return `
            <div class="list-item">
                <div class="list-item-info">
                    <h4>${getProductIcon(product.productName)} ${product.productName}</h4>
                    <p><strong>Farmer:</strong> ${product.farmerName}</p>
                    <p><strong>Location:</strong> ${product.farmLocation}</p>
                    <p><strong>Quantity:</strong> ${product.quantity} kg | <strong>Price:</strong> ₹${product.price}/kg</p>
                    <p><strong>Current:</strong> ${latestUpdate.status} - ${latestUpdate.location}</p>
                    <p><strong>Last Update:</strong> ${latestUpdate.date}</p>
                </div>
                <div style="text-align: right;">
                    <div class="list-item-tracking">${product.trackingId}</div>
                    <button class="btn btn-secondary" onclick="copyToClipboard('${product.trackingId}')">Copy ID</button>
                </div>
            </div>
        `;
    }).join("");
}

// Display featured products on dashboard
function displayFeaturedProducts() {
    const featured = products.slice(0, 3);
    const container = document.getElementById("featuredProducts");

    container.innerHTML = featured.map(product => {
        const latestUpdate = product.updates[product.updates.length - 1];
        const statusClass = `status-${latestUpdate.status.toLowerCase().replace(' ', '-')}`;
        
        return `
            <div class="product-card" onclick="document.getElementById('trackingIdSearch').value='${product.trackingId}'; showSection('track'); trackProduct();">
                <div class="product-header">
                    <div class="product-icon">${getProductIcon(product.productName)}</div>
                    <div class="product-name">${product.productName}</div>
                    <div class="product-farmer">by ${product.farmerName}</div>
                </div>
                <div class="product-body">
                    <div class="info-row">
                        <span class="info-label">Quantity</span>
                        <span class="info-value">${product.quantity} kg</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Price</span>
                        <span class="info-value">₹${product.price}/kg</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Status</span>
                        <span class="info-value">${latestUpdate.status}</span>
                    </div>
                    <span class="status-badge ${statusClass}">📍 ${latestUpdate.location}</span>
                </div>
            </div>
        `;
    }).join("");
}

// Update dashboard statistics
function updateDashboard() {
    const totalProducts = products.length;
    const deliveredCount = products.filter(p => 
        p.updates[p.updates.length - 1].status === "Delivered"
    ).length;
    const inTransitCount = products.filter(p =>
        p.updates[p.updates.length - 1].status === "In Transit"
    ).length;
    const farmersCount = new Set(products.map(p => p.farmerName)).size;

    document.getElementById("totalProducts").textContent = totalProducts;
    document.getElementById("deliveredCount").textContent = deliveredCount;
    document.getElementById("inTransitCount").textContent = inTransitCount;
    document.getElementById("farmersCount").textContent = farmersCount;

    displayFeaturedProducts();
}

// Show message
function showMessage(message, type, elementId) {
    const messageClass = type === "success" ? "success-message" : "error-message";
    document.getElementById(elementId).innerHTML = `<p class="${messageClass}">${message}</p>`;
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text);
    alert("✅ Tracking ID copied to clipboard!");
}

// Initialize dashboard on page load
window.addEventListener("DOMContentLoaded", function() {
    updateDashboard();
    displayManagedProducts();
});