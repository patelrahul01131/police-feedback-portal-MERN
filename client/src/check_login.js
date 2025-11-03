import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie';
import axios from 'axios'

function Check_login(){

    const navigate = useNavigate();

    const [values, setValues] = useState({
        email:Cookies.get("email"),
        password:Cookies.get("password"),
    })

    useEffect(()=>{
        axios.post('http://localhost:1131/login',values)
        .then(res => {
            if(res.data.Login){
                // navigate('/dashboard')
            }else{
                Cookies.remove("email")
                Cookies.remove("password")
                navigate('/login')
            }
        })
        .catch(err => console.log("error in read"))
    },[])

    return(
        <>
        </>
    )

}

export default Check_login