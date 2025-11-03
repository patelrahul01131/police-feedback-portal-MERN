import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie';
import axios from 'axios'
import './login.css';

function Login(){

  const [values, setValues] = useState({
        email:'',
        password:'',
  })
  const [Cokvalues, setCokvalues] = useState({
        email:Cookies.get("email"),
        password:Cookies.get("password"),
  })

  useEffect(()=>{

    const session_id = Math.random().toString(36).slice(2) + Math.random().toString(36).toUpperCase().slice(2);
    setValues({...values, session: session_id})

  },[])
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const navigate = useNavigate()

  
  useEffect(()=>{

  if(Cookies.get("email") && Cookies.get("password")){
      axios.post('http://localhost:1131/login',Cokvalues)
      .then(res => {
          if(res.data.Login){
              navigate('/dashboard')
          }else{
              // navigate('/login')
          //   setPasswordError('Invalid Email Or Password')
          }
      })
      .catch(err => console.log("error in read"))

  }

  },[])

  const onButtonClick = () => {
    // Set initial error values to empty
    setEmailError('')
    setPasswordError('')
  
    // Check if the user has entered both fields correctly
    if ('' === values.email) {
      setEmailError('Please enter your email')
      return
    }
  
    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(values.email)) {
      setEmailError('Please enter a valid email')
      return
    }
  
    if ('' === values.password) {
      setPasswordError('Please enter a password')
      return
    }
  
    if (values.password.length < 7) {
      setPasswordError('The password must be 8 characters or longer')
      return
    }
    axios.post('http://localhost:1131/login',values)
        .then(res => {
            if(res.data.Login){
              Cookies.set('email', values.email);
              Cookies.set('password', values.password);
                navigate('/dashboard')
            }else{
              setPasswordError('Invalid Email Or Password')
            }
        })
        .catch(err => console.log("error in read"))
  }

    return(
        <div className={'mainContainer'}>
        <div className={'titleContainer'}>
          <div>Login</div>
        </div>
        <br />
        <div className={'inputContainer'}>
          <input
            placeholder="Enter your email here"
            onChange={e=>setValues({...values, email: e.target.value})}
            className={'inputBox'}
          />
          <label className="errorLabel">{emailError}</label>
        </div>
        <br />
        <div className={'inputContainer'}>
          <input
            placeholder="Enter your password here"
            onChange={e=>setValues({...values, password: e.target.value})}
            className={'inputBox'}
          />
          <label className="errorLabel">{passwordError}</label>
        </div>
        <br />
        <div className={'inputContainer'}>
          <input className={'inputButton'} type="button" onClick={onButtonClick} value={'Log in'} />
        </div>
      </div>
    )

}

export default Login