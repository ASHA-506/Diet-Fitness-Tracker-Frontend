import { Box, Button , Typography } from '@mui/material'
import Paper from '@mui/material/Paper';
import { useState,useEffect} from 'react';
import { Pie, PieChart } from 'recharts';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { addWaterAPI, getUserWaterAPI, updateWaterAPI } from '../services/apiServices';

function WaterTracker() {

const [glasses, setGlasses] = useState(0);
const [recordId,setRecordId]=useState(null)
const getProgressColor = () => {
  if (glasses <= 5) return '#e53935';   
  if (glasses <= 11) return '#fb8c00';  
  return '#43a047';                    
};

const data = [
  { name: 'Consumed', value: glasses, fill: getProgressColor() },
  { name: 'Remaining', value: 15 - glasses, fill: '#f7e9cf' },
];

const userId = localStorage.getItem("userId");

const today = new Date().toLocaleDateString('en-US');
// Fetch today's water intake when the page loads
  useEffect(() => {
    const fetchTodayWater = async () => {
      if (!userId) return;
      try {
        const result = await getUserWaterAPI(userId);
        if (result.status >= 200 && result.status < 300) {
          const todayRecord = result.data.find((item) => item.date === today);
          if (todayRecord) {
            setGlasses(todayRecord.glasses);
            setRecordId(todayRecord.id);
          }
        }
      } catch (error) {
        console.error('Error fetching water intake:', error);
      }
    };

    fetchTodayWater();
  }, [userId, today]);

  // Update state and save/update in db.json on + or - click
  
  const handleWaterChange = async (newCount) => {
    if (newCount < 0 || newCount > 15) return;
    setGlasses(newCount);

    if (!userId) return;

    const reqBody = {
      userId,
      date: today,
      glasses: newCount,
    };

    try {
      if (recordId) {
        await updateWaterAPI(recordId, reqBody);
      } else {
        const result = await addWaterAPI(reqBody);
        if (result.status >= 200 && result.status < 300) {
          setRecordId(result.data.id);
        }
      }
    } catch (error) {
      console.log( error);
    }
  }
  return (
    <Box 
    sx={{
      minHeight:'100vh',
      width:'100%',
      backgroundImage:`url(${'https://png.pngtree.com/thumb_back/fw800/background/20230411/pngtree-beautiful-water-background-image_2207730.jpg'})`,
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
          <Box
    sx={{
        display: 'flex',
        // flexWrap: 'wrap',
        justifyContent:'center',
          mt:'45px',
          width:'100%',
          height:'auto',

      }}>
      <Paper elevation={3}

      sx={{width:{xs:'100%',sm:'80%',md:'60%'},display:'flex',flexDirection:'column',
    alignItems:'center',height:'auto',border:'5px solid darkblue'
}}
>
<Box sx={{display:'flex',alignItems:'center',flexDirection:'column'}}>
  <Typography variant='h3' sx={{color:'#c50c0c',fontFamily:'emoji',fontWeight:800,mt:3}}>Stay Hydrated,Stay Healthy</Typography>
<Box>
    <Typography  sx={{my:2,p:1,color:'darkgrey',fontFamily:'fangsong',fontSize:'20px',marginLeft:'20px',marginRight:'20px'}}>"Around 60% of the human body is made up of water,
     making it essential for regulating body temperature, aiding digestion, and flushing out toxins. 
    Drinking about 2.5 to 3 liters (12-15 glasses) of water daily keeps you energized, improves focus, and supports overall metabolism."</Typography>

</Box>

      <Typography variant='h4' sx={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',color:'darkblue'}}>
        Your Hydration Summary !</Typography>

</Box>
<Box  sx={{my:0,height:'300px',width:'300px',display:'flex',justifyContent:'center',alignItems:'center',position:'relative'}}>
  <PieChart height={360} width={360}>
      <Pie
      cx="50%"
      cy="50%"
        data={data}
        innerRadius="50%"
        outerRadius="80%"
        // Corner radius is the rounded edge of each pie slice
        cornerRadius="10%"
        // padding angle is the gap between each pie slice
        paddingAngle={glasses>0 ? 5:0}
        dataKey="value"
        // isAnimationActive={isAnimationActive}
      />
    </PieChart>
    <Box sx={{position:'absolute',textAlign:'center'}}>
      <Typography variant='caption' color='text.secondary'sx={{display:'block',fontWeight:600}}>Goal</Typography>
      <Typography variant='body1' sx={{fontWeight:'bold',color:'darkslateblue'}}>15 glasses</Typography>
    </Box>
</Box>

<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>

  <Box>
      <Typography sx={{color:'darkgreen',fontWeight:600}} variant='h4'>You take {(glasses*0.2).toFixed(1)} liters of water today !</Typography>

        <Box sx={{display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'center'}}>

         <Button onClick={() => handleWaterChange(glasses - 1)}
              disabled={glasses === 0}
              sx={{ minWidth: 'auto', color: '#e53935' }}><RemoveCircleIcon sx={{fontSize:'40px',color:'tomato'}}/></Button>
{/*  onClick={()=>{setGlasses(prev=>Math.max(0,prev-1))}} */}
        <Button  sx={{fontSize:'60px',color:'darkblue'}}>{glasses}</Button>

        <Button onClick={() => handleWaterChange(glasses + 1)}
              disabled={glasses === 15}
              sx={{ minWidth: 'auto', color: '#e53935' }}><AddCircleIcon sx={{fontSize:'40px',color:'tomato'}}/></Button>

{/*  onClick={()=>{setGlasses(prev=>Math.min(15,prev+1))}} */}
        </Box>


  </Box>
  <img style={{width:'100%',maxHeight:'350px',my:3}} src="https://i.pinimg.com/736x/57/95/ac/5795ac503dd2ca489a7fa3b240a65d36.jpg" alt="" />

</Box>
      </Paper>
    </Box>

    </Box>
  )
}

export default WaterTracker