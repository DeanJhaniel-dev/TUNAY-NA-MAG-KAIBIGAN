// Scroll reveal animations
const cards = document.querySelectorAll('.friend-card');
const events = document.querySelectorAll('.event');

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;

  cards.forEach(card => {
    if(card.getBoundingClientRect().top < trigger){
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });

  events.forEach(event => {
    if(event.getBoundingClientRect().top < trigger){
      event.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Modal for timeline steps
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const closeBtn = document.querySelector('.close');

events.forEach(event => {
  event.addEventListener('click', () => {
    modal.style.display = 'block';
    modalTitle.textContent = event.querySelector('h3').textContent;
    modalText.textContent = event.querySelector('p').textContent;
  });
});

closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = e => { if(e.target == modal) modal.style.display = 'none'; };
