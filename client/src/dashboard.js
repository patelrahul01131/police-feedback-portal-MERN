import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie';
import axios from 'axios'
import Check_login from './check_login';
import Old_data_tranfer from './old_data-tranfer';
import Sidebar from './sidebar';
import Chart from "react-apexcharts";
import './dashboard.css';

function Dashboard(){

    var date = new Date();

    const current_date1 = date.toLocaleDateString();

    date.setDate(date.getDate() - 30);

    const thirty_days1 = date.toLocaleDateString();

    const [date_data,setDate_data] = useState({
        current_date:current_date1,
        thirty_days:thirty_days1,
    })
    const [chart_email,setChart_email] = useState([])
    const [chart_rating,setChart_rating] = useState([])
    const [name,setName] = useState()
    const [wait_time,setWait_time] = useState()
    const [total,setTotal] = useState()
    const [harassment ,setHarassment ] = useState()
    const [average ,setAverage ] = useState()

    const navigate = useNavigate();

    useEffect(()=>{

        axios.get('http://localhost:1131/')
        .then(res=>{
            // if(res.data.valid){
            //     setName(res.data.username)
            // }else{
            //     navigate('/login')
            // }
        })
        .catch(err=>console.log(err));

        const r_rating=[];
        const e_email=[];

            axios.get('http://localhost:1131/chart_rating')
            .then(res=>{
                console.log(res.data)
                // setWait_time(res.data[0].wait_time)
                for(let i=0;i<res.data.length;i++){
                    e_email.push(res.data[i].email);
                    r_rating.push(parseInt(res.data[i].rating));
                }
                setChart_email(e_email);
                setChart_rating(r_rating);
            })
            .catch(err=>console.log(err));

            axios.get('http://localhost:1131/wait_time')
            .then(res=>{
                setWait_time(res.data[0].wait_time)
            })
            .catch(err=>console.log(err));

            axios.get('http://localhost:1131/total')
            .then(res=>{
                setTotal(res.data[0].total)
            })
            .catch(err=>console.log(err));

            axios.get('http://localhost:1131/harassment')
            .then(res=>{
                setHarassment(res.data[0].harassment)
            })
            .catch(err=>console.log(err));

            axios.get('http://localhost:1131/average')
            .then(res=>{
                setAverage(res.data[0].average)
            })
            .catch(err=>console.log(err));

    },[])

    return(
        <>
        <Check_login></Check_login>
        <Old_data_tranfer></Old_data_tranfer>
        <Sidebar></Sidebar>

        <section className="home">

                <h1>Dashboard</h1>
                {/* <h1>Welcome {Cookies.get("email")}</h1> */}

                <div className="text">

                    <div className='upper_divs'>

                        <div className='upper_inner_div'>
                        <i class="fa-solid fa-calendar-days"></i>
                        {total}
                        <p>Total Number Of Records</p>
                        </div>

                        <div className='upper_inner_div'>
                        <i class="fa-solid fa-circle-info"></i>
                        {harassment}
                        <p>Number Of Harassment Cases</p>
                        </div>

                        <div className='upper_inner_div'>
                        <i class="fa-solid fa-hourglass-start"></i>
                        {wait_time}
                        <p>Number Of More Waited Cases</p>
                        </div>

                        <div className='upper_inner_div'>
                        <i class="fa-solid fa-earth-americas"></i>
                        {Math.ceil(average)}
                        <p>Average Rating Of Records</p>
                        </div>

                    </div><br></br>

                        <Chart 
                        type='pie' 
                        width={700} 
                        height={450} 
                        series={chart_rating}
                        options={{
                            title:{text:"Number of Rating according to their Email"},
                            noData:{text:"Nothing To Show"},
                            labels:chart_email,
                        }}
                        >

                        </Chart>

                </div>

        </section>
        </>
    )

}

export default Dashboard