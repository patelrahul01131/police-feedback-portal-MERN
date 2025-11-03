import './App.css';
import Home from './form';
import Data1 from './data';
import Feedback from './feedback';
import Feedback1 from './feedback1';
import Logout from './logout';
import Navbar1 from './nav';
import { Link,BrowserRouter as Router } from 'react-router-dom';
import { Routes ,Route } from 'react-router-dom';
import Thankyou from './thankyou';
import Login from './login';
import Dashboard from './dashboard';
import Edit from './edit';

function App() {
  return (
    <div className="App">

<Router>
      <br></br><br></br>
       <Routes>
          <Route exact path="/" element={<Home/>}/>
          <Route exact path="/form" element={<Data1/>}/>
          <Route exact path="/feedback" element={<Feedback/>}/>
          <Route exact path="/logout" element={<Logout/>}/>
          <Route exact path="/feedback/page2" element={<Feedback1/>}/>
          <Route exact path="/thankyou" element={<Thankyou/>}/>
          <Route exact path="/login" element={<Login/>}/>
          <Route exact path="/dashboard" element={<Dashboard/>}/>
          <Route exact path="/edit" element={<Edit/>}/>
          {/* <Route exact path="/delete/:id" element={<Delete />} />
          <Route exact path="/edit/:id" element={<Edit />} /> */}
          <Route path="*"/>
        </Routes>

      </Router>
      
    </div>
  );
}

export default App;
