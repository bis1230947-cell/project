// حفظ المنتجات في التخزين المحلي للعربة

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const found = cart.find(item => item.name === name);
    if(found) {
        found.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('تمت إضافة المنتج للعربة!');
}

// عرض محتويات العربة
function renderCart() {
    const cartList = document.getElementById('cart-list');
    const cartTotal = document.getElementById('cart-total');
    if(!cartList || !cartTotal) return;
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach((item, idx) => {
        total += item.price * item.qty;
        const li = document.createElement('li');
        li.textContent = `${item.name} - ${item.price} جنيه × ${item.qty}`;
        // زر حذف منتج من العربة
        const btn = document.createElement('button');
        btn.textContent = 'حذف';
        btn.onclick = () => removeItem(idx);
        li.appendChild(btn);
        cartList.appendChild(li);
    });
    cartTotal.textContent = `الإجمالي: ${total} جنيه`;
}

// حذف منتج
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// تفريغ العربة بالكامل
function clearCart() {
    localStorage.removeItem('cart');
    renderCart();
}

// تشغيل عرض العربة بشكل تلقائي عند فتح الصفحة cart.html
if (typeof window !== 'undefined' && window.location.pathname.endsWith('cart.html')) {
    window.addEventListener('DOMContentLoaded', renderCart);
}