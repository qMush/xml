const userNameKey = 'userName';
const lastVisitKey = 'lastVisit';


const savedName = localStorage.getItem(userNameKey);
const savedDate = localStorage.getItem(lastVisitKey);

const now = new Date();
const formattedNow = now.toLocaleString('ru-RU', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
});

if (!savedName) {

  const name = prompt('Добро пожаловать! Назовите, пожалуйста, ваше имя:');
  
  if (name) {
    localStorage.setItem(userNameKey, name);
    localStorage.setItem(lastVisitKey, formattedNow);
  }
} else {

  alert(`Добрый день, ${savedName}! Давно не виделись. В последний раз вы были у нас ${savedDate}`);
  localStorage.setItem(lastVisitKey, formattedNow);
}
