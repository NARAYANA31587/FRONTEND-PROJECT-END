const tourData = [
  {src: 'https://images.unsplash.com/photo-1549893076-6e1a7d6f4f53?w=1600&q=80&auto=format&fit=crop', title: 'Taj Mahal — Agra', caption: 'A symbol of love and fine Mughal architecture.'},
  {src: 'https://images.unsplash.com/photo-1585567124006-0f2f0b3f1d4b?w=1600&q=80&auto=format&fit=crop', title: 'Red Fort — Delhi', caption: 'A historic fort and UNESCO World Heritage site.'},
  {src: 'https://images.unsplash.com/photo-1586168033254-89d53d34ae53?w=1600&q=80&auto=format&fit=crop', title: 'Qutub Minar — Delhi', caption: 'Tower of victory with intricate stonework.'},
  {src: 'https://images.unsplash.com/photo-1561037404-61f1ecaf1e7b?w=1600&q=80&auto=format&fit=crop', title: 'Hawa Mahal — Jaipur', caption: 'The Palace of Winds with its many windows.'}
];

const modal = document.getElementById('modal');
const slideImage = document.getElementById('slideImage');
const slideCaption = document.getElementById('slideCaption');
const closeBtn = document.querySelector('.modal-close');
const prevBtn = document.querySelector('.slide-prev');
const nextBtn = document.querySelector('.slide-next');

let currentIndex = 0;

function openModal(index){
  currentIndex = index || 0;
  showSlide(currentIndex);
  modal.setAttribute('aria-hidden','false');
  // trap focus minimally
  closeBtn.focus();
}

function closeModal(){
  modal.setAttribute('aria-hidden','true');
}

function showSlide(i){
  const item = tourData[i];
  slideImage.src = item.src;
  slideImage.alt = item.title;
  slideCaption.textContent = item.caption;
}

function nextSlide(){
  currentIndex = (currentIndex + 1) % tourData.length; showSlide(currentIndex);
}
function prevSlide(){
  currentIndex = (currentIndex - 1 + tourData.length) % tourData.length; showSlide(currentIndex);
}

document.querySelectorAll('.tour-card').forEach(card =>{
  card.addEventListener('click', ()=> openModal(Number(card.dataset.index)));
});

closeBtn.addEventListener('click', closeModal);
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// keyboard
document.addEventListener('keydown', (e)=>{
  if(modal.getAttribute('aria-hidden') === 'false'){
    if(e.key === 'Escape') closeModal();
    if(e.key === 'ArrowRight') nextSlide();
    if(e.key === 'ArrowLeft') prevSlide();
  }
});

// nav toggle for small screens
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
navToggle.addEventListener('click', ()=>{
  if(navList.style.display === 'flex') navList.style.display = '';
  else navList.style.display = 'flex';
});

// optional: start tour button opens first slide
const startBtn = document.getElementById('startTour');
if(startBtn) startBtn.addEventListener('click', (e)=>{ e.preventDefault(); openModal(0); });

// close modal when clicking outside content
modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
