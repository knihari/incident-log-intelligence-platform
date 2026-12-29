
// Day 3: Advanced JavaScript Log Analyzer

// 1. Application logs
const logs = [
    {
        id: 1,
        service: "Payment Service",
        level: "ERROR",
        message: "Database connection failed"
    },
    {
        id: 2,
        service: "User Service",
        level: "INFO",
        message: "User logged in successfully"
    },
    {
        id: 3,
        service: "Order Service",
        level: "ERROR",
        message: "Order processing failed"
    },
    {
        id: 4,
        service: "Payment Service",
        level: "WARNING",
        message: "Payment response is slow"
    },
    {
        id: 5,
        service: "User Service",
        level: "ERROR",
        message: "Authentication failed"
    },
    {
        id: 6,
        service: "Order Service",
        level: "INFO",
        message: "Order created successfully"
    }
];

// 2. Display all logs using forEach()
console.log("\nALL APPLICATION LOGS:");

logs.forEach(log => {
    console.log(`${log.id}. ${log.service} - ${log.level}`);
});

// 3. Extract ERROR logs using filter()
const errorLogs = logs.filter(log => log.level === "ERROR");

console.log("\nERROR LOGS:");
console.log(errorLogs);

// 4. Count logs by severity using reduce()
const severityCount = logs.reduce((result, log) => {
    result[log.level] = (result[log.level] || 0) + 1;
    return result;
}, {});

console.log("\nSEVERITY SUMMARY:");
console.log(severityCount);

// 5. Extract service names using map()
const services = logs.map(({ service }) => service);

console.log("\nSERVICE NAMES:");
console.log(services);

// 6. Search for a particular service using find()
const paymentLog = logs.find(
    ({ service }) => service === "Payment Service"
);

console.log("\nFIRST PAYMENT SERVICE LOG:");
console.log(paymentLog);

// 7. Simulate an asynchronous operation
function fetchLogs() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(logs);
        }, 2000);
    });
}

// 8. Use async/await
async function analyzeLogs() {
    try {
        console.log("\nFetching logs...");

        const receivedLogs = await fetchLogs();

        console.log("Logs fetched successfully!");
        console.log("Total logs received:", receivedLogs.length);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

analyzeLogs();
