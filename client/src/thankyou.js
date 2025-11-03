import React, { useEffect,useState } from 'react'
import axios from 'axios'
import { Link,useLocation,useNavigate, useParams} from "react-router-dom";
import './thankyou.css';

function Thankyou(){

    const location = useLocation();

    const navigate = useNavigate();

    const [values,setValues] = useState({
      name:location.state.val1.name,
      email:location.state.val1.email,
      city:location.state.val1.city,
      how_come:location.state.val1.how_come,
      what_problem:location.state.val1.what_problem,
      problem:location.state.val1.problem,
      how_time:location.state.val1.how_time,
      officer_name:location.state.val1.officer_name,
      rating:location.state.val1.rating,
    });

  //   useEffect(()=>{

  //   axios.post('http://localhost:1131/insert',values)
  //   .then(res=> {
  //     console.log(location.state.val)
  //   })
  //   .catch(err => console.log(err))

  // },[])

  function home(){
    navigate('/')
  }

  function edit(){
    navigate(`/edit`,{state:{val1:values}})
  }

    return(
    <>
    <div className='upper'>
      <img src="/Gujarat_Police_Logo.png" />
      <h5>{location.state.val1.city} PoliceStation FeedBack Portal</h5>
    </div><hr></hr>
        <div className='sec_title'>
        <h4>ThankYou For Giving FeedBack To {location.state.val1.city} PoliceStation</h4>
        <p>Please Verify Your Details</p>
        </div>
        <div className='form'>

          <div className='form_innr'>
          <label>Name</label>
          <input readOnly value={location.state.val1.name}></input>
          </div>

          <div className='form_innr'>
          <label>Email</label>
          <input readOnly value={location.state.val1.email}></input>
          </div>

          <div className='form_innr'>
          <label>Officer Name</label>
          <input readOnly value={location.state.val1.officer_name}></input>
          </div>

          <div className='form_innr'>
          <label>How Did You Come To PoliceStation</label>
          <input readOnly value={location.state.val1.how_come}></input>
          </div>

          <div className='form_innr'>
          <label>Howmuch Time You Have To Wait To Meet Officer</label>
          <input readOnly value={location.state.val1.how_time}></input>
          </div>

          <div className='form_innr'>
          <label>Problem</label>
          <input readOnly value={location.state.val1.what_problem}></input>
          </div>

          <div className='form_innr'>
          <label>Rating</label>
          <input readOnly value={location.state.val1.rating}></input>
          </div><br></br>

          <div className='form_innr_btn'>
            <button onClick={edit}>Edit</button>
            <button onClick={home}>Confirm Submit</button>
          </div><br></br>

        </div>
    </>
    )
}

export default Thankyou