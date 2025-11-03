import React, { useEffect,useState } from 'react'
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from 'axios'
import './form.css';

function Form1() {

const navigate = useNavigate();

const {city_name} = useParams();

  const [city,setCity] = useState([])

  const [select,setSelect] = useState([])

  useEffect(()=>{
    axios.get('http://localhost:1131/city')
    .then(res => {
        console.log(res.data);
        setCity(res.data);
    })
    .catch(err => console.log("error in read"))
},[])

function random(){

  document.getElementById('inp2').style.border = '2px solid black';

  setTimeout(() => {

      document.getElementById('otp_cont').classList.add("show-img");

  }, 100);

  var num = Math.floor(Math.random() * 50);
  var num1 = Math.floor(Math.random() * 50);

  var sum = num+num1;

  document.getElementById('inp1').value = num+'+'+num1;

}

function take(){

  document.getElementById('btn').style.display = 'flex';
  document.getElementById('otp_cont').style.display = 'flex';

  random();

}

function check(){
            
  let capcha_val = document.getElementById('inp2').value;
  let real_capcha_val = document.getElementById('inp1').value;

  let b = eval(real_capcha_val);

  if(capcha_val==b){

    navigate(`/form`,{state:{sel_val:select}})

  }else{

      document.getElementById('inp2').style.border = '2px solid red';

  }

  }

  const handleSubmit = (e) =>{
    e.preventDefault();
  }

  return (
    <div className="main_cont">

        <img src="/Gujarat_Police_Logo.png" />

        <h2>Welcome To GPF</h2>
        <h3>Gujrat Police Feedback Management System</h3><br></br>

        <select name="select" id="select" onChange={e=>{

          setSelect(e.target.value);
          take()
          
          }}>
              <option value=""disabled>Please Select Your Nearest Police Station</option>
                {city.map(opt=><option>{opt.name}</option>)}
        </select>

        <div className='otp_cont' id='otp_cont'>
          <input type='text' id='inp1' readOnly></input>
          <input type='number' id='inp2' required placeholder="Enter The Sum Of Values"></input>
        </div>

        <div class="btn" id="btn">
        <button id='sub_btn' name="submit" type="submit" onClick={check}>Give Feedback</button>
        {/* <button>View Dashboard</button> */}
        </div>

    </div>
  );
}

export default Form1;
