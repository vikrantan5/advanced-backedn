
const transferMoney = (balance, amount) => {

    return new Promise((resolve, reject) => {

        console.log("Processing transaction...");

        setTimeout(() => {

            if (amount <= 0) {
                reject("Invalid amount!");
            }
            else if (amount > balance) {
                reject("Insufficient balance!");
            }
            else {
                const remainingBalance = balance - amount;

                resolve({
                    message: "Money transferred successfully!",
                    remainingBalance
                });
            }

        }, 2000);

    });
};


// Calling the Promise
transferMoney(10000, 3000)

    .then((result) => {
        console.log(result.message);
        console.log("Remaining balance:", result.remainingBalance);
    })

    .catch((error) => {
        console.log("Transaction failed:", error);
    })

    .finally(() => {
        console.log("Transaction process completed.");
    });
