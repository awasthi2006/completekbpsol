const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => { //to the control pannal
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

ScrollReveal().reveal(".header__container h1", { origin: "bottom", distance: "50px", duration: 700 });
ScrollReveal().reveal(".header__container form", { origin: "bottom", distance: "50px", duration: 700, delay: 500 });

const price = ["225", "455", "275", "625"];
const priceEl = document.getElementById("select-price");
const selectCards = document.querySelectorAll(".select__card");

selectCards[0].classList.add("show__info");

function updateSwiperImage(eventName, args) {
  if (eventName === "slideChangeTransitionStart") {
    const index = args && args[0].realIndex;
    priceEl.innerText = `₹${price[index]}/day`;
    selectCards.forEach((item) => item.classList.remove("show__info"));
    selectCards[index].classList.add("show__info");
  }
}

new Swiper(".swiper", {
  loop: true,
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 0,
    depth: 300,
    modifier: 1,
    scale: 0.8,
    slideShadows: false,
    stretch: -50,
  },
  onAny(event, ...args) {
    updateSwiperImage(event, args);
  },
});
