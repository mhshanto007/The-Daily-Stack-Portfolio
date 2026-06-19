const timeEl = document.getElementById('time');

function updateTime(){
  if (!timeEl) return;

  const now = new Date();
  const options = {
    weekday:'short',
    year:'numeric',
    month:'short',
    day:'numeric',
    hour:'2-digit',
    minute:'2-digit',
    second:'2-digit'
  };

  timeEl.innerText = now.toLocaleString('en-US', options);
}

if (timeEl) {
  updateTime();
  setInterval(updateTime, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  const bars = document.querySelectorAll('.profile-bar');
  bars.forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = target; }, 800);
  });

  const nav = document.querySelector('.bottom-nav');
  const navTrigger = document.querySelector('.nav-trigger');

  if (nav && navTrigger) {
    navTrigger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('nav-open');
      navTrigger.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', event => {
      if (!nav.contains(event.target)) {
        nav.classList.remove('nav-open');
        navTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const text = 'whoami';
  const target = document.getElementById('whoami');

  if (!target) return;

  let index = 0;
  let deleting = false;

  function animateWhoami() {
    if (!deleting) {
      target.textContent = text.slice(0, index + 1);
      index++;

      if (index === text.length) {
        deleting = true;
        setTimeout(animateWhoami, 1500);
        return;
      }
    } else {
      target.textContent = text.slice(0, index - 1);
      index--;

      if (index === 0) {
        deleting = false;
      }
    }

    setTimeout(animateWhoami, deleting ? 80 : 120);
  }

  animateWhoami();
});

//certificate loop
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector('.certificate-track');
  if (track) {
    
    track.innerHTML += track.innerHTML;
  }
});