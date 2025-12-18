// TASK 1 //

const getTriangleArea = (base, height) => {
  if (typeof base !== "number" || typeof height !== "number") {
    return "Base and height must be numbers";
  }
  if (base <= 0 || height <= 0) {
    return "Base and height must be positive numbers";
  } else {
    const sum = (base * height) / 2;
    return sum;
  }
};

console.log(getTriangleArea(5, 10));
console.log(getTriangleArea(-5, 10));
console.log(getTriangleArea("asdasd", 10));

// TASK 2 ///

const getCircleArea = (radius) => {
  if (typeof radius !== "number" || radius <= 0) {
    return "Radius must be a positive number";
  } else {
    const sum = Math.PI * (radius * radius);
    return sum;
  }
};

console.log(getCircleArea(5));
console.log(getCircleArea(-3));
console.log(getCircleArea("asdasd"));

// TASK 3 //

const getPyramid = (rowNumber) => {
  if (typeof rowNumber !== "number" || rowNumber <= 0) {
    return "Please provide a positive number";
  }

  for (let i = rowNumber; i > 0; i--) {
    console.log("#".repeat(i));
  }
};

console.log(getPyramid(7));

// TASK 4 //

const getComb = (rowNumber) => {
  if (typeof rowNumber !== "number" || rowNumber <= 0) {
    return "Please provide a positive number";
  }
  for (let i = 0; i < rowNumber; i++) {
    if (i % 2 === 0) {
      console.log("#".repeat(rowNumber));
    } else {
      console.log("#");
    }
  }
};

getComb(6);

// TASK 5 //

const randomNumber = (num) => {
  if (num < 1 || num > 6) {
    return "Bad provided argument. Please provide number from 1 to 6.";
  }
  const randomNumb = Math.floor(Math.random() * 6) + 1;

  if (num === randomNumb) {
    return "Success";
  } else {
    return "You lost, try again";
  }
};

console.log(randomNumber(2));

// // TASK 6 //

const getSquare = (numb) => {
  if (typeof numb !== "number" || numb <= 0) {
    console.log("Please provide a positive number");
    return;
  }

  for (let i = 0; i < numb; i++) {
    console.log("#".repeat(numb));
  }
};

getSquare(5);
getSquare(3);
getSquare("ssafaf");
