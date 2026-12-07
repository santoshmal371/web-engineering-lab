function calculateBill(amount, tipPercent = 15, people) {
    if (typeof amount !== "number" || amount <= 0) {
        throw new Error("Amount must be a positive number");
    }

    if (typeof tipPercent !== "number") {
        throw new Error("Tip percent must be a number");
    }

    if (typeof people !== "number" || people <= 0) {
        throw new Error("People must be greater than 0");
    }

    const tip = amount * (tipPercent / 100);
    const total = amount + tip;
    const perPerson = total / people;

    return {
        amount,
        tipPercent,
        tip,
        total,
        people,
        perPerson
    };
}

function formatBill(result) {
    return `Bill Amount: ${result.amount}
Tip (${result.tipPercent}%): ${result.tip.toFixed(2)}
Total: ${result.total.toFixed(2)}
People: ${result.people}
Per Person: ${result.perPerson.toFixed(2)}`;
}

console.log(formatBill(calculateBill(2400, 10, 3)));

try {
    calculateBill(2400, "10", 3);
} catch (error) {
    console.log("Error:", error.message);
}

try {
    calculateBill(2400, 10, 0);
} catch (error) {
    console.log("Error:", error.message);
}

console.log(formatBill(calculateBill(1000, undefined, 2)));
