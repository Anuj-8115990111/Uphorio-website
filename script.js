const menu = document.querySelector(".menu");
const cross = document.querySelector(".cross");
const menus = document.querySelector(".menus");

function open_menu() {
    menus.style.display = "flex";   // show the nav
    menu.style.display = "none";    // hide menu icon
    cross.style.display = "block";  // show cross icon
}

function close_menu() {
    menus.style.display = "none";   // hide the nav
    menu.style.display = "block";   // show menu icon
    cross.style.display = "none";   // hide cross
}

function handleResize() {
    if (window.innerWidth > 1040) {
        // For large screens
        menus.style.display = "flex";   // nav always visible
        menu.style.display = "none";    // hide menu icon
        cross.style.display = "none";   // hide cross
    } else {
        // For small screens
        menus.style.display = "none";   // hide nav initially
        menu.style.display = "block";   // show menu icon
        cross.style.display = "none";   // hide cross
    }
}

// Run once on page load
handleResize();

// Run every time window is resized
window.addEventListener("resize", handleResize);

const body = document.querySelector('body.background');
const sections = document.querySelectorAll('.section');

// Array of background image URLs and corresponding sections
const backgrounds = [
  'photos/photo-1.jpg',
  'photos/photo-2.jpg',
  'photos/photo-3.jpg',
  'photos/photo-4.jpg',
  'photos/photo-5.jpg'
];

let currentIndex = 0;

function changeBackgroundAndSection() {
  // Change body background
  body.style.backgroundImage = `url('${backgrounds[currentIndex]}')`;

  // Show only the corresponding section
  sections.forEach((section, index) => {
    if (index === currentIndex) {
      section.style.display = 'flex'; // flex as per your CSS
    } else {
      section.style.display = 'none';
    }
  });

  // Move to next background
  currentIndex = (currentIndex + 1) % backgrounds.length;
}

// Start the automatic change every 4 seconds
setInterval(changeBackgroundAndSection, 4000);

// Initialize the first background and section
changeBackgroundAndSection();
