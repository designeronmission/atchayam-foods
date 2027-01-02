/* Common header: edit the menu here and every page updates */
document.currentScript.insertAdjacentHTML('beforebegin', `
    <header class="top">
        <div class="container bar"><a class="brand" href="index.html"><img src="img/logo.png" alt=""></a>
            <nav class="collapse d-lg-flex menu" id="menu"><a class="nav-link" href="index.html">Home</a><a
                    class="nav-link" href="tradition.html">Taste of Tradition</a><a class="nav-link"
                    href="shop.html">Shop</a><a class="nav-link" href="recipes.html">Recipes</a> <!-- <a class="nav-link" href="contact.html#policies">Delivery & returns</a> --><a
                    class="nav-link" href="#">Contact</a></nav>
            <div class="tools"><button class="cartbtn" onclick="location.href='cart.html'" aria-label="Open cart"><svg
                        width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        aria-hidden="true">
                        <path d="M3 4h2l2.5 11h10L20 7H6" />
                        <circle cx="9" cy="20" r="1.3" />
                        <circle cx="17" cy="20" r="1.3" />
                    </svg><span id="count">0</span></button><button class="navbar-toggler d-lg-none"
                    data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Menu">☰</button></div>
        </div>
    </header>
`);

/* mega menu add-on */
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="css/megamenu.css">');
document.addEventListener('DOMContentLoaded', () => document.body.appendChild(Object.assign(document.createElement('script'), { src: 'js/megamenu.js' })));
