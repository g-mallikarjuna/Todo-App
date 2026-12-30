import { useState, useEffect } from "react";
import Form from "./Form"
import fetchData from "../scripts/app";
import { useNavigate } from 'react-router-dom';
export default function EditProfile({ userData, onAccessData }) {
    const navigate = useNavigate();
    const [showPassword, setPassword] = useState(true);
    const [error, setError] = useState(null);
    const [editedData, setData] = useState(
        {
            ...userData,
            password: ''
        }
    );
    useEffect(() => {
        const previousTitle = document.title;
        document.title = 'editpage';
        return (() => {
            document.title = previousTitle;
        })
    }, [])

    function handleChange(e) {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    }

    async function handleData(e) {
        e.preventDefault();
        try {
            const result = await fetchData('/auth/editprofile', 'PUT', editedData);
            onAccessData(result.result);
            navigate('/');
        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    }
    return (
        <form onSubmit={(e) => handleData(e)}>
            <Form name='username' type="text" minLength={5} maxLength={30} placeholder={'edit username *'} required={true} value={editedData.username} onChange={handleChange} />
            <Form name='email' type="email" maxLength={50} placeholder={'edit email *'} required={true} value={editedData.email} onChange={handleChange} />
            <label htmlFor="password">password</label>
            <div className="password-field">
                <input type={showPassword ? 'password' : 'text'} id="password" name="password" placeholder="password *" minLength={8} maxLength={72} value={editedData.password} onChange={handleChange} />
                <i className={showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'} onClick={() => setPassword(!showPassword)}></i>
            </div>
            <p className="error-container">{error}</p>
            <button type="submit">save</button>
        </form>
    )
}