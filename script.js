document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector("header");
    const collaborationSection = document.querySelector(".collaboration-section");

    function onScrollHandler() {
        const scrollTop =
            window.pageYOffset ||
            document.documentElement.scrollTop ||
            document.body.scrollTop ||
            0;

        // HEADER ACTIVE (MOBILE SAFE)
        if (scrollTop > 20) {
            header.classList.add("active");
        } else {
            header.classList.remove("active");
        }

        // COLLAB SECTION ACTIVE
        if (collaborationSection) {
            const rect = collaborationSection.getBoundingClientRect();
            const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

            if (rect.top < viewportHeight * 0.7 && rect.bottom > viewportHeight * 0.3) {
                collaborationSection.classList.add("active");
            } else {
                collaborationSection.classList.remove("active");
            }
        }
    }

    window.addEventListener("scroll", onScrollHandler, { passive: true });
    window.addEventListener("touchmove", onScrollHandler, { passive: true });

    onScrollHandler();

    AOS.init({
        once: true,
        duration: 800,
        easing: "ease-in-out",
        offset: 120
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.getElementById("menuToggleBtn");
    const sideDrawer = document.getElementById("sideDrawer");
    const deskEnquiry = document.getElementById("deskEnquiry");

    // MENU TOGGLE
    menuBtn.addEventListener("click", function () {
        menuBtn.classList.toggle("active");
        sideDrawer.classList.toggle("active");
    });

    // CLOSE MENU ON LINK CLICK
    document.querySelectorAll(".side-drawer-list a").forEach(link => {
        link.addEventListener("click", () => {
            menuBtn.classList.remove("active");
            sideDrawer.classList.remove("active");
        });
    });

    // SHOW DESKTOP ENQUIRY ON SCROLL
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            deskEnquiry.classList.add("active");
        } else {
            deskEnquiry.classList.remove("active");
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const contactLink = document.querySelector(".contact-link");

    contactLink.addEventListener("mouseenter", function () {
        contactLink.classList.add("active");
    });

    contactLink.addEventListener("mouseleave", function () {
        contactLink.classList.remove("active");
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const openBtn = document.querySelector(".enquiry-btn");
    const modal = document.getElementById("enquiryModal");
    const closeBtn = document.getElementById("enquiryCloseBtn");

    // OPEN
    openBtn.addEventListener("click", function () {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    });

    // CLOSE (X)
    closeBtn.addEventListener("click", function () {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    });

    // CLOSE ON BACKDROP CLICK
    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
  const toggleGroup = document.querySelector(".media-toggle-group");
  const buttons = toggleGroup.querySelectorAll("button");
  const mediaSections = document.querySelectorAll(".media-frame > div");

  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const targetClass = this.getAttribute("data-target");

      buttons.forEach(b => b.classList.remove("active"));

      mediaSections.forEach(section => section.classList.remove("active"));

      this.classList.add("active");

      const targetEl = document.querySelector("." + targetClass);
      if (targetEl) {
        targetEl.classList.add("active");
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const galleryButtons = document.querySelectorAll(".gallerybuttons button");
  const gallerySections = document.querySelectorAll(".gallerycontainer > div");

  galleryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const target = this.getAttribute("data-target");

      galleryButtons.forEach(btn => btn.classList.remove("active"));

      gallerySections.forEach(section => section.classList.remove("active"));

      this.classList.add("active");

      const targetGallery = document.querySelector("." + target);
      if (targetGallery) {
        targetGallery.classList.add("active");
      }
    });
  });
});

let index = 0;

function slideGallery(direction) {
  const track = document.querySelector(".gallery-track.active");
  const slides = track.children;
  const slideWidth = slides[0].offsetWidth + 40;

  index += direction;

  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;

  track.style.transform = `translateX(-${index * slideWidth}px)`;
}

document.getElementById("galleryPrev").onclick = () => slideGallery(-1);
document.getElementById("galleryNext").onclick = () => slideGallery(1);

document.querySelectorAll(".gallery-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".gallery-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".gallery-track").forEach(t => {
      t.classList.remove("active");
      t.style.transform = "translateX(0)";
    });

    document.getElementById(btn.dataset.target).classList.add("active");
    index = 0;
  };
});
let amenitiesIndex = 0;

const amenitiesTrack = document.getElementById("amenitiesTrack");
const amenitiesSlides = document.querySelectorAll(".amenities-slide");
const slideGap = 40;

function moveAmenities(direction) {
  const slideWidth = amenitiesSlides[0].offsetWidth + slideGap;

  amenitiesIndex += direction;

  if (amenitiesIndex < 0) {
    amenitiesIndex = amenitiesSlides.length - 1;
  }

  if (amenitiesIndex >= amenitiesSlides.length) {
    amenitiesIndex = 0;
  }

  amenitiesTrack.style.transform =
    `translateX(-${amenitiesIndex * slideWidth}px)`;
}

document.getElementById("amenitiesPrev").addEventListener("click", () => {
  moveAmenities(-1);
});

document.getElementById("amenitiesNext").addEventListener("click", () => {
  moveAmenities(1);
});
