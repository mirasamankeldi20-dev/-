console.log("Hello world")
var first = "hello"
let second =30;
console.log(first)
console.log(second)
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// 1. Возраст через 5 лет
readline.question('Введите ваш возраст: ', age => {
  console.log(`Через 5 лет вам будет: ${Number(age) + 5}`);

  // 2. Сложение двух чисел
  readline.question('Введите первое число: ', num1 => {
    readline.question('Введите второе число: ', num2 => {
      console.log(`Результат сложения: ${Number(num1) + Number(num2)}`);

      // 3. Приветствие
      readline.question('Как вас зовут? ', name => {
        readline.question('Сколько вам лет? ', finalAge => {
          console.log(`Привет, ${name}! Тебе ${finalAge} лет.`);
          readline.close();
        });
      });
    });
  });
});
