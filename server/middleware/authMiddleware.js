import { sendErrorResponse } from '../controller/authValidation.js';
import { connection } from '../database/db.js';
import jwt from 'jsonwebtoken';
export default async function verifyUser(req, res, next) {
    const token = req.cookies?.token;
    if (!token) return sendErrorResponse(res, 401, false, 'Not authorized');
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        const [rows] = await connection.query('SELECT user_id, token_id FROM users WHERE user_id = ?', [decoded.user_id]);
        if (!rows.length || rows[0].token_id !== decoded.tokenId) {
            return sendErrorResponse(res, 401, false, 'session expired, log in again');
        }
        req.user_id = decoded.user_id;
        req.token_id = decoded.tokenId;
        next();
    } catch (error) {
        return sendErrorResponse(res, 401, false, 'Not authorized');
    }
}
