import React, { useState } from 'react'
 import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import {TextField} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import  bgRegisterLogin from '../assets/bgRegisterLogin.jpg'



function RegisterLogin() {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin,setIsLogin] = useState(false)

  const navigate = useNavigate()

  const handleRegister=()=>{
    if(username==""||password==""||email==""){
      alert("Please Fill the Form Completely")
    }
    else{
      const users = JSON.parse(localStorage.getItem('users'))|| []
      const userExists = users.some((user)=>user.email === email)
      if(userExists){
      alert("User already exists please login!")
      return
      }else{
      const newUser = { id: Date.now(), username, password, email };
      users.push(newUser);

      localStorage.setItem('users',JSON.stringify(users))
      alert("Registration successFull!")
      setIsLogin(true)
      setUsername("")
      setEmail("")
      setPassword("")
      }
    }
  }

const handleLogin = () => {
    if (email == "" || password == "") {
      alert("Please fill the form!");
    } else {
      const users = JSON.parse(localStorage.getItem('users')) || [];
      const userExist = users.find((user) => user.email === email && user.password === password);
      
      if (userExist) {
        localStorage.setItem('userId', userExist.id || userExist.email);
        localStorage.setItem('username', userExist.username);
        localStorage.setItem('email',userExist.email);


        setEmail("");
        setPassword("");
        alert("Login Successfull!");
        navigate("/home");
      } else {
        alert("Invalid Email or Password!");
      }
    }
  };
  return (
    <Box
    sx={{
        minHeight:'100vh',
        width:'100%',
        backgroundImage:`url(${bgRegisterLogin})`,
        backgroundPosition:'center',
        backgroundSize:'cover',
        backgroundRepeat:'no-repeat',
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        
        // justifyContent:'',
        // gap:'10px',
        p:{xs:2,sm:3,md:4}

    }}>
<Box sx={{ mb:40,
// marginLeft:'25vw',
display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center',
        // gap:3,
        letterSpacing:1

}}>
    <Typography variant='h1' 
sx={{
    textShadow:'0px 5px 8px black ',
    color:"#092d2f",
    fontWeight:'500'
}}>Daily-Diet-Fit-Tracker 
</Typography>
<Typography variant='h5' sx={{color:'black',    textShadow:'0px 3px 5px white ',fontWeight:600,
}}>Your All-In-One Partner for Diet, Hydration, and Fitness</Typography>
</Box>
 <Box
      sx={{
         mt:-35,
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width:400,
          height:450,
          border:'3px solid #044f53 '
        },
        // marginLeft:'25vw',

      }}
    >
     {isLogin?(
            <Paper elevation={3}
      sx={{
        width:'100%',
        maxWidth:{xs:'90%',sm:400,md:450},
        p:{xs:2,sm:3},
        display:'flex',
        flexDirection:'column',
        gap:2

      }} >

        <Typography variant='h4' sx={{m:2,textAlign:'center',color:'#044f53'}}>LOGIN</Typography>
    <TextField
label="Email"
type="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
fullWidth
/>
<TextField
label="Password"
type="password"
value={password}
onChange={(e) => setPassword(e.target.value)}
fullWidth
/>

<Button  onClick={handleLogin}
 sx={{backgroundColor:'#044f53 '}} fullWidth size="large" variant="contained">
Login
</Button>

<Typography>if you are not registered<span style={
  {color:'#044f53',cursor:'pointer',fontWeight:'bold',margin:4}
} onClick={()=>setIsLogin(false)}>Register</span>
</Typography>
      </Paper>

     ):(
      <Paper elevation={3}
      sx={{
        width:'100%',
        maxWidth:{xs:'90%',sm:400,md:450},
        p:{xs:2,sm:3},
        display:'flex',
        flexDirection:'column',
        gap:2

      }} >

        <Typography variant='h4' sx={{m:2,textAlign:'center',color:'#044f53 '}}>REGISTER</Typography>
        <TextField
label="Username"
type="text"
value={username}
onChange={(e) => setUsername(e.target.value)}
fullWidth
/>
    <TextField
label="Email"
type="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
fullWidth
/>
<TextField
label="Password"
type="password"
value={password}
onChange={(e) => setPassword(e.target.value)}
fullWidth
/>

<Button onClick={handleRegister}
sx={{backgroundColor:'#044f53 '}} fullWidth size="large" variant="contained">
Register
</Button>

<Typography>if you are already registered<span style={
  {color:'#044f53',cursor:'pointer',fontWeight:'bold',margin:4}
} onClick={()=>setIsLogin(true)}>Login</span>
</Typography>
      </Paper>
      
     )}
      
      
      
      
</Box>

    </Box>
  )
}

export default RegisterLogin