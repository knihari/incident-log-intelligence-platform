function countErrors(totalErrors) {
    return totalErrors;
}
// Day 2: JavaScript Fundamentals
// Mini Log Analyzer

// 1. Store multiple application logs
const logs = [
    {
        id: 1,
        service: "Payment Service",
        level: "ERROR",
        message: "Database connection failed",
        statusCode: 500
    },
    {
        id: 2,
        service: "User Service",
        level: "INFO",
        message: "User logged in successfully",
        statusCode: 200
    },
    {
        id: 3,
        service: "Order Service",
        level: "ERROR",
        message: "Order processing failed",
        statusCode: 500
    },
    {
        id: 4,
        service: "Payment Service",
        level: "WARNING",
        message: "Payment response is slow",
        statusCode: 408
    },
    {
        id: 5,
        service: "User Service",
        level: "ERROR",
        message: "Authentication failed",
        statusCode: 401
    }
];

// 2. Display all logs
function displayLogs() {
    console.log("\nALL APPLICATION LOGS:");

    logs.forEach(log => {
        console.log(log.id, log.service, log.level, log.message);
    });
}

// 3. Filter only error logs
function getErrorLogs() {
    return logs.filter(log => log.level === "ERROR");
}

// 4. Count total error logs
function countErrors() {
    return getErrorLogs().length;
}

// 5. Find a log by service name
function findService(serviceName) {
    return logs.find(log => log.service === serviceName);
}

// 6. Get all service names
function getServiceNames() {
    return logs.map(log => log.service);
}

// 7. Display results
displayLogs();

console.log("\nERROR LOGS:");
console.log(getErrorLogs());

console.log("\nTOTAL ERRORS:");
console.log(countErrors());

console.log("\nSEARCH RESULT:");
console.log(findService("Payment Service"));

console.log("\nSERVICE NAMES:");
console.log(getServiceNames());


const result = countErrors(5);

console.log(result);