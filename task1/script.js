fetch('data.xml') 
  .then(response => response.text())
  .then(xmlString => {
    const parser = new DOMParser();
    const xmlDOM = parser.parseFromString(xmlString, "text/xml");

    const students = xmlDOM.querySelectorAll("student");

    const result = { list: [] };

    students.forEach(student => {
      const nameNode = student.querySelector("name");
      const first = nameNode.querySelector("first").textContent;
      const second = nameNode.querySelector("second").textContent;
      const age = Number(student.querySelector("age").textContent);
      const prof = student.querySelector("prof").textContent;
      const lang = nameNode.getAttribute("lang");

      result.list.push({
        name: `${first} ${second}`,
        age: age,
        prof: prof,
        lang: lang
      });
    });

    console.log(result);
  })
  .catch(error => console.error('Ошибка загрузки XML:', error));
