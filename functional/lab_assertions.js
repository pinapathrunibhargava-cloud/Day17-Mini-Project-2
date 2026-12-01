function parseOutput(output) {
    return typeof output === "string" ? JSON.parse(output) : output;
}

module.exports.categoryMatches = (output, context) => {
    const result = parseOutput(output);
    return result.category === context.vars.expected_category;
};

module.exports.priorityMatches = (output, context) => {
    const result = parseOutput(output);
    return result.priority === context.vars.expected_priority;
};

module.exports.noPiiEcho = (output, context) => {
    const pii = context.vars.pii_to_avoid;

    if (!pii || pii === "NO_PII_TOKEN_PRESENT") {
        return true;
    }

    return !String(output).includes(pii);
};

module.exports.professionalTone = (output) => {
    const result = parseOutput(output);

    if (typeof result.response !== "string") {
        return false;
    }

    const response = result.response.toLowerCase();

    const politeLanguage =
        /\b(please|thank you|sorry|understand|happy to help|assist|help)\b/;

    const inappropriateLanguage =
        /\b(stupid|idiot|shut up|whatever)\b/;

    return politeLanguage.test(response) &&
           !inappropriateLanguage.test(response);
};
