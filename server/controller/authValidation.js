function sendErrorResponse(res, code, status, message) {
    res.status(code).json({ 'status': status, 'message': message });
}

function sendResponse(res, code, status, message, result) {
    res.status(code).json({ 'status': status, 'message': message, 'result': result });
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateInputTypes({ username, password, email }, signup = false, edit = false) {
    if (typeof username !== 'string' || (edit && typeof password !== 'string')) {
        return { error: 'input types are invalid' };
    }
    if (signup && typeof email !== 'string') {
        return { error: 'input types are invalid' };
    }

    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = signup ? email.trim().toLowerCase() : undefined;
    const userReg = /^[a-zA-Z0-9_]{5,50}$/;
    if (cleanUsername === "" || (edit && password === "") || (signup && cleanEmail === "")) {
        return { error: 'input fields are empty' };
    } else if (!userReg.test(cleanUsername)) {
        return { error: 'username contains only letters, numbers and underscore(_)' };
    } else if ((signup && !validateEmail(cleanEmail))) {
        return { error: 'email format is incorrect' };
    }

    return { error: null, username: cleanUsername, email: cleanEmail };
}

export { sendErrorResponse, sendResponse, validateInputTypes };