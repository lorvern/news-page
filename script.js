const hamburger    = document.getElementById('hamburger');
const mobileMenu   = document.getElementById('mobileMenu');
const menuClose    = document.getElementById('menuClose');
const menuBackdrop = document.getElementById('menuBackdrop');

// OPEN MENU
function openMenu() {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden'; // prevent background scrolling
}

// CLOSE MENU 
function closeMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = ''; // restore scrolling
}


// EVENT LISTENERS

// Hamburger icon clicked → open menu
hamburger.addEventListener('click', openMenu);

// Keyboard accessible — press Enter on hamburger
hamburger.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') openMenu();
});

// Close button clicked → close menu
menuClose.addEventListener('click', closeMenu);

// Clicking the dark backdrop → close menu
menuBackdrop.addEventListener('click', closeMenu);


// ACTIVE NAV LINK
// When any nav link is clicked, remove .active from all, add to the clicked one
const allNavLinks    = document.querySelectorAll('.nav-links a');
const allMobileLinks = document.querySelectorAll('.mobile-menu-links a');

function setActiveLink(clickedText) {
  allNavLinks.forEach(function(link) {
    if (link.textContent.trim() === clickedText) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Desktop nav links
allNavLinks.forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    setActiveLink(e.target.textContent.trim());
  });
});

// Mobile menu links — set active and close the menu
allMobileLinks.forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    setActiveLink(e.target.textContent.trim());
    closeMenu();
  });
});
