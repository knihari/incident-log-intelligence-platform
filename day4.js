
 // Day 4: Modular Log Analyzer

// Import JSON data
const logs = require("./logs.json");

// Import utility functions
const logUtils = require("./utils/logUtils");

// Display all logs
console.log("\nALL APPLICATION LOGS:");

logs.forEach(log => {
    console.log(log.id, log.service, log.level, log.message);
});

// Get ERROR logs
const errors = logUtils.getErrorLogs(logs);

console.log("\nERROR LOGS:");
console.log(errors);

// Count ERROR logs
const totalErrors = logUtils.countErrors(logs);

console.log("\nTOTAL ERRORS:");
console.log(totalErrors);

// Search Payment Service logs
const paymentLogs = logUtils.findServiceLogs(
    logs,
    "Payment Service"
);

console.log("\nPAYMENT SERVICE LOGS:");
console.log(paymentLogs);

// Convert an object into JSON
const jsonData = JSON.stringify(errors, null, 2);

console.log("\nJSON OUTPUT:");
console.log(jsonData);

// Convert JSON string back into an object
const convertedLogs = JSON.parse(jsonData);

console.log("\nCONVERTED LOG COUNT:");
console.log(convertedLogs.length);
