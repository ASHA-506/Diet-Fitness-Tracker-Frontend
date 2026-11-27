import { Box, Typography,FormControl,FormLabel,TextField, RadioGroup, FormControlLabel, 
Select, MenuItem, Button, Card,CardContent} from '@mui/material'
import Paper from '@mui/material/Paper';
import Radio from '@mui/material/Radio';
import React, { useState } from 'react';
import PersonIcon from '@mui/icons-material/Person';
import EditNoteIcon from '@mui/icons-material/EditNote';

function CalorieCalculator() {
     const id = React.useId()
     const [formData,setFormData] = useState({
        gender:'male',
        age:'',
        height:'',
        weight:'',
        activity:'sedentary'
     })
     const [result,setResult] = useState(null)

     const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
     }
     const handleCalculate=(e)=>{
      e.preventDefault()
const w = Number(formData.weight)
const a = Number(formData.age)
const h = Number(formData.height)
const heightM = h/100
if( !formData.gender || !w || !h || !a || !formData.activity){
  alert("Please fill the form completely")
  return;
}

const BMI =( w/(heightM*heightM)).toFixed(1)

// TDEE (Total Daily Energy Expenditure) is calculated in two steps using Mifflin-St Jeor Equation:
//  step:1 BMR(Basal Metabolic Rate) 
// For Female => (10*weight in kg)+(6.25*height in cm)-(5*age in years)-161
// For male => (10*weight in kg)+(6.25*height in cm)-(5*age in years)-5

const BMR = 

formData.gender === 'male'
? 10*w + 6.25*h - 5*a + 5

:10*w + 6.25*h - 5*a - 161



const multipliers = {
  Sedentary:1.2,
  lightly:1.375,
  moderately:1.55,
  very:1.725,
  extra:1.9,

}
// step:2 TDEE = BMR * Activity Multiplier
const TDEE = Math.round(BMR*(multipliers[formData.activity] || 0))
setResult({
  TDEE:TDEE,
  BMI:BMI,
})

     }
     const handleEdit=()=>{
  setResult(null)
  setFormData({
        gender:'male',
        age:'',
        height:'',
        weight:'',
        activity:'sedentary'

  })
}

  return (

    <Box sx={{marginTop:'60px'}}  >
    
     <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 3,
          width:'45vw',
          height: 'auto',
          // minHeight:'100vh'
        },
        justifyContent:'center',
        alignItems:'center',

      }}
    >
      <Paper elevation={3}
      sx={{
                border:'1px solid #044f53',
                height:'auto',
                width:{xs:'100%',sm:'80%',md:'550px'}, 
                p:{xs:2.5,sm:4},
                borderRadius:2

      }}>
{result && result?(
<Box>
    <Box sx={{width:{xs:'100%',sm:'80%',md:'550px'},minWidth:'100px'}}>
    <Box sx={{display:'flex',flexDirection:'row',
         gap:2,alignItems:'center',justifyContent:'center',margin:2,p:1,width:'100%',
         

    }}> 
<PersonIcon sx={{fontSize:'40px',color:'#f31818'}}/> 
<Typography variant="body2"  ><span style={{color:'grey',margin:2}}>Gender:</span>{formData.gender}
<span style={{color:'grey',margin:2}}>Age:</span>{formData.age}
<span style={{color:'grey',margin:2}}>Height:</span>{formData.height}cm
<span style={{color:'grey',margin:2}}>Weight:</span>{formData.weight}kg
<span style={{color:'grey',margin:2}}>Activity:</span>{formData.activity}
</Typography>
<Button sx={{color:'#f31818'}} type='submit' onClick={handleEdit}>Edit<EditNoteIcon/></Button>
    </Box>
</Box>
<Box 
sx={{display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    width:{xs:'100%',sm:'80%',md:'550px'},
    height:'260px',
    marginX:2,
    marginY:2,
    gap:5
}}>
<Card sx={{width:'100%',height:'100%',textAlign:'center',minWidth:'100px',bgcolor:'#cdf6f4'}}>
     <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{mt:2,color:'#011615'}}>
          Your Estimated TDEE
        </Typography>
        <Typography variant='h5' sx={{fontWeight:600,color:'red'}}>{result.TDEE} calories/day</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' ,mt:2}}>
        This is the estimated number of calories you burn daily based on your inputs.
        Consuming this amount should maintain your current weight.        </Typography>
      </CardContent>
</Card>
    <Card sx={{width:'100%',height:'100%',textAlign:'center',minWidth:'100px',bgcolor:'#e1e5f8'}}>
     <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{mt:2,color:'#030924'}}>
          Your BMI
        </Typography>
        <Typography sx={{mt:0,color:'red',fontWeight:600}} variant='h5'>{result.BMI} kg/m<sup>2</sup></Typography>
