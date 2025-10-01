fetch('data.json')
  .then(response => response.json())
  .then(data => {
    const jsonString = JSON.stringify(data);
    console.log(jsonString);
  })
  .catch(error => console.error('Ошибка загрузки JSON:', error));
