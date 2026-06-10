function countPhotos() {
  let photos = document.querySelectorAll('.image-card');
  let counter = document.getElementById('image-counter');
  if (counter) {
    counter.textContent = photos.length;
  }
  console.log('Найдено фотографий:', photos.length);
}

function setupLikes() {
  let likeButtons = document.querySelectorAll('.like-btn');
  let totalLikesElement = document.getElementById('total-likes');
  let totalLikes = 0;


  const savedLikes = JSON.parse(localStorage.getItem('likes')) || {};
  totalLikes = Object.values(savedLikes).reduce((sum, val) => sum + val, 0);

  likeButtons.forEach(function(button) {
    const id = button.dataset.id;
    const likesSpan = button.querySelector('.like-count'); 

 
    if (savedLikes[id] > 0) {
      button.classList.add('liked');
      likesSpan.textContent = savedLikes[id];
      totalLikes += savedLikes[id];
    }

    button.addEventListener('click', function() {
      let currentLikes = parseInt(likesSpan.textContent) || 0;

      if (this.classList.contains('liked')) {
  
        currentLikes--;
        totalLikes--;
        this.classList.remove('liked');
        savedLikes[id] = Math.max(0, currentLikes);
      } else {
  
        currentLikes++;
        totalLikes++;
        this.classList.add('liked');
        savedLikes[id] = currentLikes;
      }

      likesSpan.textContent = currentLikes;
      if (totalLikesElement) {
        totalLikesElement.textContent = totalLikes;
      }


      this.style.transform = 'scale(1.2)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 300);


      localStorage.setItem('likes', JSON.stringify(savedLikes));

      console.log('Лайков всего:', totalLikes);
    });
  });

  if (totalLikesElement) {
    totalLikesElement.textContent = totalLikes;
  }
}

document.addEventListener('DOMContentLoaded', function() {
  console.log('Галерея загружена!');
  countPhotos();
  setupLikes();

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const statusEl = document.querySelector('.js-status');
  if (statusEl) {
    statusEl.textContent = '✅ JavaScript работает! Лайки сохраняются.';
    statusEl.style.color = '#28a745';
  }

  setTimeout(function() {
    console.log('✅ JavaScript работает правильно!');
  }, 1000);
});