var promise = new Promise((resolve, reject) => {
  var success = false;
  var year = 10;
  if (success && year === 10) {
    resolve("LIC was beneficail");
  } else {
    reject("LIc was not beneficial");
  }
});
promise
  .then((response) => {
    console.log(response);
  })
  .catch((response) => {
    console.log(response);
  });
