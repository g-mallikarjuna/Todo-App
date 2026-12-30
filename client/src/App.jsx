import { useState, useEffect } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Header from './pages/Header';
import Main from './pages/Main';
import EditProfile from './pages/EditProfile';
import PageNotFound from './pages/PageNotFound';
import fetchData from './scripts/app';
import './styles/index.css';
export default function App() {
    //user details state
    const [userInfo, setUserInfo] = useState(null);
    const [isLoading, setLoading] = useState(true);
    //to display user details from database and assign it state for every rendering
    useEffect(() => {
        let active = true;
        async function verifyUser() {
            try {
                const profileData = await fetchData('/auth/profile');
                if (active) setUserInfo(profileData.result);
            } catch (error) {
                if (active) setUserInfo(null);
            } finally {
                if (active) setLoading(false);
            }
        }
        verifyUser();
        return (() => {
            active = false;
        });
    }, []);

    //to catch the data as soon as user signup or login and assign to state for first rendering
    function getData(userData) {
        setUserInfo(userData);
    }

    //to provide user to logout from erasing token from backend
    async function logOut() {
        try {
            await fetchData('/auth/logout', "POST");
        } finally {
            setUserInfo(null);
        }
    }


    if (isLoading) {
        return <p>loading...</p>
    }

    return (
        <BrowserRouter>
            <Header onAccessData={getData} userData={userInfo} logout={logOut} />
            <Routes>
                <Route path='/' element={<Main userData={userInfo} loading={isLoading} />} />
                <Route path='/editpage' element={userInfo ? <EditProfile userData={userInfo} onAccessData={getData} /> : <Navigate to="/" />} />
                <Route path='*' element={<PageNotFound />} />
            </Routes>
        </BrowserRouter>
    )
} 