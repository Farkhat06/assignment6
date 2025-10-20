// 1.1 Selecting and Manipulating HTML Elements
function updateDateTime() {
  const datetimeElement = document.getElementById("current-datetime");
  if (datetimeElement) {
    const now = new Date();
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    };
    const formattedDate = now.toLocaleString("en-US", options);
    datetimeElement.textContent = formattedDate;
  }
}

updateDateTime();
setInterval(updateDateTime, 1000);

// 1.2 Dynamic Style Changes
const colorChangeBtn = document.getElementById("color-change-btn");
const colors = [
  "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
  "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)",
  "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
  "linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)",
  "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
];

let currentColorIndex = 0;

if (colorChangeBtn) {
  colorChangeBtn.addEventListener("click", function () {
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    document.body.style.background = colors[currentColorIndex];

    if (currentColorIndex === 1) {
      document.body.style.color = "#ecf0f1";
    } else {
      document.body.style.color = "#2c3e50";
    }

    playSound("click");
    console.log("Background changed to theme:", currentColorIndex);
  });
}

// ============================================
// 1.3 Manipulating Attributes
// ⭐ CHOSEN OPTION: Image Gallery with Thumbnails (Option 2 from the OR choices)
// Create an image gallery with thumbnails
// When a thumbnail is clicked, dynamically change the src attribute of a larger display image
// ============================================

function initializeImageGallery() {
  const thumbnails = document.querySelectorAll(".thumbnail-item");
  const mainImage = document.getElementById("main-gallery-image");
  const mainImageTitle = document.getElementById("main-image-title");

  if (thumbnails.length > 0 && mainImage) {
    thumbnails[0].classList.add("active");

    thumbnails.forEach((thumbnail, index) => {
      thumbnail.addEventListener("click", function () {
        const newSrc = this.getAttribute("data-src");
        const newTitle = this.getAttribute("data-title");
        const newAuthor = this.getAttribute("data-author");

        thumbnails.forEach((t) => t.classList.remove("active"));

        this.classList.add("active");

        mainImage.style.opacity = "0";
        mainImage.style.transform = "scale(0.95)";

        setTimeout(() => {
          mainImage.src = newSrc;
          mainImage.alt = newTitle;

          if (mainImageTitle) {
            mainImageTitle.textContent = newTitle;
            if (newAuthor) {
              mainImageTitle.textContent += ` by ${newAuthor}`;
            }
          }

          mainImage.style.transition = "all 0.3s ease";
          mainImage.style.opacity = "1";
          mainImage.style.transform = "scale(1)";

          playSound("click");

          console.log("Image gallery: Changed to -", newTitle);
          console.log("Attribute manipulated: src =", newSrc);
        }, 300);
      });

      thumbnail.addEventListener("mouseenter", function () {
        this.style.transform = "scale(1.05)";
        this.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
      });

      thumbnail.addEventListener("mouseleave", function () {
        if (!this.classList.contains("active")) {
          this.style.transform = "scale(1)";
          this.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
        }
      });
    });

    console.log(
      "✅ Image Gallery initialized with",
      thumbnails.length,
      "thumbnails"
    );
    console.log(
      "📸 Click thumbnails to change main image (src attribute manipulation)"
    );
  }
}

// ============================================
// REQUIREMENT 2: EVENT HANDLING
// ============================================

// 2.1 Event Listeners on Buttons
// ⭐ CHOSEN OPTION: Current Time Display Button (Option 1 from OR choices)
// Button that displays current time when clicked
function initializeTimeButton() {
  const timeButton = document.getElementById("show-time-btn");
  const timeDisplay = document.getElementById("time-display");

  if (timeButton && timeDisplay) {
    timeButton.addEventListener("click", function () {
      const currentTime = new Date().toLocaleTimeString();
      timeDisplay.textContent = `Current Time: ${currentTime}`;
      timeDisplay.style.display = "block";
      playSound("click");

      timeDisplay.style.animation = "fadeInUp 0.5s ease";

      console.log("Time button clicked, showing:", currentTime);
    });
  }
}

