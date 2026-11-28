// variables
var links = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll(
  "#hero-section,#about,#portfolio,#experience,#testimonials,#contact",
);
var navbar = document.getElementById("header");
var htmlElement = document.documentElement;
var btnTheme = document.getElementById("theme-toggle-button");
var btnFilter = document.querySelectorAll(".portfolio-filter");
var portfolioItems = Array.from(
  document.querySelectorAll("#portfolio-grid .portfolio-item"),
);
var testimonialsCarousel = document.querySelector("#testimonials-carousel");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var nextBtn = document.querySelector("#next-testimonial");
var prevtBtn = document.querySelector("#prev-testimonial");
var carouselIndicators = document.querySelectorAll(".carousel-indicator");
var cardIndex = 0;
var upBtn = document.getElementById("scroll-to-top");
var settingToggle = document.getElementById("settings-toggle");
var settingSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var fontOptions = document.querySelectorAll(".font-option");
var body = document.body;
var resetBtn = document.getElementById("reset-settings");
var themeColorsGrid = document.getElementById("theme-colors-grid");
var themeColors = [
  {
    name: "purple",
    primary: "#7B61F4",
    secondary: "#8B5CF6",
    accent: "#A855F7",
  },
  {
    name: "orange",
    primary: "#F3614E",
    secondary: "#FB923C",
    accent: "#FBBF24",
  },
  {
    name: "green",
    primary: "#0BA976",
    secondary: "#10B981",
    accent: "#34D399",
  },
  {
    name: "blue",
    primary: "#1AA3E1",
    secondary: "#38BDF8",
    accent: "#7DD3FC",
  },
  {
    name: "red",
    primary: "#F14150",
    secondary: "#F87171",
    accent: "#FDA4AF",
  },
  {
    name: "yellow",
    primary: "#EE750B",
    secondary: "#F59E0B",
    accent: "#FCD34D",
  },
];
var mobileMenuBtn = document.getElementById("mobile-menu-toggle");
var mobileMenu = document.querySelector(".nav-links");

// event
// active link navbar ,scroll-to-top
window.addEventListener("scroll", function () {
  getActive();
  if (window.scrollY > 300) {
    upBtn.classList.remove("opacity-0", "invisible");
  } else {
    upBtn.classList.add("opacity-0", "invisible");
  }
});
upBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0 });
});
// dark theme
btnTheme.addEventListener("click", function () {
  htmlElement.classList.toggle("dark");
});
// nav and tabs in Portfolio
for (var i = 0; i < btnFilter.length; i++) {
  addFilterEvent(btnFilter[i]);
}
// slider
nextBtn.addEventListener("click", function () {
  sliderStep(1);
});
prevtBtn.addEventListener("click", function () {
  sliderStep(-1);
});
for (var i = 0; i < carouselIndicators.length; i++) {
  indicators(carouselIndicators[i]);
}

// sidebar
settingToggle.addEventListener("click", function () {
  settingSidebar.classList.toggle("translate-x-full");
});
// Close sidebar by button
closeSettings.addEventListener("click", function () {
  settingSidebar.classList.add("translate-x-full");
});
// Close sidebar by document
document.addEventListener("click", function (e) {
  if (!settingSidebar.contains(e.target) && !settingToggle.contains(e.target)) {
    settingSidebar.classList.add("translate-x-full");
  }
});
resetBtn.addEventListener("click", function () {
  // Remove saved font and apply default font
  localStorage.removeItem("selectedFont");
  body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  body.classList.add("font-tajawal");
  for (var i = 0; i < fontOptions.length; i++) {
    fontOptions[i].classList.remove("active");
    if (fontOptions[i].dataset.font === "tajawal") {
      fontOptions[i].classList.add("active");
    }
  }
  // Remove saved theme color and apply default theme color
  localStorage.removeItem("selectedThemeColor");
  var defaultTheme = themeColors[0];
  document.documentElement.style.setProperty(
    "--color-primary",
    defaultTheme.primary,
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    defaultTheme.secondary,
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    defaultTheme.accent,
  );
  // Reset active theme button
  for (var i = 0; i < colorButtons.length; i++) {
    colorButtons[i].classList.remove("active");

    if (colorButtons[i].dataset.primary === defaultTheme.primary) {
      colorButtons[i].classList.add("active");
    }
  }
});
// toggle navbar
mobileMenuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("active");
});
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    mobileMenu.classList.remove("active");
  });
}
// function
// ***********************active navbar***********************
function getActive() {
  var activeSection = 0;
  for (var i = 0; i < sections.length; i++) {
    if (sections[i].offsetTop <= window.scrollY + navbar.offsetHeight) {
      activeSection = i;
    }
  }
  setActive(activeSection);
}
function setActive(index) {
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove("active");
  }

  if (links[index]) {
    links[index].classList.add("active");
  }
}
// ***********************nav and tabs filter***********************
function addFilterEvent(button) {
  button.addEventListener("click", function () {
    updateFilterButtons(button);
    var selectedCategory = button.getAttribute("data-filter");
    filterPortfolio(selectedCategory);
  });
}
function updateFilterButtons(button) {
  for (var i = 0; i < btnFilter.length; i++) {
    btnFilter[i].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
    );

    btnFilter[i].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );

    btnFilter[i].classList.remove("active");
  }
  button.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
    "border",
    "border-slate-300",
    "dark:border-slate-700",
  );
  button.classList.add(
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
    "active",
  );
}
function filterPortfolio(selectedCategory) {
  for (var i = 0; i < portfolioItems.length; i++) {
    var itemCategory = portfolioItems[i].getAttribute("data-category");

    if (selectedCategory === "all" || itemCategory === selectedCategory) {
      portfolioItems[i].style.display = "";
    } else {
      portfolioItems[i].style.display = "none";
    }
  }
}
// ***********************slider testimonials***********************
function sliderStep(step) {
  cardIndex += step;
  var cardsPerView;
  if (window.innerWidth >= 1024) {
    cardsPerView = 3;
  } else if (window.innerWidth >= 640) {
    cardsPerView = 2;
  } else {
    cardsPerView = 1;
  }
  var maxIndex = testimonialCards.length - cardsPerView;
  if (cardIndex > maxIndex) {
    cardIndex = 0;
  } else if (cardIndex < 0) {
    cardIndex = maxIndex;
  }
  updateCarousel();
  updateIndicators();
}
function updateCarousel() {
  var cardWidth = testimonialCards[0].offsetWidth;
  var moveDistance = cardWidth * cardIndex;
  testimonialsCarousel.style.transform = `translateX(${moveDistance}px)`;
}

