import React, { useEffect,useState } from 'react'
import { Link,useLocation ,useNavigate, useParams} from "react-router-dom";
import axios from 'axios'
import './feedback.css';

function Feedback(){

    const navigate = useNavigate();

    const location = useLocation();

    const param = useParams();

    const [city,setCity] = useState([])

    const [values,setValues] = useState([{
        name:location.state.val.name,
        email:location.state.val.email,
        city:location.state.val.city,
        how_come:'',
        how_time:'',
        what_problem:'',
        problem:''
    }])

    useEffect(()=>{
        axios.get('http://localhost:1131/city')
        .then(res => {
            console.log(res.data);
            setCity(res.data);
        })
        .catch(err => console.log("error in read"))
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

function input(){    
        
        document.getElementById('other_problem').style.display = 'flex';
}
function input_out(){    

        document.getElementById('other_problem').style.display = 'none';
}

const handleSubmit = (e) =>{

    e.preventDefault();

    navigate(`/feedback/page2`,{state:{val1:values}})
  }

    return(
        <>
            <div className='upper'>
                <img src="/Gujarat_Police_Logo.png" />
                <h5>{location.state.val.city} PoliceStation FeedBack Portal</h5>
            </div>
            <hr></hr>
            <div className='form_cont'>

            <form method='post'>

            <p className='title'>How Did You Come To The PoliceStation ?</p><br></br>
              <input type="radio" id="id1" name="how_come" value="Neighbour / local leader" required onChange={e=>setValues({...values, how_come: e.target.value})}></input>
              <label for="Neighbour / local leader">Neighbour / local leader</label><br></br>
              <input type="radio" id="id1" name="how_come" value="parent / gardian / sibling" onChange={e=>setValues({...values, how_come: e.target.value})}></input>
              <label for="parent / gardian / sibling">parent / gardian / sibling</label><br></br>
              <input type="radio" id="id1" name="how_come" value="on your own" onChange={e=>setValues({...values, how_come: e.target.value})}></input>
              <label for="on your own">on your own</label><br></br>
              <input type="radio" id="id1" name="how_come" value="through a person known a police officer" onChange={e=>setValues({...values, how_come: e.target.value})}></input>
              <label for="through a person known to a police officer">through a person known to a police officer</label><br></br><br></br>

              <p className='title'>After How Much Time You Were Heard In PS ?</p><br></br>
              <input type="radio" id="id2" name="howmuch_time" value="15 minutes" required onChange={e=>setValues({...values, how_time: e.target.value})}></input>
              <label for="15 minutes">15 minutes</label><br></br>
              <input type="radio" id="id2" name="howmuch_time" value="More then 15 minutes" onChange={e=>setValues({...values, how_time: e.target.value})}></input>
              <label for="More then 15 minutes">More then 15 minutes</label><br></br>
              <input type="radio" id="id2" name="howmuch_time" value="10 minutes" onChange={e=>setValues({...values, how_time: e.target.value})}></input>
              <label for="10 minutes">10 minutes</label><br></br>
              <input type="radio" id="id2" name="howmuch_time" value="immediatly" onChange={e=>setValues({...values, how_time: e.target.value})}></input>
              <label for="immediatly">immediatly</label><br></br><br></br>

              <p className='title'>What Was Your Problem ?</p><br></br>
              <input type="radio" id="id3" name="what_problem" value="Harassment / Humiliation " required onChange={input_out} onClick={e=>setValues({...values, what_problem: e.target.value})}></input>
              <label for="Harassment / Humiliation ">Harassment / Humiliation </label><br></br>
              <input type="radio" id="id3" name="what_problem" value="theft (mobile/vehicle/electronic device)" onChange={input_out} onClick={e=>setValues({...values, what_problem: e.target.value})}></input>
              <label for="theft (mobile/vehicle/electronic device)">theft (mobile/vehicle/electronic device)</label><br></br>
              <input type="radio" id="id3" name="what_problem" value="internal / external Conflicts" onChange={input_out} onClick={e=>setValues({...values, what_problem: e.target.value})}></input>
              <label for="internal / external Conflicts">internal / external Conflicts</label><br></br>
              <input type="radio" id="id3" name="what_problem" value="other" onChange={input} onClick={e=>setValues({...values, what_problem: e.target.value})}></input>
              <label for="other">other</label><br></br>

            <input type="text" name="other_problem" id="other_problem" onChange={e=>setValues({...values, problem: e.target.value})}></input><br></br>

            </form>

            <button onClick={handleSubmit}>Next</button><br></br><br></br>

            </div>
        </>
    )

}

export default Feedback