// 2.2 Keyboard Event Handling
// Implement keyboard navigation for navigation menu
// Users can use arrow keys to move between menu items
function initializeKeyboardNavigation() {
  const navLinks = document.querySelectorAll("nav ul li a");
  let currentFocusIndex = -1;

  navLinks.forEach((link, index) => {
    if (link.classList.contains("active")) {
      currentFocusIndex = index;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      currentFocusIndex = (currentFocusIndex + 1) % navLinks.length;
      navLinks[currentFocusIndex].focus();
      navLinks[currentFocusIndex].style.animation = "pulse 0.3s";
      playSound("navigate");

      console.log("Navigated to:", navLinks[currentFocusIndex].textContent);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      currentFocusIndex =
        (currentFocusIndex - 1 + navLinks.length) % navLinks.length;
      navLinks[currentFocusIndex].focus();
      navLinks[currentFocusIndex].style.animation = "pulse 0.3s";
      playSound("navigate");

      console.log("Navigated to:", navLinks[currentFocusIndex].textContent);
    } else if (e.key === "Enter" && document.activeElement.tagName === "A") {
      e.preventDefault();
      playSound("click");
      window.location.href = document.activeElement.href;
    }

    if (e.key === "Escape") {
      const popupOverlay = document.getElementById("popup-overlay");
      if (popupOverlay && popupOverlay.classList.contains("show")) {
        popupOverlay.classList.remove("show");
        playSound("close");
      }
    }
  });

  console.log(
    "Keyboard navigation initialized - use Arrow Keys to navigate menu"
  );
}

// 2.3 Responding to Events with Callbacks
// ⭐ CHOSEN OPTION: Contact Form with Async Submission (Option 1 from OR choices)
// Form submits data and displays success message without page reload
const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");

function validateName(name) {
  return name.trim().length >= 2;
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password) {
  return password.length >= 8;
}

function validatePhone(phone) {
  if (phone.trim() === "") return true;
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
}

function validateMessage(message) {
  return message.trim().length >= 10;
}

function showError(inputId, message) {
  const input = document.getElementById(inputId);
  const errorElement = document.getElementById(inputId + "-error");
  if (input && errorElement) {
    input.classList.add("error");
    errorElement.textContent = message;
    input.style.animation = "shake 0.5s";
    playSound("error");
  }
}

function clearError(inputId) {
  const input = document.getElementById(inputId);
  const errorElement = document.getElementById(inputId + "-error");
  if (input && errorElement) {
    input.classList.remove("error");
    errorElement.textContent = "";
  }
}

if (contactForm) {
  const inputs = [
    "name",
    "email",
    "password",
    "confirm-password",
    "phone",
    "message",
  ];

  inputs.forEach((inputId) => {
    const element = document.getElementById(inputId);
    if (element) {
      element.addEventListener("blur", function () {
        const value = this.value;

        if (inputId === "name" && !validateName(value)) {
          showError(inputId, "Name must be at least 2 characters long");
        } else if (inputId === "email" && !validateEmail(value)) {
          showError(inputId, "Please enter a valid email address");
        } else if (inputId === "password" && !validatePassword(value)) {
          showError(inputId, "Password must be at least 8 characters long");
        } else if (inputId === "confirm-password") {
          const password = document.getElementById("password").value;
          if (value !== password) {
            showError(inputId, "Passwords do not match");
          } else {
            clearError(inputId);
          }
        } else if (inputId === "phone" && value && !validatePhone(value)) {
          showError(inputId, "Please enter a valid phone number");
        } else if (inputId === "message" && !validateMessage(value)) {
          showError(inputId, "Message must be at least 10 characters long");
        } else {
          clearError(inputId);
        }
      });
    }
  });

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    inputs.forEach(clearError);

    const formData = {
      name: document.getElementById("name")?.value || "",
      email: document.getElementById("email")?.value || "",
      password: document.getElementById("password")?.value || "",
      confirmPassword: document.getElementById("confirm-password")?.value || "",
      phone: document.getElementById("phone")?.value || "",
      message: document.getElementById("message")?.value || "",
    };

    let isValid = true;

    if (!validateName(formData.name)) {
      showError("name", "Name is required");
      isValid = false;
    }
    if (!validateEmail(formData.email)) {
      showError("email", "Valid email is required");
      isValid = false;
    }
    if (!validatePassword(formData.password)) {
      showError("password", "Password must be at least 8 characters");
      isValid = false;
    }
    if (formData.password !== formData.confirmPassword) {
      showError("confirm-password", "Passwords do not match");
      isValid = false;
    }
    if (formData.phone && !validatePhone(formData.phone)) {
      showError("phone", "Invalid phone number");
      isValid = false;
    }
    if (!validateMessage(formData.message)) {
      showError("message", "Message is required");
      isValid = false;
    }

    if (isValid) {
      successMessage.classList.add("show");
      contactForm.reset();
      playSound("success");

      console.log("Form submitted successfully:", formData);

      setTimeout(function () {
        successMessage.classList.remove("show");
      }, 5000);
    }
  });
}

// 2.4 Switch Statements
// ⭐ CHOSEN OPTION: Product Filtering System (Option 1 from OR choices)
// Filter products by category or price range
function initializeCatalogFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const bookItems = document.querySelectorAll(".book-item");
  const resultsInfo = document.querySelector(".results-info p");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      const filterType = this.textContent.trim();
      filterBooks(filterType, bookItems, resultsInfo);
      playSound("click");
    });
  });
}

