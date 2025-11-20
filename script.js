// Study notes viewer script

// Define the number of pages for each part
const totals = {
  part1: 60,
  part2: 51,
};

// Generate an array of image paths for a given part
function getImageList(part) {
  const total = totals[part];
  const list = [];
  for (let i = 1; i <= total; i++) {
    // pad page number to two digits (e.g. 01, 02, …)
    const num = i.toString().padStart(2, '0');
    list.push(`images/${part}/page-${num}.png`);
  }
  return list;
}

// State
let currentPart = 'part1';
let currentPage = 1;
let images = getImageList(currentPart);

// DOM elements
const part1Btn = document.getElementById('btn-part1');
const part2Btn = document.getElementById('btn-part2');
const prevBtn = document.getElementById('prev-page');
const nextBtn = document.getElementById('next-page');
const pageImg = document.getElementById('page-image');
const pageInfo = document.getElementById('page-info');
const thumbnailsDiv = document.getElementById('thumbnails');
const annotationInput = document.getElementById('annotation-input');

// Load current page image and update controls
function loadPage() {
  pageImg.src = images[currentPage - 1];
  pageImg.alt = `Page ${currentPage}`;
  pageInfo.textContent = `${currentPage} / ${images.length}`;
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === images.length;

  // Highlight current thumbnail
  const thumbs = thumbnailsDiv.querySelectorAll('img');
  thumbs.forEach((imgEl, idx) => {
    imgEl.classList.toggle('selected', idx === currentPage - 1);
  });

  // Load annotation for this page from localStorage
  const noteKey = `note_${currentPart}_${currentPage}`;
  const saved = localStorage.getItem(noteKey) || '';
  annotationInput.value = saved;
}

// Switch part
function switchPart(part) {
  if (currentPart === part) return;
  currentPart = part;
  images = getImageList(part);
  currentPage = 1;
  // update active button classes
  if (part === 'part1') {
    part1Btn.classList.add('active');
    part2Btn.classList.remove('active');
  } else {
    part2Btn.classList.add('active');
    part1Btn.classList.remove('active');
  }
  loadPage();

  // render thumbnails for new part
  renderThumbnails();
}

// Event listeners for navigation buttons
prevBtn.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    loadPage();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < images.length) {
    currentPage++;
    loadPage();
  }
});

part1Btn.addEventListener('click', () => switchPart('part1'));
part2Btn.addEventListener('click', () => switchPart('part2'));

// Initial load
renderThumbnails();
loadPage();

// Render thumbnails for current part
function renderThumbnails() {
  thumbnailsDiv.innerHTML = '';
  images.forEach((src, idx) => {
    const thumb = document.createElement('img');
    thumb.src = src;
    thumb.alt = `Page ${idx + 1}`;
    thumb.addEventListener('click', () => {
      currentPage = idx + 1;
      loadPage();
    });
    thumbnailsDiv.appendChild(thumb);
  });
}

// Save annotation on input
annotationInput.addEventListener('input', () => {
  const noteKey = `note_${currentPart}_${currentPage}`;
  localStorage.setItem(noteKey, annotationInput.value);
});