import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams} from "react-router-dom";
import Cookies from 'js-cookie';

function Logout(){

    const navigate = useNavigate();

    useEffect(()=>{

        Cookies.remove("email")
        Cookies.remove("password")
    
        navigate('/login')

    },[])

    return(
        <>
        </>
    )

}

export default Logout