function filterBooks(filterType, bookItems, resultsInfo) {
  let visibleCount = 0;

  bookItems.forEach((book) => {
    const ebookPrice = book.querySelector(".ebook-price");
    const rating = book.querySelector(".rating span:last-child");
    let shouldShow = false;

    switch (filterType) {
      case "All Books":
        shouldShow = true;
        console.log("Showing all books");
        break;

      case "E-books":
        shouldShow = ebookPrice !== null;
        console.log("Filtering E-books");
        break;

      case "Physical Books":
        shouldShow =
          ebookPrice === null ||
          book.querySelector(".price-tag:not(.ebook-price)") !== null;
        console.log("Filtering Physical Books");
        break;

      case "Bestsellers":
        shouldShow = rating && parseFloat(rating.textContent) >= 4.7;
        console.log("Filtering Bestsellers (rating >= 4.7)");
        break;

      default:
        shouldShow = true;
        console.log("Default: showing all books");
    }

    if (shouldShow) {
      book.style.display = "block";
      book.style.animation = "fadeInUp 0.5s ease";
      visibleCount++;
    } else {
      book.style.display = "none";
    }
  });

  if (resultsInfo) {
    resultsInfo.textContent = `Showing ${visibleCount} books in ${filterType}`;
  }

  console.log("Filter applied:", filterType, "- Visible books:", visibleCount);
}

// ============================================
// REQUIREMENT 3: JAVASCRIPT ADVANCED CONCEPTS
// ============================================

// 3.1 Objects and Methods
// JavaScript objects with methods to handle logic
class Book {
  constructor(title, author, genre, price, rating, format) {
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.price = price;
    this.rating = rating;
    this.format = format;
    this.dateAdded = new Date();
  }

  getFormattedPrice() {
    return `$${this.price.toFixed(2)}`;
  }

  getDiscountedPrice(discountPercent) {
    const discountedPrice = this.price * (1 - discountPercent / 100);
    return `$${discountedPrice.toFixed(2)}`;
  }

  isHighlyRated() {
    return this.rating >= 4.5;
  }

  displayInfo() {
    return `${this.title} by ${this.author} - ${this.getFormattedPrice()} (${
      this.rating
    }⭐)`;
  }
}

// 3.2 Arrays and Loops
// Array to manage collection of items
const booksDatabase = [
  new Book(
    "Murder on the Orient Express",
    "Agatha Christie",
    "Mystery",
    7.99,
    4.8,
    "E-book"
  ),
  new Book(
    "The Silent Patient",
    "Alex Michaelides",
    "Thriller",
    9.99,
    4.7,
    "E-book"
  ),
  new Book("Atomic Habits", "James Clear", "Self-Help", 11.99, 4.9, "E-book"),
  new Book(
    "The Seven Husbands of Evelyn Hugo",
    "Taylor Jenkins Reid",
    "Fiction",
    8.99,
    4.8,
    "E-book"
  ),
  new Book("Project Hail Mary", "Andy Weir", "Sci-Fi", 10.99, 4.6, "E-book"),
  new Book(
    "It Ends with Us",
    "Colleen Hoover",
    "Romance",
    8.99,
    4.5,
    "Physical"
  ),
];

function displayBooksInConsole() {
  console.log("\n=== Books Database ===");

  for (let i = 0; i < booksDatabase.length; i++) {
    console.log(`${i + 1}. ${booksDatabase[i].displayInfo()}`);
  }

  console.log("\n=== Highly Rated Books ===");

  let index = 0;
  while (index < booksDatabase.length) {
    if (booksDatabase[index].isHighlyRated()) {
      console.log(
        `- ${booksDatabase[index].title} (${booksDatabase[index].rating}⭐)`
      );
    }
    index++;
  }
}

// 3.3 Higher-Order Functions
// Using map, filter, forEach as required

// FILTER: Get highly rated books
function getTopRatedBooks() {
  const topBooks = booksDatabase.filter((book) => book.isHighlyRated());
  console.log("\n=== Filter Example: Highly Rated Books ===");
  topBooks.forEach((book) => console.log(book.title));
  return topBooks;
}

function displayBookRecommendations() {
  const recommendationContainer = document.getElementById(
    "book-recommendations"
  );

  if (recommendationContainer) {
    const topRatedBooks = booksDatabase.filter((book) => book.isHighlyRated());

    const bookCards = topRatedBooks.map((book) => {
      return `
                <div class="recommendation-card" style="background: white; border-radius: 15px; padding: 1.5rem; text-align: center; box-shadow: 0 6px 20px rgba(73,80,87,0.1); opacity: 0; transform: translateY(20px);">
                    <h4>${book.title}</h4>
                    <p>${book.author}</p>
                    <p class="price" style="color: #28a745; font-weight: bold;">${book.getFormattedPrice()}</p>
                    <p class="rating" style="color: #ffc107;">${"⭐".repeat(
                      Math.floor(book.rating)
                    )} ${book.rating}</p>
                </div>
            `;
    });

    recommendationContainer.innerHTML = bookCards.join("");

    // FOREACH: Animate cards
    const cards = recommendationContainer.querySelectorAll(
      ".recommendation-card"
    );
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.transition = "all 0.5s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, index * 100);
    });

    console.log("Book recommendations displayed using map and forEach");
  }
}

