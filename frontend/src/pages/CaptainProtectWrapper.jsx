// captain protect wrapper
import React from 'react'
import { useContext,useEffect,useState } from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../context/CaptainContext'

const CaptainProtectWrapper = ({children}) => {

    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { captain, setCaptain } = useContext(CaptainDataContext)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (!token) {
            navigate('/captain-login')
        }
    }, [token])

    const response = axios.get(`${import.meta.env.VITE_BACKEND_URL}/captain/profile`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then((response) => {
        if (response.status === 200) {
            const data = response.data;
            setIsLoading(false);
            setCaptain(data.captain);
        }
    })
    .catch((error) => {
        console.error('Error fetching captain profile:', error);
        localStorage.removeItem('token');
        navigate('/captain-login');
    })

    if (isLoading) {
        return <div>Loading...</div>
    }


  return (
    <>
        {children}
    </>
  )
}

export default CaptainProtectWrapper