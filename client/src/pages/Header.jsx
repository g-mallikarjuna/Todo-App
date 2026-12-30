import { useState, useContext, createContext } from "react";
import { useNavigate, Link } from 'react-router-dom';
import fetchData from "../scripts/app";
import Form from "./Form";
import logo from '../assets/logo.webp'
const context = createContext();

//header which contains logo and authentication
export default function Header({ onAccessData, userData, logout }) {
    return (
        <header className="header-container">
            <Link to={'/'}><img src={logo} alt="logo" width={45} /></Link>
            {userData ? <context.Provider value={{ onAccessData, userData, logout }}>
                <Profile />
            </context.Provider> :
                <context.Provider value={onAccessData}>
                    <UserRegister />
                </context.Provider>}
        </header>
    )
}

//user signup or login choice
function UserRegister() {
    const [userForm, setForm] = useState(false);
    const [accesstype, setType] = useState(null);
    return (
        <section className="register-container">
            <span className="auth-class" onClick={() => { setForm(true); setType((prev) => prev = 'signup') }}>register</span>
            |
            <span className="auth-class" onClick={() => { setForm(true); setType((prev) => prev = 'login') }}>login</span>
            {userForm && <Authentication type={accesstype} closeForm={setForm} />}
            {userForm && <div className="dark-background" onClick={() => { setForm(false); setType(null) }}></div>}
        </section>
    )
}

//user registering or login
function Authentication({ type, closeForm }) {
    const navigate = useNavigate();
    const onAccessData = useContext(context);
    const [showPassword, setPassword] = useState(true);
    const [error, setError] = useState(null);
    const [userInfo, setInput] = useState(() => {
        return type === 'signup' ? { username: '', password: '', email: '' } : { username: '', password: '' }
    })

    function handleInputs(e) {
        const { name, value } = e.target;
        setInput((prev) => {
            return { ...prev, [name]: value };
        })
    }

    async function handleDataSubmit(e) {
        e.preventDefault();
        setError(null)
        const endpoint = type === 'signup' ? '/auth/signup' : '/auth/login';
        try {
            const result = await fetchData(endpoint, 'POST', userInfo);
            onAccessData(result.result);
            closeForm(false);
            navigate('/');
        } catch (error) {
            console.error(error);
            setError(error.message);
        }

    }

    return (
        <form onSubmit={(e) => handleDataSubmit(e)}>
            <h1>{type}</h1>
            <Form type="text" id="username" name="username" placeholder="username *" minLength={5} maxLength={30} required={true} value={userInfo.username} onChange={handleInputs} />
            {type === 'signup' &&
                <Form type="email" id="email" name="email" placeholder="email *" maxLength={50} required={true} value={userInfo.email} onChange={handleInputs} />
            }

            <div className="password-field">
                <div> <Form type={showPassword ? 'password' : 'text'} id="password" name="password" placeholder="password *" minLength={8} maxLength={72} required={true} value={userInfo.password} onChange={handleInputs} /></div>
                <i className={showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'} onClick={() => setPassword(!showPassword)}></i>
            </div>
            <p className="error-container">{error}</p>
            <button type="submit">{type}</button>
            <span>*Terms and conditions are applied</span>
        </form>

    )
}

//user profile display after signup or login
function Profile() {

    const [showProfile, setProfile] = useState(false);
    return (
        <section>
            <div className="account-profile"><i className="fa-solid fa-circle-user" onClick={() => setProfile(!showProfile)}></i></div>
            {showProfile && <ShowProfileDetails show={() => setProfile(false)} />}
            {showProfile && <div className={'dark-background'} onClick={() => setProfile(false)}></div>}
        </section>
    )
}


//displaying user details
function ShowProfileDetails({ show }) {
    const navigate = useNavigate();
    const { onAccessData, userData, logout } = useContext(context);
    const [error, setError] = useState(null);

    async function deleteAccount() {
        try {
            setError(null);
            await fetchData('/auth/deleteaccount', 'DELETE');
            onAccessData(null);
            navigate('/');
        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    }
    return (
        <section className="showProfile">
            <p>username: {userData.username}</p>
            <p>email: {userData.email}</p>
            <Link to={'/editpage'} onClick={show}>edit profile</Link>
            <p className="auth-class" onClick={() => { deleteAccount(); show() }}>delete account</p>
            <p className="auth-class" onClick={logout}>logout</p>
            <p>{error}</p>
        </section>
    )
}