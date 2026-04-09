const swiper = new Swiper('.partners__slider', {
  slidesPerView: 4,
  spaceBetween: 20,
  scrollbar: {
    el: '.swiper-scrollbar',
    draggable: true
  }
});

const newsSwiper = new Swiper('.news__slider', {
  slidesPerView: 3,
  spaceBetween: 40,
  scrollbar: {
    el: '.news-scrollbar',
    draggable: true,
  },
  speed: 600,
});


const openBtn = document.getElementById('js-open-callback');
const modal = document.getElementById('callbackModal');
const closeBtn = document.getElementById('callbackClose');

if (openBtn && modal && closeBtn) {

  openBtn.addEventListener('click', function(e) {
    e.preventDefault();
    modal.classList.add('active');
  });

  closeBtn.addEventListener('click', function() {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', function(e) {
    if (e.target.classList.contains('callback-modal__overlay')) {
      modal.classList.remove('active');
    }
  });

}


const sortBtn = document.querySelector(".catalog-toolbar__sort");

sortBtn.addEventListener("click", function () {
  this.classList.toggle("catalog-toolbar__sort--asc");
  this.classList.toggle("catalog-toolbar__sort--desc");
});