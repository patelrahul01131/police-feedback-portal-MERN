import React, { useEffect,useState } from 'react'
import { Link, useLocation, useNavigate, useParams} from "react-router-dom";
import axios from 'axios'
import './form.css';

function Data1(){

    const navigate = useNavigate();

    const location = useLocation();

    const param = useParams();

    const verify_code = Math.floor(Math.random()*999999);

    const [values,setValues] = useState({
        name:'',
        email:'',
        city:location.state.sel_val,
      });

    const [city,setCity] = useState([])

    useEffect(()=>{
        // axios.get('http://localhost:1131/city')
        // .then(res => {
        //     console.log(res.data);
        //     setCity(res.data);
        // })
        // .catch(err => console.log("error in read"))
    },[])

    // check parameter value

    // let true_val = 'false';

    // for(let i=0;i<city.length;i++){

    //     if(city[i].name == param.city_name){

    //         true_val = 'true';
    //         break;

    //     }else{

    //     }

    // }

    // if(true_val == 'true'){

    // }else{
    //     navigate('/logout')
    // }

    // end check parameter value

    function temp_inpt(){
        
        const config = {
            Host : "smtp.elasticemail.com",
            Username : "patelrahul3501@gmail.com",
            Password : "C3B6761A3944F95630CCB78DE7104A587068",
            Port:2525,
            To : values.email,
            From : "patelrahul3501@gmail.com",
            Subject : "E-Mail Varification From Police",
            Body : `E-Mail Verification From GujratPolice,<br> Your Otp is <h1>${verify_code}</h1><br><br><br><br>`,
            }

        if(window.Email){
            window.Email.send(config)
            // .then(() =>{
            //     alert("Email Sent")
            // })
        }

        document.getElementById('data_cont').style.display = 'none';
        document.getElementById('loader').style.display = 'block';

        setTimeout(() => {

            document.getElementById('loader').style.display = 'none';
            document.getElementById('otp_verify_cont').style.display = 'flex';
            
        }, 3000);

    }

    function check_verify_code(){

        let ent_val = document.getElementById('otp_val').value;

        if(ent_val==verify_code){

            document.getElementById('otp_val').style.border = '2px solid black';
            document.getElementById('error').style.display = 'flex';
            document.getElementById('error').innerText = 'Otp Correct';

            navigate(`/feedback`,{state:{val:values}})

        }else{

            document.getElementById('error').style.display = 'flex';
            document.getElementById('otp_val').style.border = '2px solid red';

        }

    }

    return(
    <>
    <div className="main_cont">

        <img src="/Gujarat_Police_Logo.png" /><br></br>

        <h3>Thanks for visiting {location.state.sel_val} Police Station</h3><br></br>

        <span class="loader" id='loader'></span>

        <div className='data_cont' id='data_cont'>

            <input placeholder='Name / નામ *' required onChange={e=>setValues({...values, name: e.target.value})}></input>
            <input placeholder='Email / ઈમેલ *' required onChange={e=>setValues({...values, email: e.target.value})}></input><br></br>

            <button className='sub_btn' onClick={temp_inpt}>Submit</button>

        </div>

        <div className='otp_verify_cont' id='otp_verify_cont'>
            <p className='verficarion_text'>We Sent You OTP On {values.email} Email For Verification</p>
            <input type='number' id='otp_val' required placeholder='Enter OTP Here'></input>
            <p id='error'>Please Enter Valid OTP</p>
            <button className='sub_btn_otp' onClick={check_verify_code}>Verify</button>
        </div>

    </div>
    </>
    )

}

export default Data1