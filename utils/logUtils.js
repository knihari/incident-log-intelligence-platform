
 // Day 4: Log Utility Module

// Get all ERROR logs
function getErrorLogs(logs) {
    return logs.filter(log => log.level === "ERROR");
}

// Count ERROR logs
function countErrors(logs) {
    return getErrorLogs(logs).length;
}

// Find logs by service name
function findServiceLogs(logs, serviceName) {
    return logs.filter(log => log.service === serviceName);
}

// Export functions
module.exports = {
    getErrorLogs,
    countErrors,
    findServiceLogs
};
