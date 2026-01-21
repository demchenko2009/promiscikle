// Порівняння кількох промісів"



// Ви маєте набір функцій, які повертають проміси з випадковими затримками. Ваше завдання — виконати всі проміси одночасно за допомогою Promise.all і обробити результати.



// Створіть функцію delayedPromise, яка приймає значення і затримку (у мілісекундах) і повертає проміс, який вирішується з заданим значенням після затримки.
// Створіть масив з 5 промісів, використовуючи функцію delayedPromise, із різними значеннями та затримками.
// Використайте Promise.all, щоб одночасно виконати всі проміси з масиву.
// Обробіть результати вирішення промісів та виведіть їх у консоль.



function delayedPromise(value,dalay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(value)
        }, dalay);
    })
}


const promises = [
  delayedPromise(" 1", 1000),
  delayedPromise(" 2", 2000),
  delayedPromise(" 3", 1500),
  delayedPromise("4", 500),
  delayedPromise("5", 3000),
];

Promise.all(promises)
  .then((results) => {
 
    console.log("Усі проміси виконані:");
    results.forEach((result, index) => {
      console.log(` ${index + 1}:`, result);
    });
  })
  .catch((error) => {
    console.error("Помилка під час виконання промісів:", error);
  });




  
// Створіть функцію randomDelay, яка приймає значення і повертає проміс з випадковою затримкою (від 1000 до 5000 мілісекунд).
// Створіть масив з 5 промісів, використовуючи функцію randomDelay, із різними значеннями.
// Використайте Promise.race, щоб виконати всі проміси з масиву і отримати результат найшвидшого проміса.
// Обробіть результат найшвидшого проміса та виведіть його у консоль.




function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4000) + 1000;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(` ${value}, ${delay} `);
    }, delay);
  });
}


const promis = [
  randomDelay("A"),
  randomDelay("B"),
  randomDelay("C"),
  randomDelay("D"),
  randomDelay("E"),
];

Promise.race(promis)
  .then((result) => {
    console.log("Найшвидший проміс виконався:");
    console.log(result);
  })
  .catch((error) => {
    console.error("Помилка:", error);
  });