
// Day 5: Log Validation System

// Sample application logs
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
        service: "",
        level: "WARNING",
        message: "Service name is missing"
    }
];

// Function to validate a log
function validateLog(log) {

    if (!log.service) {
        throw new Error("Service name is required");
    }

    if (!log.level) {
        throw new Error("Log level is required");
    }

    if (!log.message) {
        throw new Error("Log message is required");
    }

    return true;
}

// Process all logs
function processLogs() {

    console.log("\nSTARTING LOG VALIDATION");

    logs.forEach(log => {

        try {

            validateLog(log);

            console.log(
                `Log ${log.id}: Valid - ${log.service}`
            );

        } catch (error) {

            console.log(
                `Log ${log.id}: Invalid - ${error.message}`
            );

        }

    });

    console.log("\nLOG VALIDATION COMPLETED");
}

// Execute program
processLogs();
