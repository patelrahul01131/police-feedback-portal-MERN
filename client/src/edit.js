import React, { useEffect,useState } from 'react'
import { Link, useLocation, useNavigate} from "react-router-dom";
import axios from 'axios'
import './thankyou.css';

function Edit(){

  const navigate = useNavigate();

  const location = useLocation();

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

    return(
    <>
        <div className='upper'>
      <img src="/Gujarat_Police_Logo.png" />
      <h5> PoliceStation FeedBack Portal</h5>
    </div><hr></hr>
        <div className='sec_title'>
        <h4>Please Edit Your Detalis Which You Want To Edit</h4>
        <p>Click On Submit After Edit Details</p>
        </div>
        <div className='form'>

          <div className='form_innr'>
          <label>Name</label>
          <input value={values.name} onChange={e=>setValues({...values, name: e.target.value})}></input>
          </div>

          <div className='form_innr'>
          <label>Email</label>
          <input type='email' value={values.email} onChange={e=>setValues({...values, email: e.target.value})}></input>
          </div>

          <div className='form_innr'>
          <label>Officer Name</label>
          <input value={values.officer_name} onChange={e=>setValues({...values, officer_name: e.target.value})}></input>
          </div>

          <div className='form_innr'>
          <label>How Did You Come To PoliceStation</label>
          {/* <input value={values.how_come} onChange={e=>setValues({...values, how_come: e.target.value})}></input> */}
          <select name="how_come" id="how_come" value={values.how_come}>
            <option value="Neighbour / local leader">Neighbour / local leader</option>
            <option value="parent / gardian / sibling">parent / gardian / sibling</option>
            <option value="on your own">on your own</option>
            <option value="through a person known to a police officer">through a person known to a police officer</option>
          </select>
          </div>

          <div className='form_innr'>
          <label>Howmuch Time You Have To Wait To Meet Officer</label>
          {/* <input value={values.how_time} onChange={e=>setValues({...values, how_time: e.target.value})}></input> */}
          <select name="how_time" id="how_time" value={values.how_time}>
            <option value="15 minutes">15 minutes</option>
            <option value="More then 15 minutes">More then 15 minutes</option>
            <option value="10 minutes">10 minutes</option>
            <option value="immediatly">immediatly</option>
          </select>
          </div>

          <div className='form_innr'>
          <label>Problem</label>
          {/* <input value={values.what_problem} onChange={e=>setValues({...values, what_problem: e.target.value})}></input> */}
          <select name="what_problem" id="what_problem" value={values.what_problem}>
            <option value="Harassment / Humiliation">Harassment / Humiliation</option>
            <option value="theft (mobile/vehicle/electronic device)">theft (mobile/vehicle/electronic device)</option>
            <option value="internal / external Conflicts">internal / external Conflicts</option>
            <option value="other">other</option>
          </select>
          </div>

          <div className='form_innr'>
          <label>Rating</label>
          {/* <input type='number' value={values.rating} list="rating" onChange={e=>setValues({...values, rating: e.target.value})}></input>   */}
          <select name="rating" id="rating" value={values.rating}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          </div><br></br>

          <div className='form_innr_btn'>
            <button>Edit</button>
          </div><br></br>

        </div>
    </>
    )

}

export default Edit;