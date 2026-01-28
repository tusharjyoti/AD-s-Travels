/* --- Car Data Configuration --- */
const carData = [
    { id: 1, name: "Innova Crysta", type: "7-seater", seats: 7, price: 4000, img: "crysta.jpg.JPG" },
    { id: 2, name: "Bolero BS-6", type: "7-seater", seats: 7, price: 2600, img: "bolera.jpg.JPG" },
    { id: 3, name: "Kia Carens", type: "7-seater", seats: 7, price: 2800, img: "kiacarens.jpg.JPG" },
    { id: 4, name: "Ertiga", type: "7-seater", seats: 7, price: 2800, img: "ertiga.jpg.JPG" },
    { id: 5, name: "XL6", type: "7-seater", seats: 6, price: 2800, img: "xl6.jpg.JPG" },
    { id: 6, name: "Jimny", type: "suv", seats: 4, price: 3000, img: "jimny.jpg.JPG" },
    { id: 7, name: "Scorpio Classic", type: "7-seater", seats: 7, price: 3800, img: "scorpio.jpg.JPG" },
    { id: 8, name: "Thar 4x4", type: "suv", seats: 4, price: 3500, img: "thar.jpg.JPG" },
    { id: 9, name: "Grand Vitara", type: "5-seater", seats: 5, price: 2600, img: "vitara.jpg.JPG" },
    { id: 10, name: "Swift", type: "5-seater", seats: 5, price: 1700, img: "swift.jpg.JPG" },
    { id: 11, name: "Hyundai Venue", type: "5-seater", seats: 5, price: 2200, img: "Hyundaivenue.jpg.JPG" },
    { id: 12, name: "Tata Punch", type: "5-seater", seats: 5, price: 2000, img: "punch.jpg.JPG" },
    { id: 13, name: "Dzire", type: "5-seater", seats: 5, price: 1800, img: "dzire.jpg.JPG" },
    { id: 14, name: "Aura", type: "5-seater", seats: 5, price: 1600, img: "aura.jpg.JPG" },
    { id: 15, name: "Verna", type: "5-seater", seats: 5, price: 2400, img: "verna.jpg.JPG" },
    { id: 16, name: "i20", type: "5-seater", seats: 5, price: 2000, img: "i20.jpg.JPG" },
    { id: 17, name: "Tata Nexon", type: "5-seater", seats: 5, price: 2200, img: "nexon.jpg.JPG" },
    { id: 18, name: "Baleno", type: "5-seater", seats: 5, price: 1800, img: "baleno.jpg.JPG" }
];

/* --- DOM Elements --- */
const carGrid = document.getElementById('car-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('booking-modal');
const closeModal = document.querySelector('.close-modal');
const navbar = document.getElementById('navbar');
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

// Booking Form Elements
const bookingForm = document.getElementById('booking-form');
const pickupDate = document.getElementById('pickup-date');
const pickupTime = document.getElementById('pickup-time');
const dropDate = document.getElementById('drop-date');
const dropTime = document.getElementById('drop-time');
const totalDaysEl = document.getElementById('total-days');
const grandTotalEl = document.getElementById('grand-total');
const modalCarName = document.getElementById('modal-car-name');
const modalCarImg = document.getElementById('modal-car-img');
const modalPrice = document.getElementById('modal-price');

let currentCarPrice = 0;
let currentCarName = "";

/* --- Init --- */
document.addEventListener('DOMContentLoaded', () => {
    renderCars('all');
    setupDatePickers();
    setupAnimations();
});

/* --- Navbar Scroll Logic (Auto-Hide) --- */
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // 1. Handle Background Color
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // 2. Handle Auto-Hide (Scroll Down vs Up)
    if (scrollTop > lastScrollTop && scrollTop > 200) {
        // Scrolling Down AND passed 200px
        navbar.classList.add('navbar-hidden');
    } else {
        // Scrolling Up
        navbar.classList.remove('navbar-hidden');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
});