function indicators(indicator) {
  indicator.addEventListener("click", function () {
    cardIndex = Number(indicator.getAttribute("data-index"));
    updateCarousel();
    updateIndicators();
  });
}

function updateIndicators() {
  for (var i = 0; i < carouselIndicators.length; i++) {
    carouselIndicators[i].classList.remove("bg-accent", "scale-125");
    carouselIndicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
  }

  carouselIndicators[cardIndex].classList.remove(
    "bg-slate-400",
    "dark:bg-slate-600",
  );

  carouselIndicators[cardIndex].classList.add("bg-accent", "scale-125");
}

// ***********************sidebar**************************
// Change font
function changeFont(button) {
  button.addEventListener("click", function () {
    var selectedFont = button.dataset.font;
    localStorage.setItem("selectedFont", selectedFont);
    body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    body.classList.add("font-" + selectedFont);
    for (var i = 0; i < fontOptions.length; i++) {
      fontOptions[i].classList.remove("active");
    }
    button.classList.add("active");
  });
}
// Add click event to each font button
for (var i = 0; i < fontOptions.length; i++) {
  changeFont(fontOptions[i]);
}
// Restore saved font on page load
var savedFont = localStorage.getItem("selectedFont") || "tajawal";
// Apply saved font
body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
body.classList.add("font-" + savedFont);
// Restore active button
for (var i = 0; i < fontOptions.length; i++) {
  fontOptions[i].classList.remove("active");

  if (fontOptions[i].dataset.font === savedFont) {
    fontOptions[i].classList.add("active");
  }
}
// themecolor
function displayThemeColors() {
  var colors = "";

  for (var i = 0; i < themeColors.length; i++) {
    colors += `
      <button
        class="theme-color w-12 h-12 rounded-full border-2 border-transparent hover:scale-110 transition-transform duration-200"
       style="background-color: ${themeColors[i].primary}"
       data-primary="${themeColors[i].primary}"
       data-secondary="${themeColors[i].secondary}"
       data-accent="${themeColors[i].accent}"
      ></button>
    `;
  }

  themeColorsGrid.innerHTML = colors;
}
function changeThemeColor(button) {
  button.addEventListener("click", function () {
    var primaryColor = button.dataset.primary;
    var secondaryColor = button.dataset.secondary;
    var accentColor = button.dataset.accent;

    document.documentElement.style.setProperty("--color-primary", primaryColor);
    document.documentElement.style.setProperty(
      "--color-secondary",
      secondaryColor,
    );
    document.documentElement.style.setProperty("--color-accent", accentColor);
    for (var i = 0; i < colorButtons.length; i++) {
      colorButtons[i].classList.remove("active");
    }
    button.classList.add("active");

    var selectedTheme = {
      primary: primaryColor,
      secondary: secondaryColor,
      accent: accentColor,
    };

    localStorage.setItem("selectedThemeColor", JSON.stringify(selectedTheme));
  });
}

getActive();
updateCarousel();
updateIndicators();
displayThemeColors();
var colorButtons = document.querySelectorAll(".theme-color");
for (var i = 0; i < colorButtons.length; i++) {
  changeThemeColor(colorButtons[i]);
}
var savedTheme = localStorage.getItem("selectedThemeColor");
if (savedTheme) {
  savedTheme = JSON.parse(savedTheme);
  document.documentElement.style.setProperty(
    "--color-primary",
    savedTheme.primary,
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    savedTheme.secondary,
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    savedTheme.accent,
  );
  for (var i = 0; i < colorButtons.length; i++) {
    if (colorButtons[i].dataset.primary === savedTheme.primary) {
      colorButtons[i].classList.add("active");
    }
  }
}
