import React, { useEffect,useState } from 'react'
import { Link, useLocation, useNavigate, useParams} from "react-router-dom";
import axios from 'axios'
import './feedback.css';

function Feedback1(){

    const navigate = useNavigate();

    const location = useLocation();

    const param = useParams();

    const [city,setCity] = useState([])
    const [ip,setIp] = useState([])
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    // const date = new Date();
    // let day = date.getDate();
    // let month = date.getMonth() + 1;
    // let year = date.getFullYear();
    // let currentDate = `${day}-${month}-${year}`;


    var date = new Date();

    const currentDate = date.toLocaleDateString();

    var time = date.toLocaleTimeString('en-US', { hour12: true });

    const [values,setValues] = useState({
        name:location.state.val1[0].name,
        email:location.state.val1[0].email,
        city:location.state.val1[0].city,
        how_come:location.state.val1.how_come,
        what_problem:location.state.val1.what_problem,
        problem:location.state.val1.problem,
        how_time:location.state.val1.how_time,
        officer_name:'',
        rating:'',
        ip_address:'',
        date:currentDate,
        time:time,
      });

    useEffect(()=>{
        axios.get('http://localhost:1131/city')
        .then(res => {
            console.log(res.data);
            setCity(res.data);
        })
        .catch(err => console.log("error in read"))

        fetch('https://api.ipify.org?format=json')
        .then(response => response.json())
        .then(data => {
            setValues({...values, ip_address: data.ip})
        })
        .catch(error => {
            console.log('Error:', error);
        });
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

    function insert(){

        if(rating==0){

            document.getElementById('error').style.display = 'block';

        }else{

            axios.post('http://localhost:1131/insert',values)
            .then(res=> {
              
            })
            .catch(err => console.log(err))

          navigate('/thankyou',{state:{val1:values}})

        }

    }

    return(
        <>
        <div className='upper'>
                <img src="/Gujarat_Police_Logo.png" />
                <h5>{location.state.val1[0].city} PoliceStation FeedBack Portal</h5>
        </div>
        <hr></hr>
            <div className='off_cont'>
                
            <p>Name of the officer you intracted ? </p>
            <input required onChange={e=>setValues({...values, officer_name: e.target.value})}></input><br></br>

            <p>Give Us a Rating</p>


            <div className="star-rating">
            {[...Array(5)].map((star, index) => {
                index += 1;
        return (
          <button
            type="button"
            key={index}
            className={index <= (hover || rating) ? "on" : "off"}
            onClick={() => {
              setRating(index)
              setValues({...values, rating: index})
            }}
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(rating)}
          >
            <span className="star">&#9733;</span>
          </button>
        );
      })}
    </div>
      <h6 className='error' id='error'>Please Select Rating</h6>

        <br></br>
        <button onClick={insert}>Submit</button>

            
            </div>
        </>
    )

}

export default Feedback1