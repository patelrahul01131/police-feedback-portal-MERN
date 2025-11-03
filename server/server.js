const express = require('express')
var mysql = require('mysql');
var cors = require('cors');
var session = require('express-session');
var cookie_parser = require('cookie-parser');
var bodyparser = require('body-parser');

const app = express()
app.use(cors());
app.use(express.json())
app.use(cookie_parser());
app.use(bodyparser.json())
app.use(session({
    secret:'secret',
    resave:false,
    saveUninitialized: false,
    cookie:{
        secure:false,
        maxAge: 1000 * 60 * 60 * 24
    }
}))

const db = mysql.createConnection({
    host:"localhost",
    port:"3501",
    user:"root",
    password:"",
    database:"feedback",
})

    var date = new Date();

    const current_date1 = date.toLocaleDateString();

    date.setDate(date.getDate() - 30);

    const thirty_days1 = date.toLocaleDateString();

// app.get('/create',(req,res)=>{
//     const sql = "insert into temp_data values ?";
//     db.query(sql,(err,result)=>{
//         if(err) return res.json({Message: "Error inside Server "+err});
//         return res.json(result);
//     })   
// })

app.get('/',(req,res)=>{
    if(req.session.username){
        return res.json({valid:true,username:req.session.username})
    }else{
        return res.json({valid:false})
    }
})

app.get('/city',(req,res)=>{
    const sql = "select * from city";
    db.query(sql,(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        return res.json(result);
    })
})

app.post('/login',(req,res)=>{
    const sql = "select * from root where email=(?) and password=(?)";
    db.query(sql,[req.body.email,req.body.password],(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        // return res.json(result);
        if(result.length > 0){
            res.cookie("login", true);
            return res.json({Login:true});
        }else{
            return res.json({Login:false});
        }
    })


    const sql2 = "update root set session_id = ? where email = ?";
    db.query(sql2,[req.body.session,req.body.email],(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        // return res.json(result);
        // return res.json({session:req.body.session});
    })


})

app.get('/app_id',(req,res)=>{
    const sql = "select * from temp_data";
    db.query(sql,(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        return res.json(result);
    })
})

app.get('/total',(req,res)=>{
    const sql = "SELECT COUNT(*) AS total FROM user";
    db.query(sql,(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        return res.json(result);
    })
})

app.get('/harassment',(req,res)=>{
    const sql = "SELECT COUNT(*) AS harassment FROM user where what_problem='Harassment / Humiliation ';";
    db.query(sql,(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        return res.json(result);
    })
})

app.get('/wait_time',(req,res)=>{
    const sql = "SELECT COUNT(*) AS wait_time FROM user where howmuch_time='More then 15 minutes';";
    db.query(sql,(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        return res.json(result);
    })
})

app.get('/average',(req,res)=>{
    const sql = "SELECT AVG(rating) AS average FROM user;";
    db.query(sql,(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        return res.json(result);
    })
})

app.get('/chart_rating',(req,res)=>{
    const sql = `SELECT email,rating from user`;
    db.query(sql,(err,result)=>{
        if(err) return res.json({Message: "Error inside Server "+err});
        return res.json(result);
    })
})

app.post('/insert',(req,res)=>{
    const sql1 = "insert into user (`name`,`email`,`policestation`,`howdid_come`,`what_problem`,`other_problem`,`howmuch_time`,`officer_name`,`rating`,`ip_address`,`date`,`time`) values (?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.city,
        req.body.how_come,
        req.body.what_problem,
        req.body.problem,
        req.body.how_time,
        req.body.officer_name,
        req.body.rating,
        req.body.ip_address,
        req.body.date,
        req.body.time,
    ]
    db.query(sql1,[values],(err,result)=>{
        if(err) return res.json({err});
        return res.json(result);
    })
})

app.listen(1131,()=>{
    console.log('Server Started');
})