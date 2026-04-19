let fetchData = new Promise((resolve, reject) => {
    setTimeout(() => {
        let success = false; // change to false to test failure

        if (success) {
            resolve("Data fetched successfully");
        } else {
            reject("Failed to fetch data");
        }
    }, 2000);
});

fetchData
    .then(msg => document.getElementById("output").innerHTML = msg)
    .catch(err => document.getElementById("output").innerHTML = err);