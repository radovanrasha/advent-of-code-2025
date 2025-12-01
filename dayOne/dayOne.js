const fs = require("fs");

fs.readFile("input.txt", "utf-8", (e, data) => {
  if (e) console.log("Error:", e);
  const arr = data.split("\n");

  //   console.log(arr);

  let currentNum = 50;

  let password = 0;

  for (let i = 0; i < arr.length; i++) {
    const element = arr[i];

    const num = Number(element.substring(1));

    if (element.startsWith("L")) {
      if (currentNum - num === 0) {
        console.log("L ONE");

        currentNum = 0;
        password++;
        console.log(currentNum);
        continue;
      } else if (currentNum - num > 0) {
        console.log("L TWO");

        currentNum -= num;
        console.log(currentNum);
        continue;
      } else {
        console.log("L THREE");

        //current num - num < 0
        console.log(currentNum, num);

        currentNum = currentNum - num;
        // console.log('aaaaa', currentNum);

        currentNum = Number(currentNum.toString().slice(-2));

        console.log("aaaaa", currentNum);

        if (currentNum > 0) {
          currentNum = 100 - currentNum;
        }
        console.log(currentNum);
        if (currentNum === 0) {
          password++;
        }
        continue;
      }

      //   if (currentNum > num) {
      //     currentNum -= num;
      //   console.log(currentNum);

      //     continue;
      //   } else if (currentNum === num) {
      //     password++;
      //     currentNum = currentNum - num;
      //   console.log(currentNum);

      //     continue;
      //   } else {
      //     const newNum = num - currentNum;

      //     currentNum = 100 - newNum;
      //     // currentNum = Number(newNum.toString().slice(-2));

      //   console.log(currentNum);

      //     continue;
      //   }
    } else if (element.startsWith("R")) {
      if (currentNum + num === 100) {
        console.log("R ONE");

        password++;
        currentNum = 0;
        console.log(currentNum);

        continue;
      } else if (currentNum + num < 100) {
        console.log("R TWO");

        currentNum += num;
        console.log(currentNum);

        continue;
      } else {
        console.log("R THREE");

        currentNum = currentNum + num;
        currentNum = Number(currentNum.toString().slice(-2));

        if (currentNum === 0) {
          password++;
        }
        console.log(currentNum);

        continue;
      }
    }

    // console.log();
  }

  console.log("password", password);
});
