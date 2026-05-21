// NOMOR WHATSAPP TOKO KAMU SUDAH AMAN ✨
const WHATSAPP_NUMBER = "6281291028985"; 

// DATA PRODUK (Gambar sudah dihapus)
const products = [
    {
        id: 1,
        title: "Vintage Ruffle Blouse Earthtone",
        condition: "9/10 Mulus parah, aksen brokat cantik",
        price: 85000,
        badge: "Must Have"
    },
    {
        id: 2,
        title: "Korean Sage Green Crinkle Shirt",
        condition: "9.5/10 Like new, bahan adem & jatuh",
        price: 79000,
        badge: "Trending"
    },
    {
        id: 3,
        title: "Casual Loose Blouse Choco",
        condition: "9/10 Bersih, model pinguin (belakang panjang)",
        price: 65000,
        badge: "Best Deal"
    },
    {
        id: 4,
        title: "Oversized Cute Bear Sweatshirt",
        condition: "9.5/10 Karet kencang, hangat & gemoy",
        price: 95000,
        badge: "Rare Item"
    },
    {
        id: 5,
        title: "Classic Flannel Plaid Shirt",
        condition: "8.5/10 Good condition, cocok jadi outer",
        price: 75000,
        badge: "Vintage Vibe"
    },
    {
        id: 6,
        title: "Crop Plaid Outer dengan Tali",
        condition: "9/10 Unik banget, ada aksen tali serut",
        price: 70000,
        badge: "New In"
    }
];

let cart = [];

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(number);
}

// RENDER PRODUK (Tanpa elemen gambar)
function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
            <div class="product-info">
                <div class="product-title">${product.title}</div>
                <div class="product-condition">${product.condition}</div>
                <div class="product-price">${formatRupiah(product.price)}</div>
                <button class="btn-add-to-cart" onclick="addToCart(${product.id})">Add to Bag</button>
            </div>
        </div>
    `).join('');
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    document.getElementById('overlay').classList.toggle('open');
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const alreadyInCart = cart.find(item => item.id === id);

    if (alreadyInCart) {
        alert("Baju ini cuma ada 1 stok, sis! Sudah aman di dalam keranjangmu kok.");
        return;
    }

    cart.push(product);
    updateCartUI();
    toggleCart(); 
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// UPDATE KERANJANG UI (Tanpa elemen gambar)
function updateCartUI() {
    document.getElementById('cartCount').innerText = cart.length;
    const cartItemsContainer = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color:#888; text-align:center; margin-top:2rem;">Keranjangmu masih kosong nih.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${formatRupiah(item.price)}</div>
                    <button class="btn-remove" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('cartTotal').innerText = formatRupiah(total);
}

function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Keranjang kamu masih kosong, pilih baju dulu yuk!");
        return;
    }
    let message = "Halo Sis, aku mau order baju preloved ini dong:\n\n";
    cart.forEach((item, index) => {
        message += `${index + 1}. *${item.title}* - ${formatRupiah(item.price)}\n`;
    });
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `\n*Total Harga:* ${formatRupiah(total)}\n\n`;
    message += "Apakah masih ready? ✨";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

const initialReviews = [
    { name: "Clarissa Putri", rating: 5, text: "Kaget banget pas buka paketnya, bajunya beneran wangi banget kaya habis dari laundry mahal! Kondisinya juga mulus parah ga keliatan kalau thrifting. Bakal langganan sih ini! 💕" },
    { name: "Nabila S.", rating: 5, text: "Kemeja sage-nya gemoy pol! Warnanya sesuai foto, bahannya adem. Gak nyesel rebutan pas drop kemaren hihi. Thank you seller!" }
];

function renderReviews() {
    const listContainer = document.getElementById('reviewsList');
    if (!listContainer) return;
    listContainer.innerHTML = initialReviews.map(rev => {
        const stars = "⭐".repeat(rev.rating);
        return `<div class="review-card"><div class="review-top"><span class="reviewer-name">${rev.name}</span><span class="reviewer-stars">${stars}</span></div><p class="review-text">"${rev.text}"</p></div>`;
    }).join('');
}

function addNewReview(event) {
    event.preventDefault();
    const nameInput = document.getElementById('reviewerName');
    const ratingInput = document.getElementById('reviewerRating');
    const textInput = document.getElementById('reviewerText');
    const newReview = { name: nameInput.value, rating: parseInt(ratingInput.value), text: textInput.value };
    initialReviews.unshift(newReview);
    renderReviews();
    document.getElementById('reviewForm').reset();
    alert("Terima kasih ulasannya ya, kak! Masukan kamu berharga banget 🌸");
}

// Inisialisasi awal saat halaman dimuat
renderReviews();
renderProducts();