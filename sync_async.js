let checkPromise = new Promise((resolve, reject) => {
    resolve("Hello");
});

checkPromise.then((result) => {
    console.log(result);
    console.log("Bye");
});

checkPromise.catch((error) => {
    console.log(error);
});

checkPromise.finally(() => {
    console.log("Success");
});