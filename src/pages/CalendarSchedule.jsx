import { Container,Box, FormControl, TextField, FormLabel, Typography, Card, Button, styled, CardContent } from '@mui/material'
import React, { useState,useEffect } from 'react'
import DeleteIcon from '@mui/icons-material/Delete';
import Stack from '@mui/material/Stack';
import { addScheduleAPI, deleteScheduleAPI, getScheduleAPI } from '../services/apiServices';
import PageviewIcon from '@mui/icons-material/Pageview';


function CalendarSchedule() {

const [date,setDate] = useState('')
const [timeSlot,setTimeSlot]= useState('')
const [task,setTask]= useState('')
const [schedules,setSchedules]=useState([])
const todayDate = new Date().toLocaleDateString('en-US')
const [SearchDate,setSearchDate] = useState('')
const [dummyschedules,setDummySchedules]=useState([])


// Get Shedules

const getSchedules = async () => {
const userId = localStorage.getItem("userId");
  try {
    const response = await getScheduleAPI(userId);
    console.log(response);
    if (response.status === 200) {
    

  setSchedules(response.data);
  setDummySchedules(response.data)
    }
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  getSchedules();
}, []);

// Add Schedule

const handleAddSchedule = async ()=>{
const userId = localStorage.getItem("userId");

if (!task || !timeSlot || !date) {
    alert("Please fill all the fields");
    return;
}

const reqBody = {
    userId,
    date,
    timeSlot,
    task,
    todayDate
  };

  try {

    const response = await addScheduleAPI(reqBody);
    console.log(response);
    if (response.status >= 200 && response.status < 300) {
      alert("Schedule added successfully!");
      setTask('');
      setTimeSlot('');
      setDate('');
      setSearchDate('')
      getSchedules();
    }
  } catch (error) {
    console.log(error);
  }

}
//  Delete Schedules
const handleDeleteSchedules = async (id) => {
  try {
    const response = await deleteScheduleAPI(id);
    console.log(response);
    if (response.status >= 200 && response.status < 300) {
    setSchedules((prev)=>prev.filter((item)=>item.id !== id));
    setDummySchedules((prev)=>prev.filter((item)=>String(item.id) !== String(id)));

    }
  } catch (error) {
    console.log(error);
  }
};

const handleSearch = ()=>{
  setDummySchedules(schedules.filter((item)=>item.date === SearchDate))
}
  return (
    <Container>
      <Box sx={{margin:'100px'}}>
                  <Box sx={{display:'flex',justifyContent:'center',my:4,color:'orangered'}}><Typography variant='h3'
                  sx={{
    fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3rem' },textAlign: 'center',fontWeight: 'bold',}}>Your Schedules...</Typography></Box>

        <Box sx={{display:'flex',flexDirection:{ xs: 'column', md: 'row' },justifyContent:'center',
        alignItems:{ xs: 'stretch', md: 'flex-end' },gap:2,border:'1px solid red',p:3,m:1}}>
          <FormControl>
            <FormLabel>Select Date</FormLabel>
            <TextField value={date} onChange={(e)=>setDate(e.target.value)} size='small' type='date'/>
            </FormControl>
            <FormControl>
              <FormLabel>Select Time</FormLabel>
            <TextField sx={{flex:1}} value={timeSlot} size='small' type='time'  onChange={(e)=>setTimeSlot(e.target.value)} > </TextField>
            </FormControl>
            <FormControl>
            <FormLabel>Enter Your Task</FormLabel>
            <TextField
              size='small' type='text'value={task}
            onChange={(e)=>setTask(e.target.value)}/>
          </FormControl>
          <Button onClick={handleAddSchedule} variant='contained' sx={{mt:3,bgcolor:'olive'}}>Add Task</Button>
        </Box>
        <Box  sx={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:1,border:'1px solid darkgreen',p:2,m:1}}  >
          <Card sx={{width:{xs:'100%',md:'100%'},height:'auto',p:2}}>
<Box sx={{display:'flex',flexDirection:'row',gap:1,my:2}}> 
  <TextField type='date' size='small' value={SearchDate} onChange={(e)=>{setSearchDate(e.target.value);if(!e.target.value)
setDummySchedules(schedules)}}></TextField>
  <Box  variant='contained' onClick={handleSearch}><PageviewIcon sx={{color:'olive',width:'40px',height:'40px'}}/> </Box>
</Box>

  {dummyschedules?.length>0?(dummyschedules.map((item)=>(
    <Stack key={item.id}
  direction={{xs:'column',md:'row'}}
  spacing={2}
  sx={{
    justifyContent: "space-between",
    alignItems: "center",
    width:'100%'
  }}
>


  <Typography sx={{flex:1}} >{item.date}</Typography>
  <Typography sx={{flex:1}} >{item.timeSlot}</Typography>
  <Typography sx={{flex:3,wordBreak:'break-word',overflowWrap:'break-word',minWidth:0}}
>{item.task}</Typography>
  <Button onClick={()=>handleDeleteSchedules(item.id)}><DeleteIcon sx={{color:'red'}} /></Button>
  </Stack>

  ))):
    <Typography>No Schedules !!!</Typography>
  }

            </Card>

        </Box>
      </Box>
    </Container>
  )
}

export default CalendarSchedule