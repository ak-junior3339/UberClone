import React from 'react'
import { useContext,useEffect,useState } from 'react'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const UserProtectWrapper = ({children}) => {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(true)
    const { user, setUser } = useContext(UserDataContext)

    useEffect(() => {
        if (!token) {
            navigate('/login')
        }
    }, [token])

    const response = axios.get(`${import.meta.env.VITE_BACKEND_URL}/user/profile`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then((response) => {
        if (response.status === 200) {
            const data = response.data;
            setIsLoading(false);
            setUser(data.user);
        }
    })
    .catch(error => {
        console.error('Error fetching user profile:', error);
        localStorage.removeItem('token');
        navigate('/login');
    });

    if (isLoading) {
        return <div>Loading...</div>
    }

  return (
    <>
        {children}
    </>
  )
}

export default UserProtectWrapper