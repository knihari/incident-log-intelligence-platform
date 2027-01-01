
// Day 6: Mini Incident Detection System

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
        service: "Payment Service",
        level: "ERROR",
        message: "Payment processing failed"
    },
    {
        id: 3,
        service: "User Service",
        level: "INFO",
        message: "User logged in"
    },
    {
        id: 4,
        service: "Order Service",
        level: "ERROR",
        message: "Order processing failed"
    },
    {
        id: 5,
        service: "Payment Service",
        level: "WARNING",
        message: "Payment response is slow"
    },
    {
        id: 6,
        service: "User Service",
        level: "ERROR",
        message: "Authentication failed"
    },
    {
        id: 7,
        service: "Order Service",
        level: "ERROR",
        message: "Order database timeout"
    }
];

// 2. Validate logs
function validateLog(log) {
    if (!log.service || !log.level || !log.message) {
        return false;
    }

    const validLevels = ["ERROR", "INFO", "WARNING"];

    return validLevels.includes(log.level);
}

// 3. Get valid logs
const validLogs = logs.filter(validateLog);

// 4. Get error logs
const errorLogs = validLogs.filter(
    log => log.level === "ERROR"
);

// 5. Count errors by service
const errorCount = errorLogs.reduce((result, log) => {
    result[log.service] = (result[log.service] || 0) + 1;

    return result;
}, {});

// 6. Detect possible incidents
const possibleIncidents = Object.entries(errorCount)
    .filter(([service, count]) => count >= 2)
    .map(([service, count]) => ({
        service,
        errorCount: count,
        status: "OPEN"
    }));

// 7. Display application logs
console.log("\n===== APPLICATION LOGS =====");

validLogs.forEach(log => {
    console.log(
        `${log.id} | ${log.service} | ${log.level} | ${log.message}`
    );
});

// 8. Display error summary
console.log("\n===== ERROR SUMMARY =====");
console.log("Total logs:", logs.length);
console.log("Valid logs:", validLogs.length);
console.log("Error logs:", errorLogs.length);

// 9. Display errors by service
console.log("\n===== ERRORS BY SERVICE =====");
console.log(errorCount);

// 10. Display possible incidents
console.log("\n===== POSSIBLE INCIDENTS =====");

if (possibleIncidents.length === 0) {
    console.log("No possible incidents detected.");
} else {
    possibleIncidents.forEach(incident => {
        console.log(
            `${incident.service}: ${incident.errorCount} errors - ${incident.status}`
        );
    });
}

// 11. Simulate asynchronous processing
function processLogs() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Log processing completed successfully!");
        }, 2000);
    });
}

async function main() {
    try {
        console.log("\nProcessing logs...");

        const result = await processLogs();

        console.log(result);

    } catch (error) {
        console.log("Processing failed:", error.message);
    }
}

main();
