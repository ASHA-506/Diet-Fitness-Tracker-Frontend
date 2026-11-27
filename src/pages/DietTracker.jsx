import { Box , Badge} from '@mui/material'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
// import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import AddEditMealModal from '../components/AddEditMealModal';
import React, { useState, useEffect } from 'react';
import { getUserMealsAPI } from '../services/apiServices';

 const style = {
  position:'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90%',
  maxWidth:'700px',
  maxHeight:'85vh',
  height:'90vh',
  overflowY:'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 3,
borderRadius:2,

}
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

function DietTracker() {

const now = new Date();
const day = now.getDate();
const month = now.getMonth() + 1;
const year = now.getFullYear();
const weekday = now.toLocaleDateString('en-US', { weekday: 'long' });

const formattedDate = `${day}-${month}-${year} ${weekday}`;
const [todayMeals, setTodayMeals] = useState([]);
const todayDate = now.toLocaleDateString('en-US')

 const [open, setOpen] = React.useState(false);
 const [selectedImg, setSelectedImg] = React.useState('');

 const theme = useTheme();
 const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClickOpen = (imgUrl) => {
    setSelectedImg(imgUrl)
    setOpen(true);
  };
 const handleClose = () => {
    setOpen(false);
  };

const [openMealModal, setOpenMealModal] = React.useState(false);     

const loadTodayMeals = async () => {
    const userId = localStorage.getItem('userId');
    try {
      const response = await getUserMealsAPI(userId);
      if (response.status === 200) {
        const filteredMeals = response.data.filter(
          (item) => item.date === todayDate
        );
        setTodayMeals(filteredMeals);
      }
    } catch (error) {
      console.error("error");
    }
  };

  useEffect(() => {
    loadTodayMeals();
  }, []);
      
  const getMealByType = (type) => {
    return todayMeals.find((item) => item.mealType === type);
  };

  const totalCalories = todayMeals.reduce(
    (sum, item) => sum + Number(item.calories || 0), 
    0
  );

    
  return (
    <Box sx={{marginTop:'60px'}}>
<Box sx={{display:'flex',flexDirection:{md:'row',xs:'column'},justifyContent:'center',alignItems:'center',gap:{xs:2,md:4},px:2}}>
  <Box sx={{width:{xs:'100%',md:'35rem'},height:'auto',mt:4,mb:{xs:0,md:4}}} >
 <Card sx={{ width:'100%'}}>
      <CardContent>
      <Box sx={{mt:4,color:'#9d0909e1',display:'flex',flexDirection:'row',justifyContent:'center',fontFamily:'fangsong'}}>
      <Typography variant='h4' sx={{fontWeight:'600'}}>Calorie Intake Overview !!!</Typography>
      </Box>

            <Box sx={{margin:5}} ><Typography variant='h6'sx={{display:'flex',justifyContent:'center',fontFamily:"fangsong",color:'darkgreen',margin:2}}>
              "Aim to meet your daily calorie goal of 1,800-2,000 kcal for a balanced and healthy lifestyle." </Typography></Box>

        <Typography gutterBottom variant="h4" component="div" sx={{color:'red',fontFamily:'fangsong',fontWeight:500,
          fontWeight:'500',textShadow:'0 2px 5px #FCB045',margin:2}}>


          Calorie Charts
        </Typography>
       <Box sx={{ width: '100%' }}>
      <Stack spacing={2}>
        <Button sx={{color:'#FD1D1D',bgcolor:'ButtonShadow'}}  onClick={()=>handleClickOpen(
          'https://i.pinimg.com/736x/30/31/48/30314831d3fd5a88ec2b11cc8ca0273c.jpg'
        )}>Low Calorie Foods</Button>
        <Button sx={{color:'#FCB045',bgcolor:'ButtonShadow'}} onClick={()=>handleClickOpen(
          'https://i.pinimg.com/1200x/be/62/50/be6250113d8a4b360ba68df72397d2cf.jpg'
        )}>High Calorie Foods</Button>
        <Button sx={{color:'#FD1D1D',bgcolor:'ButtonShadow'}} onClick={()=>handleClickOpen(
          'https://i.pinimg.com/736x/23/58/d7/2358d709a8216710279179c3079a098a.jpg'
        )}>South Indian Breakfast </Button>
          <Button sx={{color:'orengered',bgcolor:'ButtonShadow'}} onClick={()=>handleClickOpen(
          'https://i.pinimg.com/736x/7d/e6/15/7de615876a80b2c426e065ce98026fe0.jpg'
        )}>1200 Calorie Indian Diet Plan</Button>
          <Button sx={{color:'#FD1D1D',bgcolor:'ButtonShadow'}}  onClick={()=>handleClickOpen(
          'https://i.pinimg.com/736x/35/6c/2c/356c2c716638dedc07bbfd611d795766.jpg'
        )}>Healthy Low Calorie Lunches</Button>

          <Button sx={{color:'orangered',bgcolor:'ButtonShadow'}}  onClick={()=>handleClickOpen(
          'https://i.pinimg.com/736x/65/20/1d/65201df3e1a4f3da8b8643742db7c4b6.jpg'
        )}>Healthy Indian Dinner Under 500 Calories</Button>
    </Stack>
    </Box>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogContent>
          <img
          src={selectedImg}
          style={{width:'100%',height:'auto',display:'block'}}
          ></img>
        </DialogContent>
        <DialogActions>
          <Button sx={{bgcolor:'orangered'}} variant='contained' autoFocus onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>


        </CardContent>
    </Card>

</Box>
<Box sx={{width:{xs:'100%',md:'35rem'},height:'auto',mt:{xs:2,md:4},mb:4}} >
  <Chip sx={{bgcolor:'white',fontSize:'20px'}} label={formattedDate}/> 

  <Card sx={{ width:'100%'}}>
<CardContent>
  <Stack>
      <Button onClick={() => setOpenMealModal(true)} sx={{color:'#044f53',bgcolor:'lightgreen',borderRadius:3,ml:'auto',mr:3}}>ADD/EDIT</Button>

  </Stack>
        <Typography gutterBottom variant="h4" component="div" sx={{color:'red',fontFamily:'fangsong',fontWeight:500,
      textShadow:'0 2px 5px #1a054d',margin:2,mb:1}}>
          {totalCalories} kcal </Typography>

 <Box sx={{ flexGrow: 1, px: 3 }}>
        <Item sx={{ my: 1, mx: 'auto', p: 1 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
          <Box sx={{display:'flex',flexDirection:'column',alignItems:'center',margin:2}}>
          <Typography variant='h6'sx={{display:'flex',justifyContent:'start',fontSize:'15px',color:'red',fontWeight:'600'}}>Breakfast</Typography>
          <Badge sx={{m:1,color:'darkgreen',fontWeight:600}}>{getMealByType('Breakfast') ? `${getMealByType('Breakfast').calories} kcal` : '0 kcal'}</Badge>
          </Box>
      <Typography sx={{p:2,overflowWrap:'anywhere',wordBreak:'break-word'}}>
        {getMealByType('Breakfast') ? getMealByType('Breakfast').foodItems : 'No Breakfast added yet'}
  </Typography>
        </Stack>
      </Item>
      <Item sx={{ my: 1, mx: 'auto', p: 1 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
          <Box sx={{display:'flex',flexDirection:'column',alignItems:'center',margin:2}}>
          <Typography variant='h6'sx={{display:'flex',justifyContent:'start',fontSize:'15px',color:'red',fontWeight:'600'}}>Mid Snack</Typography>
          <Badge sx={{m:1,color:'darkgreen',fontWeight:600}}>{getMealByType('Mid Snack') ? `${getMealByType('Mid Snack').calories} kcal` : '0 kcal'}</Badge>
          </Box>
      <Typography sx={{p:2,overflowWrap:'anywhere',wordBreak:'break-word'}}>
        {getMealByType('Mid Snack')?.foodItems || 'No Mid Snack added yet'} </Typography>
        </Stack>
      </Item>


      <Item sx={{ my: 1, mx: 'auto', p: 1 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
          <Box sx={{display:'flex',flexDirection:'column',alignItems:'center',margin:2}}>
          <Typography variant='h6'sx={{display:'flex',justifyContent:'start',fontSize:'15px',color:'red',fontWeight:'600'}}>Lunch</Typography>
          <Badge sx={{m:1,color:'darkgreen',fontWeight:600}}>
            {getMealByType('Lunch') ? `${getMealByType('Lunch').calories} kcal` : '0 kcal'}
          </Badge>
          </Box>
      <Typography sx={{p:2,overflowWrap:'anywhere',wordBreak:'break-word'}}>
        {getMealByType('Lunch') ? getMealByType('Lunch').foodItems : 'No Lunch added yet'} </Typography>
        </Stack>
      </Item>
            <Item sx={{ my: 1, mx: 'auto', p: 1 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
          <Box sx={{display:'flex',flexDirection:'column',alignItems:'center',margin:2}}>
          <Typography variant='h6'sx={{display:'flex',justifyContent:'start',fontSize:'15px',color:'red',fontWeight:'600'}}>4PM Snack
          </Typography>
          <Badge sx={{m:1,color:'darkgreen',fontWeight:600}}>
          {getMealByType('4Pm Snack') ? `${getMealByType('4Pm Snack').calories} kcal` : '0 kcal'}

          </Badge>
          </Box>
      <Typography sx={{p:2,overflowWrap:'anywhere',wordBreak:'break-word'}}>
        {getMealByType('4Pm Snack') ? getMealByType('4Pm Snack').foodItems : 'No 4Pm Snack added yet'} </Typography>
        </Stack>
      </Item>
                  <Item sx={{ my: 1, mx: 'auto', p: 1 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center',position:'relative',pb:3 }}>
          <Box sx={{display:'flex',flexDirection:'column',alignItems:'center',margin:2}}>
          <Typography variant='h6'sx={{display:'flex',justifyContent:'start',fontSize:'15px',color:'red',fontWeight:'600'}}>Dinner</Typography>
          <Badge sx={{m:1,color:'darkgreen',fontWeight:600}}>
            {getMealByType('Dinner') ? `${getMealByType('Dinner').calories} kcal` : '0 kcal'}
          </Badge>
          </Box>
      <Typography  sx={{p:2,overflowWrap:'anywhere',wordBreak:'break-word'}}>
        {getMealByType('Dinner') ? getMealByType('Dinner').foodItems : 'No Dinner added yet'} </Typography>
        </Stack>
      </Item>


    </Box>
    </CardContent>  </Card>
</Box>
<AddEditMealModal
        open={openMealModal}
        onClose={() => setOpenMealModal(false)}
        onSaveSuccess={loadTodayMeals}
        todayMeals={todayMeals}
      />

</Box>
    </Box>
  )
}


export default DietTracker