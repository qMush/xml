const pageInput = document.getElementById('pageInput');
const limitInput = document.getElementById('limitInput');
const fetchBtn = document.getElementById('fetchBtn');
const errorDiv = document.getElementById('error');
const imagesDiv = document.getElementById('images');

function validateNumber(num) {
  const n = Number(num);
  return !isNaN(n) && n >= 1 && n <= 10;
}

function displayImages(images) {
  imagesDiv.innerHTML = '';
  images.forEach(img => {
    const imageElem = document.createElement('img');
    imageElem.src = img.download_url;
    imageElem.alt = img.author;
    imagesDiv.appendChild(imageElem);
  });
}

function showError(message) {
  errorDiv.textContent = message;
  imagesDiv.innerHTML = '';
}

function fetchImages(page, limit) {
  fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`)
    .then(response => response.json())
    .then(data => {

      localStorage.setItem('lastImages', JSON.stringify(data));
      localStorage.setItem('lastPage', page);
      localStorage.setItem('lastLimit', limit);
      showError(''); 
      displayImages(data);
    })
    .catch(() => {
      showError('Ошибка при загрузке данных');
    });
}

fetchBtn.addEventListener('click', () => {
  const page = pageInput.value.trim();
  const limit = limitInput.value.trim();

  const validPage = validateNumber(page);
  const validLimit = validateNumber(limit);

  if (!validPage && !validLimit) {
    showError('Номер страницы и лимит вне диапазона от 1 до 10');
    return;
  }
  if (!validPage) {
    showError('Номер страницы вне диапазона от 1 до 10');
    return;
  }
  if (!validLimit) {
    showError('Лимит вне диапазона от 1 до 10');
    return;
  }

  fetchImages(page, limit);
});


window.addEventListener('load', () => {
  const lastImages = localStorage.getItem('lastImages');
  const lastPage = localStorage.getItem('lastPage');
  const lastLimit = localStorage.getItem('lastLimit');

  if (lastImages && lastPage && lastLimit) {
    
    pageInput.value = lastPage;
    limitInput.value = lastLimit;

    const images = JSON.parse(lastImages);
    displayImages(images);
  }
});
