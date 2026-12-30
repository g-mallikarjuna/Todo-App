import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { connection } from '../database/db.js';
import { sendErrorResponse, sendResponse, validateInputTypes } from './authValidation.js';



//jwt waistband
const createAuthAccess = (res, userId, tokenId) => {
    const token = jwt.sign(
        { user_id: userId, tokenId: tokenId },
        process.env.JWT_SECRET_KEY,
        { expiresIn: '3d' }
    );
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
        maxAge: 3 * 24 * 60 * 60 * 1000
    })
}

//remove token
const removeToken = (res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: 'lax',
        secure: false
    });
}

//for user profile
const getCurrentUser = async (req, res) => {

    try {
        const [user] = await connection.query(
            'SELECT  username, email FROM users WHERE user_id = ?',
            [req.user_id]
        );

        if (user.length === 0) {
            return sendErrorResponse(res, 404, false, 'User not found');
        }

        return sendResponse(res, 200, true, 'Profile fetched', user[0]);
    } catch (error) {
        console.error(error);
        return sendErrorResponse(res, 500, false, 'Internal server error');
    }
}

//signup
const signup = async (req, res) => {
    try {
        const { error, username, email } = validateInputTypes(req.body, true);
        if (error) {
            return sendErrorResponse(res, 400, false, error);
        }
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const values = [username, email, hashedPassword];
        const [insertUser] = await connection.query(`INSERT INTO users(username,email, password) VALUES(?)`, [values]);
        createAuthAccess(res, insertUser.insertId, 0);
        sendResponse(res, 201, true, 'successfully user created', { username: username, email: email });
    } catch (error) {
        console.error(error);
        if (error.code === 'ER_DUP_ENTRY') {
            return sendErrorResponse(res, 409, false, 'username or email already exists');
        }
        sendErrorResponse(res, 500, false, 'Internal server error');
    }
}
//login
const login = async (req, res) => {
    try {
        const { error, username } = validateInputTypes(req.body);
        if (error) {
            return sendErrorResponse(res, 400, false, error);
        }
        const [user] = await connection.query('SELECT * FROM users WHERE username = ?', [username]);
        if (user.length === 0) {
            return sendErrorResponse(res, 401, false, 'username or password are incorrect');
        }
        const isMatch = await bcrypt.compare(req.body.password, user[0].password);
        if (!isMatch) {
            return sendErrorResponse(res, 401, false, 'username or password are incorrect');
        }
        const { password: _, user_id: id,token_id:tokenId ,...singleUser } = user[0];
        createAuthAccess(res, user[0].user_id, user[0].token_id);
        sendResponse(res, 200, true, 'successfully logged in', singleUser);
       

    } catch (error) {
        console.error(error);
        sendErrorResponse(res, 500, false, 'Internal server error');
    }
}

//edit profile
const editprofile = async (req, res) => {
    try {
        const { error, username, email } = req.body.password ? validateInputTypes(req.body, true, true) : validateInputTypes(req.body, true)
        if (error) {
            return sendErrorResponse(res, 400, false, error);
        }

        if (req.body.password?.length > 0) {
            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            await connection.query('UPDATE users SET username= ?, email = ?, password = ? WHERE user_id = ?', [username, email, hashedPassword, req.user_id]);
        } else {
            await connection.query('UPDATE users SET username= ?, email = ? WHERE user_id = ?', [username, email, req.user_id]);
        }
        sendResponse(res, 200, true, 'successfully updated', { username: username, email: email });
    } catch (error) {
        console.error(error);
        if (error.code === 'ER_DUP_ENTRY') {
            return sendErrorResponse(res, 409, false, 'username or email already exists');
        }
        sendErrorResponse(res, 500, false, 'Internal server error');
    }
}

//logout
const logout = async (req, res) => {
    await connection.query('UPDATE users SET token_id = ? WHERE user_id = ?', [req.token_id + 1, req.user_id]);
    removeToken(res);
    return sendResponse(res, 200, true, 'Logged out successfully')
}

const deleteaccount = async (req, res) => {
    try {
        await connection.query('DELETE FROM users WHERE user_id = ?', [req.user_id]);
        removeToken(res);
        sendResponse(res, 200, true,'Account deleted sucessfully');
    } catch (error) {
        console.error(error);
        sendErrorResponse(res, 500, false, 'Internal server error');
    }
}

export { signup, login, logout, getCurrentUser, editprofile, deleteaccount };