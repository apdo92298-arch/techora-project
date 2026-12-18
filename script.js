const products = [
 {name:'Pulse Ultra Smartwatch',category:'Wearables',price:89,old:119,rating:'4.9',tag:'BEST SELLER',image:'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=600&q=80'},
 {name:'Sonic Mini ANC Headphones',category:'Audio',price:129,old:159,rating:'4.8',tag:'NEW',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'},
 {name:'Buds Pro Earbuds',category:'Audio',price:59,old:79,rating:'4.7',tag:'HOT',image:'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=80'},
 {name:'Beam Portable Speaker',category:'Audio',price:79,old:99,rating:'4.8',tag:'SALE',image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80'},
 {name:'Pulse Active Band',category:'Wearables',price:49,old:69,rating:'4.6',tag:'NEW',image:'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=600&q=80'},
 {name:'Nova USB-C Hub',category:'Accessories',price:39,old:49,rating:'4.8',tag:'POPULAR',image:'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80'},
 {name:'Vision Mirrorless Camera',category:'Accessories',price:549,old:629,rating:'4.9',tag:'PRO PICK',image:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80'},
 {name:'Mechanical RGB Keyboard',category:'Accessories',price:89,old:109,rating:'4.7',tag:'SALE',image:'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80'}
];
let cart=0;
const grid=document.getElementById('productGrid');
function renderProducts(filter='All'){
 const shown=filter==='All'?products:products.filter(p=>p.category===filter);
 grid.innerHTML=shown.map((p,i)=>`<article class="product-card"><span class="tag">${p.tag}</span><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div><h3>${p.name}</h3><div class="product-meta"><span class="price">$${p.price} <del style="color:#aaa;font-weight:400;margin-left:4px">$${p.old}</del></span><span class="rating">★ ${p.rating}</span></div><div class="product-actions"><button class="add" data-add="${products.indexOf(p)}">Add to cart</button><button class="view" data-view="${products.indexOf(p)}">View</button></div></article>`).join('');
}
renderProducts();
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');btn.classList.add('active');renderProducts(btn.dataset.filter)}));
const toast=document.getElementById('toast');let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
grid.addEventListener('click',e=>{const add=e.target.closest('[data-add]');const view=e.target.closest('[data-view]');if(add){cart++;document.getElementById('cartCount').textContent=cart;showToast(`${products[add.dataset.add].name} added to your cart`)}if(view){const p=products[view.dataset.view];showToast(`${p.name} · $${p.price}`)}});
document.getElementById('cartBtn').addEventListener('click',()=>showToast(cart?`You have ${cart} item(s) in your cart`:'Your cart is empty'));
document.getElementById('searchBtn').addEventListener('click',()=>{const q=prompt('What are you looking for?');if(q){const match=products.find(p=>p.name.toLowerCase().includes(q.toLowerCase()));showToast(match?`Found: ${match.name}`:'No matching product found')}});
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.getElementById('newsletterForm').addEventListener('submit',e=>{e.preventDefault();showToast('Thanks for subscribing!');e.target.reset()});
/* ===== VIDEO SCROLL ANIMATIONS ===== */

const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      videoObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

function addVideoAnimations() {
  const targets = [
    [".feature-banners", "video-left"],
    [".categories", "video-reveal"],
    [".products-section", "video-reveal"],
    [".wide-promo", "video-right"],
    [".benefits", "video-reveal"],
    [".how", "video-left"],
    [".newsletter", "video-reveal"],
    [".footer-grid", "video-reveal"]
  ];

  targets.forEach(([selector, animation]) => {
    document.querySelectorAll(selector).forEach(el => {
      if (!el.classList.contains(animation)) {
        el.classList.add(animation);
        videoObserver.observe(el);
      }
    });
  });

  const cards = document.querySelectorAll(
    ".category, .banner, .benefit, .steps > div, .product-card"
  );

  cards.forEach((el, index) => {
    if (!el.classList.contains("video-reveal")) {
      el.classList.add("video-reveal", "video-stagger");
      el.style.setProperty(
        "--stagger",
        `${(index % 5) * 100}ms`
      );
      videoObserver.observe(el);
    }
  });
}

addVideoAnimations();

/* Animate new products after filtering */
const productGridObserver = new MutationObserver(() => {
  addVideoAnimations();
});

const productGridElement = document.getElementById("productGrid");

if (productGridElement) {
  productGridObserver.observe(productGridElement, {
    childList: true
  });
}
/* ===== PREMIUM INTERACTION EFFECTS ===== */

// Scroll progress
const progressBar = document.createElement("div");
progressBar.id = "scrollProgress";
document.body.appendChild(progressBar);

function updateEffects() {
    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    progressBar.style.width =
        (scrollable > 0 ? window.scrollY / scrollable * 100 : 0) + "%";

    document.querySelector(".header")?.classList.toggle(
        "scrolled",
        window.scrollY > 30
    );
}

window.addEventListener("scroll", updateEffects, {
    passive: true
});

updateEffects();


// Reveal elements when scrolling
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

function setupReveal() {
    const selectors = [
        ".feature-banners",
        ".categories",
        ".products-section",
        ".wide-promo",
        ".benefits",
        ".how",
        ".newsletter",
        ".footer-grid"
    ];

    document.querySelectorAll(selectors.join(",")).forEach(el => {
        if (!el.classList.contains("reveal-up")) {
            el.classList.add("reveal-up");
            revealObserver.observe(el);
        }
    });

    document.querySelectorAll(
        ".banner, .category, .benefit, .steps > div, .product-card"
    ).forEach((el, i) => {
        if (!el.classList.contains("reveal-up")) {
            el.classList.add("reveal-up", "stagger-child");
            el.style.setProperty(
                "--delay",
                `${(i % 5) * 100}ms`
            );
            revealObserver.observe(el);
        }
    });
}

setupReveal();


// Re-animate products after filtering
const gridElement = document.getElementById("productGrid");

if (gridElement) {
    new MutationObserver(() => setupReveal()).observe(
        gridElement,
        { childList: true }
    );
}


// 3D tilt on product cards
function setupTilt() {
    if (window.matchMedia("(hover: none)").matches) return;

    document.querySelectorAll(".product-card").forEach(card => {
        if (card.dataset.tiltReady) return;

        card.dataset.tiltReady = "true";

        card.addEventListener("mousemove", e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            const rotateY = (x - .5) * 9;
            const rotateX = (.5 - y) * 9;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}

setupTilt();

if (gridElement) {
    new MutationObserver(() => setupTilt()).observe(
        gridElement,
        { childList: true }
    );
}


// Hero mouse parallax
const heroArt = document.querySelector(".hero-art");

if (heroArt && window.matchMedia("(hover: hover)").matches) {
    heroArt.addEventListener("mousemove", e => {
        const rect = heroArt.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - .5;
        const y = (e.clientY - rect.top) / rect.height - .5;

        heroArt.style.transform =
            `translate(${x * 8}px, ${y * 8}px)`;
    });

    heroArt.addEventListener("mouseleave", () => {
        heroArt.style.transform = "";
    });
}