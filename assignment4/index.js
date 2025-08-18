 const slides = document.querySelector(".slides");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  let index = 0;
  const totalSlides = slides.children.length;

  function showSlide(i) {
    if (i >= totalSlides) {
      index = 0;
    } else if (i < 0) {
      index = totalSlides - 1;
    } else {
      index = i;
    }
    slides.style.transform = `translateX(-${index * 800}px)`;
  }

  nextBtn.addEventListener("click", () => showSlide(index + 1));
  prevBtn.addEventListener("click", () => showSlide(index - 1));

  setInterval(() => {
    showSlide(index + 1);
  }, 2000);