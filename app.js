const vendorIcons = {
    "Google Cloud": "☁️",
    "AWS": "🟧",
    "Azure": "🟦",
    "DigitalOcean": "🌊"
};

const marketData = [
    {
        seller: "CryptoPro",
        rate: "98%",
        orders: "1200",
        service: "Google Cloud 1yr",
        vendor: "Google Cloud",
        status: "Verified",
        available: 10,
        price: "120 USDT"
    },
    {
        seller: "CamathBank",
        rate: "78%",
        orders: "300",
        service: "AWS 100$ Credit",
        vendor: "AWS",
        status: "New Account",
        available: 10,
        price: "120 USDT"
    },
    {
        seller: "Minhamda",
        rate: "78%",
        orders: "300",
        service: "AWS 100$ Credit",
        vendor: "AWS",
        status: "New Account",
        available: 10,
        price: "120 USDT"
    },
    {
        seller: "CantoDaon",
        rate: "98%",
        orders: "300",
        service: "Azure Account Type",
        vendor: "Azure",
        status: "Verified",
        available: 10,
        price: "120 USDT"
    },
    {
        seller: "Avarim33",
        rate: "88%",
        orders: "300",
        service: "DigitalOcean $100",
        vendor: "DigitalOcean",
        status: "New Account",
        available: 10,
        price: "120 USDT"
    }
];

function renderTable(data) {
    const tbody = document.getElementById('market-data');
    tbody.innerHTML = '';

    data.forEach((item, index) => {
        const row = document.createElement('tr');
        row.style.animationDelay = `${index * 0.05}s`;
        
        row.innerHTML = `
            <td>
                <div class="seller-cell">
                    <div class="avatar" style="background: hsl(${index * 45}, 70%, 60%)"></div>
                    <div class="seller-info">
                        <div class="name">${item.seller} ${index % 3 === 0 ? '<span style="color: #3b82f6">✔️</span>' : ''}</div>
                        <div class="stats"><span class="rate">${item.rate}</span> / ${item.orders} orders</div>
                    </div>
                </div>
            </td>
            <td>
                <div class="service-badge">
                    <span class="vendor-icon vendor-${item.vendor.toLowerCase().replace(' ', '')}">${vendorIcons[item.vendor] || '✔️'}</span>
                    <span>${item.service}</span>
                </div>
            </td>
            <td>
                <span class="status-badge ${item.status === 'Verified' ? 'verified' : ''}">${item.status}</span>
            </td>
            <td>
                <div class="price-container">
                    <div style="font-size: 0.75rem; color: var(--text-secondary)">${item.available} Available</div>
                    <div class="price-text">${item.price}</div>
                </div>
            </td>
            <td>
                <button class="btn btn-buy">Buy Now</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Initial render
renderTable(marketData);

// Toggle handling
const buyToggle = document.getElementById('buy-toggle');
const sellToggle = document.getElementById('sell-toggle');

buyToggle.addEventListener('click', () => {
    buyToggle.classList.add('active');
    sellToggle.classList.remove('active');
    // Here logic for refreshing "Buy" data
});

sellToggle.addEventListener('click', () => {
    sellToggle.classList.add('active');
    buyToggle.classList.remove('active');
    // Here logic for refreshing "Sell" data
});
