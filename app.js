const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let numbers = [];

console.log("=== CLI Calculator ===");
console.log("1. Add");
console.log("2. Subtract");
console.log("3. Multiply");
console.log("4. Divide");

rl.question("Choose operation (1-4): ", function(operation) {

  function askNumber() {

    rl.question("Enter a number (or type 'done'): ", function(input) {

      if (input === "done") {

        if (numbers.length === 0) {
          console.log("No numbers entered.");
          rl.close();
          return;
        }

        let result = numbers[0];

        for (let i = 1; i < numbers.length; i++) {

          if (operation === "1") {
            result += numbers[i];
          } 
          else if (operation === "2") {
            result -= numbers[i];
          } 
          else if (operation === "3") {
            result *= numbers[i];
          } 
          else if (operation === "4") {
            result /= numbers[i];
          }

        }

        console.log("Numbers:", numbers);
        console.log("Result:", result);

        rl.close();

      } else {

        numbers.push(Number(input));
        askNumber();

      }

    });

  }

  askNumber();

});