import { Box,Card,CardContent,FormControl,FormLabel,TextField,Typography,Chip, Button,MenuItem} from '@mui/material'
import React, { useEffect, useState } from 'react'
import workout from '../assets/workout.png'
import DeleteIcon from '@mui/icons-material/Delete';
import basicWorkouts from '../assets/basicWorkouts.json'
import { addWorkoutAPI, deleteWorkoutAPI, getWorkoutAPI } from '../services/apiServices';


function WorkoutTracker() {

const now = new Date();
const day = now.getDate();
const month = now.getMonth() + 1;
const year = now.getFullYear();
const weekday = now.toLocaleDateString('en-US', { weekday: 'long' });
const formattedDate = `${day}-${month}-${year} ${weekday}`;

const [todayWorkouts, setTodayWorkouts] = useState([]);
const todayDate = now.toLocaleDateString('en-US')

const [workoutType,setWorkoutType] =useState('')
const [time,setTime] = useState('')
const [calorie,setCalorie] = useState('')

// Get Workouts

const getWorkouts = async () => {
const userId = localStorage.getItem("userId");
  try {
    const response = await getWorkoutAPI(userId);
    console.log(response);
    if (response.status === 200) {
    

  const filteredWorkouts = response.data.filter(item => item.date === todayDate);
  setTodayWorkouts(filteredWorkouts);
    }
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  getWorkouts();
}, []);

// Add Workouts
const handleAddWorkout = async ()=>{
const userId = localStorage.getItem("userId");

if (!workoutType || !time || !calorie) {
    alert("Please fill all the fields");
    return;
}

const reqBody = {
    userId,
    workoutType,
    time,
    calorie: Number(calorie),
    date: todayDate
  };

  try {

    const response = await addWorkoutAPI(reqBody);
    console.log(response);
    if (response.status >= 200 && response.status < 300) {
      alert("Workout added successfully!");
      setWorkoutType('');
      setTime('');
      setCalorie('');
      getWorkouts(); 
    }
  } catch (error) {
    console.log(error);
  }

}
// Delete Workouts
const handleDeleteWorkout = async (id) => {
  try {
    const response = await deleteWorkoutAPI(id);
    console.log(response);
    if (response.status === 200) {
    setTodayWorkouts((prev)=>prev.filter((item)=>item.id !== id));
    }
  } catch (error) {
    console.log(error);
  }
};
const totalCalorieBurnt = todayWorkouts.reduce((total,item)=>total + Number(item.calorie),0)
  

return (
    <Box sx={{marginTop:'50px', display:'flex',flexDirection:{md:'row',xs:'column'},
    justifyContent:'center',alignItems:'center',gap:{xs:2,md:4},px:2}}>

 <Box sx={{width:{xs:'100%',md:'55%'},height:'auto',mt:4,mb:{xs:0,md:4}}} >
 <Card sx={{ width:'100%'}}>
      <CardContent>
         <Box
            sx={{
                minHeight:'100vh',
                width:'100%',
                backgroundImage:`url(${workout})`,
                backgroundPosition:'center',
                backgroundSize:'cover',
                backgroundRepeat:'no-repeat',
                display:'flex',
                flexDirection:'column',
                alignItems:'center',
                
                // justifyContent:'',
                // gap:'10px',
                p:{xs:2,sm:3,md:4}
        
            }}></Box>
      </CardContent>
      </Card>

</Box>
 <Box sx={{width:{xs:'100%',md:'35rem'},height:'auto',mt:{xs:2,md:1},mb:4}} >
        <Chip sx={{bgcolor:'white',fontSize:'20px'}} label={formattedDate}/> 

 <Card sx={{ width:'100%'}}>
      <CardContent>
      <Box sx={{mt:4,color:'darkblue',display:'flex',flexDirection:'column',justifyContent:'center',fontFamily:'fangsong'}}>
      <Typography variant='h3' sx={{fontWeight:'600'}}>Workout Summary!!!</Typography>
<Typography variant='h4' sx={{margin:1,color:'maroon'}}> Total Burnt : {totalCalorieBurnt} kcal </Typography>
       </Box>
      <Box sx={{width:'100%',display:'flex',flexDirection:'column',mt:1}}>
      

        <FormControl>
        <FormLabel sx={{margin:1}}>Workout Type</FormLabel>
        <TextField select fullWidth size='small' value={workoutType} onChange={(e)=>setWorkoutType(e.target.value)}>
         {
    basicWorkouts.basicWorkouts.map((item) => (
      <MenuItem key={item} value={item}>{item}</MenuItem>
    ))
  }</TextField>
      </FormControl>
      <FormControl>
        <FormLabel sx={{margin:1}}>Time(Min)</FormLabel>
        <TextField fullWidth value={time} size='small' onChange={(e)=>setTime(e.target.value)}></TextField>
      </FormControl>
      <FormControl>
        <FormLabel sx={{margin:1}}>Calorie Burnt(kcal)</FormLabel>
        <TextField fullWidth value={calorie} size='small' onChange={(e)=>setCalorie(e.target.value)}></TextField>
      </FormControl>
      <FormControl>
        <Button fullWidth  sx={{mt:3,bgcolor:'darkblue', mb:3,
          color:'white',textAlign:'center'}} onClick={handleAddWorkout}> Add Workout</Button> 
      </FormControl>


      </Box>
<Box >
        <Card sx={{width:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
            {todayWorkouts?.length > 0 ? todayWorkouts.map((item)=>(

        <Box key={item.id} sx={{width:'100%',display:'flex',flexDirection:'row',justifyContent:'space-between'}}>

          <Typography>{item.workoutType}, {item.time} minutes burnt {item.calorie} calories.</Typography>
          <Button onClick={() => handleDeleteWorkout(item.id)} sx={{color:'red'}}> <DeleteIcon/></Button>

        </Box>
          )):(
            <Typography sx={{color:'red',margin:1,p:1}}>No Workouts Added Yet</Typography>
          )}


      </Card>

</Box>
      </CardContent>
      </Card>

</Box>

    </Box>
  )
}

export default WorkoutTracker