function calculateBookStatistics() {
  const statsContainer = document.getElementById("book-stats");

  if (statsContainer) {
    const totalBooks = booksDatabase.length;

    const averagePrice =
      booksDatabase.reduce((sum, book) => sum + book.price, 0) / totalBooks;

    const averageRating =
      booksDatabase.reduce((sum, book) => sum + book.rating, 0) / totalBooks;

    const highestRated = booksDatabase.reduce((max, book) =>
      book.rating > max.rating ? book : max
    );

    statsContainer.innerHTML = `
            <div class="stat-item" style="background: white; padding: 1.5rem 2rem; border-radius: 15px; box-shadow: 0 6px 20px rgba(73,80,87,0.1); text-align: center; min-width: 200px;">
                <div style="font-size: 1.5rem; font-weight: bold; color: #495057;">${totalBooks}</div>
                <div style="color: #6c757d;">Total Books</div>
            </div>
            <div class="stat-item" style="background: white; padding: 1.5rem 2rem; border-radius: 15px; box-shadow: 0 6px 20px rgba(73,80,87,0.1); text-align: center; min-width: 200px;">
                <div style="font-size: 1.5rem; font-weight: bold; color: #495057;">$${averagePrice.toFixed(
                  2
                )}</div>
                <div style="color: #6c757d;">Average Price</div>
            </div>
            <div class="stat-item" style="background: white; padding: 1.5rem 2rem; border-radius: 15px; box-shadow: 0 6px 20px rgba(73,80,87,0.1); text-align: center; min-width: 200px;">
                <div style="font-size: 1.5rem; font-weight: bold; color: #495057;">${averageRating.toFixed(
                  1
                )}⭐</div>
                <div style="color: #6c757d;">Average Rating</div>
            </div>
            <div class="stat-item" style="background: white; padding: 1.5rem 2rem; border-radius: 15px; box-shadow: 0 6px 20px rgba(73,80,87,0.1); text-align: center; min-width: 200px;">
                <div style="font-size: 1.5rem; font-weight: bold; color: #495057;">${
                  highestRated.title
                }</div>
                <div style="color: #6c757d;">Top Rated</div>
            </div>
        `;

    console.log("Statistics calculated using reduce:", {
      totalBooks,
      averagePrice: averagePrice.toFixed(2),
      averageRating: averageRating.toFixed(1),
      topRated: highestRated.title,
    });
  }
}

// 3.4 Play Sounds
// Using JavaScript to trigger sound effects
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  switch (type) {
    case "click":
      oscillator.frequency.value = 800;
      gainNode.gain.value = 0.1;
      break;
    case "star":
      oscillator.frequency.value = 1000;
      gainNode.gain.value = 0.15;
      break;
    case "success":
      oscillator.frequency.value = 1200;
      gainNode.gain.value = 0.2;
      break;
    case "error":
      oscillator.frequency.value = 300;
      gainNode.gain.value = 0.15;
      break;
    case "navigate":
      oscillator.frequency.value = 600;
      gainNode.gain.value = 0.08;
      break;
    case "close":
      oscillator.frequency.value = 400;
      gainNode.gain.value = 0.1;
      break;
    default:
      oscillator.frequency.value = 440;
      gainNode.gain.value = 0.1;
  }

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.1);

  gainNode.gain.exponentialRampToValueAtTime(
    0.01,
    audioContext.currentTime + 0.1
  );
}

function addSoundToButtons() {
  const allButtons = document.querySelectorAll(
    "button, .cta-btn, .card-button, .add-to-cart-btn"
  );

  allButtons.forEach((button) => {
    button.addEventListener("click", function () {
      playSound("click");
    });
  });
}

// 3.5 Animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(styleSheet);

function animateElement(element) {
  element.style.animation = "fadeInUp 0.5s ease";
}

function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.6s ease forwards";
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    ".book-card, .feature-card, .book-item"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });

  console.log("Scroll animations initialized");
}

document.addEventListener("DOMContentLoaded", function () {
  initializeKeyboardNavigation();
  initializeCatalogFilters();
  initializeTimeButton();
  initializeScrollAnimations();
  addSoundToButtons();
  initializeImageGallery();

  displayBookRecommendations();
  calculateBookStatistics();
  displayBooksInConsole();
  getTopRatedBooks();
});
