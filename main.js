const cars = [
  {
    id: 1,
    name: "Modelo Premium",
    brand: "bmw",
    year: 2024,
    fuel: "Gasolina",
    price: 85000,
    image: "images/car-1.jpg",
    badge: "Nuevo",
    stock: 3
  },
  {
    id: 2,
    name: "SUV Élite",
    brand: "mercedes",
    year: 2023,
    fuel: "Híbrido",
    price: 92500,
    image: "images/car-2.jpg",
    badge: "Destacado",
    stock: 2
  },
  {
    id: 3,
    name: "Deportivo Clásico",
    brand: "audi",
    year: 2024,
    fuel: "Gasolina",
    price: 98000,
    image: "images/car-3.jpg",
    badge: "Único",
    stock: 1
  },
  {
    id: 4,
    name: "Eléctrico Futuro",
    brand: "tesla",
    year: 2025,
    fuel: "Eléctrico",
    price: 110000,
    image: "images/car-4.jpg",
    badge: "Eléctrico",
    stock: 4
  },
  {
    id: 5,
    name: "Supercarro",
    brand: "lamborghini",
    year: 2024,
    fuel: "Gasolina",
    price: 327000,
    image: "images/car-5.jpg",
    badge: "Exclusivo",
    stock: 1
  },
  {
    id: 6,
    name: "Lujo Absoluto",
    brand: "rolls",
    year: 2024,
    fuel: "Gasolina",
    price: 520000,
    image: "images/car-6.jpg",
    badge: "Élite",
    stock: 1
  }
];

let cart = JSON.parse(localStorage.getItem('luxauto-cart')) || [];
let favorites = JSON.parse(localStorage.getItem('luxauto-favs')) || [];
let currentTheme = localStorage.getItem('luxauto-theme') || 'dark';

function renderCars(carsToShow = cars) {
  const grid = document.getElementById('carsGrid');
  if (!grid) return;
  
  grid.innerHTML = '';
  carsToShow.forEach(car => {
    const isFav = favorites.includes(car.id);
    const stockClass = car.stock <= 2 ? 'low' : 'high';
    const stockText = car.stock <= 0 ? 'Agotado' : 
                     car.stock <= 2 ? 'Últimas unidades' : 'Disponible';

    const card = document.createElement('div');
    card.className = 'car-card';
    card.dataset.brand = car.brand;
    card.innerHTML = `
      <div class="car-img-container">
        <img src="${car.image}" alt="${car.name}" class="car-img" loading="lazy" data-id="${car.id}">
        <div class="stock-indicator ${stockClass}">
          <i class="fas ${car.stock <= 2 ? 'fa-exclamation-triangle' : 'fa-check-circle'}"></i>
          ${stockText}
        </div>
      </div>
      <div class="car-info">
        <span class="car-badge">${car.badge}</span>
        <h3 class="car-title">${car.name}</h3>
        <div class="car-specs">
          <span><i class="fas fa-calendar"></i> ${car.year}</span>
          <span><i class="fas fa-tint"></i> ${car.fuel}</span>
        </div>
        <div class="car-price">$${car.price.toLocaleString()}</div>
        <div class="car-actions">
          <button class="action-btn btn-cart" data-car-id="${car.id}" ${car.stock <= 0 ? 'disabled' : ''}>
            <i class="fas fa-shopping-cart"></i> ${car.stock <= 0 ? 'Agotado' : 'Comprar'}
          </button>
          <button class="action-btn btn-fav ${isFav ? 'active' : ''}" data-car-id="${car.id}">
            <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  document.querySelectorAll('.car-img').forEach(img => {
    img.addEventListener('click', () => {
      const lightboxImg = document.getElementById('lightboxImg');
      const lightbox = document.getElementById('lightbox');
      if (lightboxImg && lightbox) {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
      }
    });
  });
}

function handleCart(carId) {
  const car = cars.find(c => c.id === carId);
  if (!car || car.stock <= 0) return;

  cart.push(car);
  localStorage.setItem('luxauto-cart', JSON.stringify(cart));
  updateCartCount();
  
  const btn = document.querySelector(`.btn-cart[data-car-id="${carId}"]`);
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> Añadido';
    btn.style.background = 'var(--accent)';
    btn.style.color = 'var(--bg)';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Comprar';
      btn.style.background = 'transparent';
      btn.style.color = 'var(--accent)';
    }, 1800);
  }
}

function toggleFavorite(carId) {
  const index = favorites.indexOf(carId);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(carId);
  }
  localStorage.setItem('luxauto-favs', JSON.stringify(favorites));
  updateFavCount();
  renderCars();
}

function updateCartCount() {
  const countEl = document.querySelector('.cart-count');
  if (countEl) countEl.textContent = cart.length;
}

function updateFavCount() {
  const countEl = document.querySelector('.fav-count');
  if (countEl) countEl.textContent = favorites.length;
}

function applyFilters() {
  const term = document.getElementById('searchInput')?.value.toLowerCase() || '';
  const filter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';

  const results = cars.filter(car => {
    const matchesSearch = 
      car.name.toLowerCase().includes(term) ||
      car.brand.toLowerCase().includes(term) ||
      car.price.toString().includes(term);
    const matchesFilter = filter === 'all' || car.brand === filter;
    return matchesSearch && matchesFilter;
  });

  renderCars(results);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('luxauto-theme', theme);
  const icon = document.querySelector('.theme-toggle i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.visibility = 'hidden';
      }, 800);
    }
  }, 900);

  setTheme(currentTheme);
  renderCars();
  updateCartCount();
  updateFavCount();

  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.opacity = '1';
    heroContent.style.transition = 'opacity 1.2s ease';
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-cart')) {
      const carId = e.target.closest('.btn-cart').dataset.carId;
      handleCart(Number(carId));
    }
    if (e.target.closest('.btn-fav')) {
      const carId = e.target.closest('.btn-fav').dataset.carId;
      toggleFavorite(Number(carId));
    }
    if (e.target.closest('.filter-btn')) {
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.closest('.filter-btn').classList.add('active');
      applyFilters();
    }
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(currentTheme);
    });
  }

  const closeLightbox = document.getElementById('closeLightbox');
  const lightbox = document.getElementById('lightbox');
  if (closeLightbox && lightbox) {
    closeLightbox.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox) {
      lightbox.classList.remove('active');
    }
  });

  const forms = document.querySelectorAll('form[action*="formspree"]');
  forms.forEach(form => {
    form.addEventListener('submit', () => {
      alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
    });
  });
});