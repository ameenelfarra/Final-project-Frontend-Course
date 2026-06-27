var swiper = new Swiper(".mySwiper", {

      loop:true,

      spaceBetween:20,

      centeredSlides:false,

      autoplay:{
        delay:2500,
        disableOnInteraction:false,
      },

      navigation:{
        nextEl:".swiper-button-next",
        prevEl:".swiper-button-prev",
      },

      pagination:{
        el:".swiper-pagination",
        clickable:true,
      },

      breakpoints:{

        0:{
          slidesPerView:1,
        },

        768:{
          slidesPerView:2,
        },

        992:{
          slidesPerView:3,
        }

      }

    });
