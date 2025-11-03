import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie';
import axios from 'axios'
import Check_login from './check_login';

function Old_data_tranfer(){

    var date = new Date();

    const current_date = date.toLocaleDateString();

    date.setDate(date.getDate() - 30);

    const thirty_days = date.toLocaleDateString();

    return(
        <>
        </>
    )

}

export default Old_data_tranfer