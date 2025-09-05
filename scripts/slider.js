
let images = [
    { id: 0, url: "./images/banner/banner1.jpg" },
    { id: 1, url: "./images/banner/banner2.jpg" },
    { id: 2, url: "./images/banner/banner3.jpg" }
  ];
  
  function initSlider(images, options) {
    if (!images || !images.length) return;
  
    const sliderBlock = document.querySelector(".blockSlider");
    const dotsSlider = document.querySelector(".dotsBlock");
  
    options = options || {
      dots: false,
      autoplay: false,
      autoplayInterval: 5000
    };
  
    let startIndex = 0;
  
    initImages();
    if (options.dots) initDots();
    if (options.autoplay) initAutoplay();
  
    function initImages() {
      images.forEach((image, index) => {
        let imageElement = document.createElement("div");
        imageElement.className = `imgBlockSlider n${index} ${index === 0 ? "active" : ""}`;
        imageElement.dataset.index = index;
        imageElement.style.backgroundImage = `url(${image.url})`;
        sliderBlock.appendChild(imageElement);
      });
    }
  
    function initDots() {
      images.forEach((_, index) => {
        const span = document.createElement("span");
        span.classList.add("dotsSlider");
        if (index === 0) span.classList.add("active");
        span.dataset.point = index;
        span.addEventListener("click", () => moveSlider(index));
        dotsSlider.appendChild(span);
      });
    }
  
    function moveSlider(num) {
      sliderBlock.querySelector(".imgBlockSlider.active").classList.remove("active");
      sliderBlock.querySelector(`.imgBlockSlider.n${num}`).classList.add("active");
  
      if (options.dots) {
        dotsSlider.querySelector(".dotsSlider.active").classList.remove("active");
        dotsSlider.querySelector(`.dotsSlider[data-point="${num}"]`).classList.add("active");
      }
      startIndex = num;
    }
  
    function initAutoplay() {
      setInterval(() => {
        let nextIndex = (startIndex + 1) % images.length;
        moveSlider(nextIndex);
      }, options.autoplayInterval);
    }
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    let sliderOptions = {
      dots: true,
      autoplay: true,
      autoplayInterval: 3000
    };
    initSlider(images, sliderOptions);
  });
  