<Typography  variant="body2" sx={{ color: 'text.secondary' ,mt:2}}>
<span style={{fontWeight:500}}>BMI Categories</span><br/>
Underweight:Below 18.5<br/>
Normal Weight:18.5-24.9
Overweight:25.0 - 29.9
Obesity:30.0 and above
</Typography>
      </CardContent>

</Card>


</Box>
 

</Box>):(
        <Box sx={{margin:1}}>
            <Typography variant='h4'sx={{marginX:1,fontFamily:'fangsong',color:'red',fontWeight:'600'}}>
Calorie Calculator
</Typography>
<Typography sx={{font:'caption',marginX:1,marginY:3,color:'grey'}}>
Calculate your Body Mass Index (BMI) and Total Daily Energy Expenditure (TDEE) to understand your health metrics
 and visualize how different calorie intakes affect your weight over time.
</Typography>
 <FormControl sx={{margin:1}}>
      <FormLabel  id={`${id}-label`}>Gender</FormLabel>
      <RadioGroup row aria-labelledby={`${id}-label`} name="gender" value={formData.gender} onChange={handleChange}>
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
      </RadioGroup>
    </FormControl>
     <Box
      sx={{mt:2}}
      component="form"
    //   sx={{ '& > :not(style)': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
      fullWidth


    >
      <FormLabel sx={{mt:1}}>Age(years)</FormLabel><br/>
      <TextField id="age" type='number'
      name='age'
      value={formData.age}
      onChange={handleChange}
 />
    </Box>
     <Box
      sx={{mt:2}}
      component="form"
    //   sx={{ '& > :not(style)': { m: 1, width: '55ch' } }}
    fullWidth
      noValidate
      autoComplete="off"

    >
      <FormLabel sx={{mt:1}}>Height in Centimeters</FormLabel><br/>
      <TextField id="height" type='number'
      name='height'
      onChange={handleChange}
      value={formData.height}
 />
    </Box>
         <Box sx={{mt:2}}
      component="form"
    //   sx={{ '& > :not(style)': { m: 1, width: '55ch' } }}
      noValidate
      autoComplete="off"
      fullWidth
      
    >
      <FormLabel >Weight in KiloGram</FormLabel><br/>
      <TextField id="weight" type='number'
      name='weight'
      value={formData.weight}
      onChange={handleChange}

 />
    </Box>

<Box  sx={{mt:2}}>
        <FormLabel sx={{margin:0,mt:1}} id='activity-label'>Activity Level</FormLabel><br/>
<FormLabel sx={{margin:0}} disabled>Choose the option that best describes your typical weekly activity.</FormLabel>

             <FormControl
         
    //   component="form"
    //   sx={{ '& > :not(style)': { m: 1, width: '55ch' } }}
    fullWidth
>

    <Select id="activity" 
    labelId='activity-label'
    name='activity'
    value={formData.activity}
    onChange={handleChange}

>

    <MenuItem value='sedentary'>Sedentary(little to no exercise)</MenuItem>
    <MenuItem value='lightly'>Lightly Active(light exercise 1-3 days/week)</MenuItem>
    <MenuItem value='moderately'>Moderately Active(moderate exercise 3-5 days/week)</MenuItem>
    <MenuItem value='very'>Very Active(intense exercise 6-7 days/week)</MenuItem>
    <MenuItem value='extra'>Extra Active (very intense exercise,sports,job etc.)</MenuItem>

</Select>
    </FormControl>

</Box>
        <Button fullWidth sx={{mt:3,border:'1px solid #044f53',bgcolor:'#044f53',
          color:'white',textAlign:'center'}} onClick={handleCalculate}>Calculate</Button>


        </Box>
)}
      </Paper>
    </Box>


    </Box>
  )
}

export default CalorieCalculator