/* Common footer and breadcrumb */
document.currentScript.insertAdjacentHTML('beforebegin', `
    <footer id="contact">
        <div class="container">
            <div class="row g-4">
                <div class="col-md-4"><img src="img/logo.png" alt="Atchayam Foods logo">
                    <p class="mt-3">Masala and millet value-added products. Quality, purity and trust for every
                        household.</p>
                </div>
                <div class="col-6 col-md-2 col-links">
                    <h3>Menu</h3><a href="index.html">Home</a><a href="tradition.html">Taste of Tradition</a><a
                        href="shop.html">Shop</a><a href="tradition.html#about">Vision & mission</a><a
                        href="contact.html#policies">Delivery & returns</a><a href="contact.html">Contact</a>
                </div>
                <div class="col-6 col-md-3 col-links">
                    <h3>Products</h3><a href="shop.html?cat=0">Instant Cooking Masalas</a><a href="shop.html?cat=1">Traditional Spice Powders</a><a href="shop.html?cat=2">Traditional Health Mixes</a><a href="shop.html?cat=3">Herbal Personal Care</a>
                    <h3 class="mt-3">Policies</h3><a href="contact.html#shipping">Shipping and delivery</a><a
                        href="contact.html#returns">Returns and refunds</a>
                </div>
                <div class="col-md-3">
                    <h3>Visit us</h3>
                    <p>116, 3rd Street, Sammattipuram,<br>Madurai 625016, Tamil Nadu</p>
                    <p>FSSAI 22423574000132</p>
                </div>
            </div>
            <iframe class="map" title="Atchayam Foods location" loading="lazy"
                src="https://maps.google.com/maps?q=116,+3rd+Street,+Sammattipuram,+Madurai+625016&output=embed"></iframe>
            <p class="copy-r">© <span id="year">2026</span> Atchayam Foods. All rights reserved.</p>
        </div>
    </footer>
`);

(function () {
    document.getElementById('year').textContent = new Date().getFullYear();
    var box = document.getElementById('breadcrumbs');
    if (!box) return;
    var names = { 'tradition': 'Taste of Tradition', 'shop': 'Shop', 'recipes': 'Recipes', 'contact': 'Contact', 'cart': 'Cart', 'product': 'Product' };
    var page = location.pathname.split('/').pop().replace('.html', '');
    var current = names[page] || document.title.split('|')[0].trim();
    box.innerHTML = '<a href="index.html">Home</a><span class="sep">/</span><span class="current">' + current + '</span>';
})();
