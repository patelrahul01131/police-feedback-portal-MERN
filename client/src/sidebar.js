import React from 'react';
import './sidebar.css';

function Sidebar(){


    const body = document.querySelector('body'),
      sidebar = document.getElementById('sidebar'),
      toggle = document.getElementById('toggle'),
      searchBtn = body.querySelector(".search-box"),
      modeSwitch = body.querySelector(".toggle-switch"),
      modeText = body.querySelector(".mode-text");

    function open(){
      document.getElementById('sidebar').classList.toggle("close");
    }
    function close(){
      document.getElementById('sidebar').classList.remove("close");
    }

    // let getMode = localStorage.getItem("mode");
    //       if(getMode && getMode === "dark-mode"){
    //         body.classList.add("dark");
    // }

    // modeSwitch.addEventListener("click", () => {
    //   body.classList.toggle("dark");
    //   // if (body.classList.contains("dark")) {
    //   //   modeText.innerText = "Light mode";
    //   // } else {
    //   //   modeText.innerText = "Dark mode";
    //   // }

    //   if(!body.classList.contains("dark")){
    //         localStorage.setItem("mode" , "light-mode");
    //         localStorage.setItem("back_color" , "white");
    //         localStorage.setItem("text_color" , "black");
    //         localStorage.setItem("theme" , "light1");
    //     }else{
    //         localStorage.setItem("mode" , "dark-mode");
    //         localStorage.setItem("back_color" , "#242526");
    //         localStorage.setItem("text_color" , "white");
    //         localStorage.setItem("theme" , "dark1");
    //     }

    //     // location.reload();
    // });

    return(
        <>
        <nav className="sidebar close" id='sidebar'>
    <header>
      <div className="image-text">
        <span className="image">
          <a href="../index"><img src="Gujarat_Police_Logo.png"></img></a>
        </span>

        <div className="text logo-text">
          <span className="name">Delhi Police</span>
          <span className="profession">Dashboard</span>
        </div>
      </div>

      <i className='bx bx-chevron-right toggle' onClick={open}></i>
    </header>

    <div className="menu-bar">
      <div className="menu">

        {/* <li className="search-box" onClick={close}>
          <i className='bx bx-search icon'></i>
          <form action="search" method="post">
          <input type="text" name="search_text" placeholder="Search ..."></input>
          </form>
        </li> */}

        <ul className="menu-links">
        <li className="">
          <a href="logout">
            <i className='bx bx-log-out icon'></i>
            <span className="text nav-text">Logout</span>
          </a>
        </li>

          <li className="nav-link">
            <a href="#">
              <i className='bx bx-bar-chart-alt-2 icon'></i>
              <span className="text nav-text">Revenue</span>
            </a>
          </li>

          <li className="nav-link">
            <a href="#">
              <i className='bx bx-bell icon'></i>
              <span className="text nav-text">Notifications</span>
            </a>
          </li>

          <li className="nav-link">
            <a href="analytics">
              <i className='bx bx-pie-chart-alt icon'></i>
              <span className="text nav-text">Analytics</span>
            </a>
          </li>

          <li className="nav-link">
            <a href="#">
              <i className='bx bx-heart icon'></i>
              <span className="text nav-text">Likes</span>
            </a>
          </li>

          <li className="nav-link">
            <a href="qr">
            <i className="fa-solid fa-qrcode icon"></i>
              <span className="text nav-text">Generate QR</span>
            </a>
          </li>

        </ul>
      </div>

      <div className="bottom-content">
        <li className="">
          <a href="logout">
            <i className='bx bx-log-out icon'></i>
            <span className="text nav-text">Logout</span>
          </a>
        </li>

        <li className="mode">
          <div className="sun-moon">
            <i className='bx bx-moon icon moon'></i>
            <i className='bx bx-sun icon sun'></i>
          </div>
          <span className="mode-text text">Dark mode</span>

          <div className="toggle-switch">
            <span className="switch"></span>
          </div>
        </li>

      </div>
    </div>

  </nav>
        </>
    )
}

export default Sidebar