/* --- Mobile Menu --- */
mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Toggle Icon
    const icon = mobileToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars-staggered');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.add('fa-bars-staggered');
        icon.classList.remove('fa-xmark');
    }
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.querySelector('i').classList.add('fa-bars-staggered');
        mobileToggle.querySelector('i').classList.remove('fa-xmark');
    });
});

/* --- Render Cars with Stagger Animation --- */
function renderCars(filter) {
    carGrid.innerHTML = '';
    
    const filteredCars = filter === 'all' 
        ? carData 
        : carData.filter(car => car.type === filter || (filter === '7-seater' && car.seats >= 6));

    filteredCars.forEach((car, index) => {
        const card = document.createElement('div');
        card.className = 'car-card stagger';
        card.style.transitionDelay = `${index * 50}ms`; 
        
        card.innerHTML = `
            <div class="car-image-wrapper">
                <img src="${car.img}" alt="${car.name}">
            </div>
            <div class="car-details">
                <div class="car-header">
                    <div class="car-title">${car.name}</div>
                    <div class="car-type">${car.seats} Seater</div>
                </div>
                <div class="car-specs">
                    <span class="spec-item"><i class="fa-solid fa-gas-pump"></i> AC</span>
                    <span class="spec-item"><i class="fa-solid fa-gears"></i> Manual</span>
                </div>
                <div class="car-footer">
                    <div class="price">₹${car.price} <span>/ day</span></div>
                    <button class="btn-book" onclick="openBooking(${car.id})">Book Now</button>
                </div>
            </div>
        `;
        carGrid.appendChild(card);
    });

    observeElements();
}

/* --- Filtering Logic --- */
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCars(btn.dataset.filter);
    });
});

/* --- Modal & Booking Logic --- */
window.openBooking = function(carId) { 
    const car = carData.find(c => c.id === carId);
    if (!car) return;

    modalCarName.textContent = car.name;
    currentCarName = car.name;
    modalPrice.textContent = car.price;
    modalCarImg.src = car.img;
    currentCarPrice = car.price;

    pickupDate.value = '';
    dropDate.value = '';
    totalDaysEl.textContent = "0 Days";
    grandTotalEl.textContent = "₹0";

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; 
}

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

/* --- Date Calculation --- */
function setupDatePickers() {
    const today = new Date().toISOString().split('T')[0];
    pickupDate.setAttribute('min', today);
    dropDate.setAttribute('min', today);

    [pickupDate, dropDate].forEach(input => {
        input.addEventListener('change', calculateTotal);
    });
}

function calculateTotal() {
    const start = new Date(pickupDate.value);
    const end = new Date(dropDate.value);

    if (pickupDate.value && dropDate.value && end >= start) {
        const timeDiff = end.getTime() - start.getTime();
        let days = Math.ceil(timeDiff / (1000 * 3600 * 24));
        if (days === 0) days = 1; 

        totalDaysEl.textContent = `${days} Day${days > 1 ? 's' : ''}`;
        grandTotalEl.textContent = `₹${(days * currentCarPrice).toLocaleString()}`;
        return days;
    } else {
        totalDaysEl.textContent = "--";
        grandTotalEl.textContent = "₹0";
        return 0;
    }
}

/* --- WhatsApp Integration Handler --- */
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const days = calculateTotal();
    const totalCost = grandTotalEl.textContent;
    
    const phoneNumber = "919876543210"; 
    const message = `*New Booking Request - AD's Travels*%0A%0A` +
                    `🚗 *Car:* ${currentCarName}%0A` +
                    `📅 *Pickup:* ${pickupDate.value} at ${pickupTime.value}%0A` +
                    `📅 *Dropoff:* ${dropDate.value} at ${dropTime.value}%0A` +
                    `⏳ *Duration:* ${totalDaysEl.textContent}%0A` +
                    `💰 *Est. Total:* ${totalCost}%0A%0A` +
                    `Please confirm availability.`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
    
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

/* --- Scroll Animations --- */
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -20px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

function observeElements() {
    const reveals = document.querySelectorAll('.reveal');
    const staggers = document.querySelectorAll('.stagger');
    
    reveals.forEach(el => observer.observe(el));
    staggers.forEach(el => observer.observe(el));
}

function setupAnimations() {
    observeElements();
}