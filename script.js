
// NAVBAR ELEMENTS

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let navLinks = document.querySelectorAll('header nav a');


// READ MORE BUTTON - EDUCATION

const readMoreBtn = document.getElementById("readMoreBtn");

if (readMoreBtn) {
  readMoreBtn.addEventListener("click", function (e) {
    e.preventDefault();

    const eduSection = document.getElementById("education");

    eduSection.classList.add("show");

    navLinks.forEach(link => {
      link.classList.remove("active");
    });

    const aboutLink = document.querySelector('header nav a[href="#about"]');

    if (aboutLink) {
      aboutLink.classList.add("active");
    }
    setTimeout(() => {
      eduSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  });
}

// READ MORE BUTTON - SOFT SKILLS

const readMoreBtnSkills = document.getElementById("readMoreBtnskills");

if (readMoreBtnSkills) {
  readMoreBtnSkills.addEventListener("click", function (e) {
    e.preventDefault();

    const softSkillsSection = document.getElementById("soft-skills");

    softSkillsSection.classList.add("active");
    navLinks.forEach(link => {
      link.classList.remove("active");
    });

    const skillsLink = document.querySelector('header nav a[href="#skills"]');

    if (skillsLink) {
      skillsLink.classList.add("active");
    }

    setTimeout(() => {
      softSkillsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  });
}

// TOGGLE ICON / MOBILE NAVBAR

menuIcon.onclick = () => {
  menuIcon.classList.toggle('fa-xmark');
  navbar.classList.toggle('active');
};

// SCROLL SECTIONS ACTIVE LINKS

let sections = document.querySelectorAll('section');

window.onscroll = () => {

  sections.forEach(sec => {

    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {

      if (id === "education") {

        navLinks.forEach(link => {
          link.classList.remove('active');
        });

        const aboutLink = document.querySelector(
          'header nav a[href="#about"]'
        );

        if (aboutLink) {
          aboutLink.classList.add('active');
        }

      }

      else if (id === "soft-skills") {

        navLinks.forEach(link => {
          link.classList.remove('active');
        });

        const skillsLink = document.querySelector(
          'header nav a[href="#skills"]'
        );

        if (skillsLink) {
          skillsLink.classList.add('active');
        }

      }

      else {

        navLinks.forEach(link => {
          link.classList.remove('active');
        });

        let activeLink = document.querySelector(
          `header nav a[href="#${id}"]`
        );

        if (activeLink) {
          activeLink.classList.add('active');
        }

      }
    }
  });

  // STICKY NAVBAR

  let header = document.querySelector('header');

  header.classList.toggle(
    'sticky',
    window.scrollY > 100
  );
};

// CLOSE MOBILE NAVBAR

navLinks.forEach(link => {

  link.addEventListener('click', () => {

    menuIcon.classList.remove('fa-xmark');

    navbar.classList.remove('active');

  });

});

// SCROLL REVEAL

ScrollReveal({
  reset: false,
  distance: '80px',
  duration: 2000,
  delay: 200
});


ScrollReveal().reveal(
  '.home-content, .heading',
  {
    origin: 'top'
  }
);


ScrollReveal().reveal(
  '.home-content h1, .about-img',
  {
    origin: 'left'
  }
);


ScrollReveal().reveal(
  '.home-content p, .about-content',
  {
    origin: 'right'
  }
);


ScrollReveal().reveal(
  '.home-img, .skills-container, .project-box, .contact form',
  {
    origin: 'bottom'
  }
);