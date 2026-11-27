import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import {TextField,Stack,MenuItem, Typography} from '@mui/material';
import { addMealAPI, updateMealAPI } from '../services/apiServices';
import { useState ,useEffect} from 'react';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  margin:3,
  p: 4,
};

function AddEditMealModal({open,onClose,onSaveSuccess, todayMeals = [] }) {
  const [mealType, setMealType] = useState('Breakfast');
  const [foodItems, setFoodItems] = useState('');
  const [calories, setCalories] = useState('');


useEffect(() => {
    if (open) {
     const todayDate = new Date().toLocaleDateString('en-US')
     const existing = todayMeals.find(
      (item)=>item.mealType===mealType && item.date === todayDate
     )
     if(existing){
      setFoodItems(existing.foodItems)
      setCalories(setCalories,calories)
     }else{
      // setMealType('Breakfast');
      setFoodItems('');
      setCalories('');

     }
    }
  }, [open,mealType,todayMeals]);
  
  const handleAddMeal = async () => {
    if (!foodItems || !calories) {
      alert("Please fill the form completely!");
      return;
    }
    const userId = localStorage.getItem('userId');
// const todayDate = new Date().toISOString().split('T')[0];
const todayDate = new Date().toLocaleDateString('en-US')


  const reqBody = {
      userId: userId,
      date: todayDate,
      mealType: mealType,
      foodItems: foodItems,
      calories: Number(calories)
    };
    try {
      const existingMeal = todayMeals.find(
        (item) => item.mealType === mealType && item.date === todayDate
      );

      if (existingMeal) {
        await updateMealAPI(existingMeal.id, reqBody);
      } else {
        await addMealAPI(reqBody);
      }

      if (onSaveSuccess) {
        onSaveSuccess();

      }

      onClose();
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div>
       <Modal
       open={open}
       onClose={onClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography variant='h5' sx={{margin:2}}>ADD EDIT MEALS</Typography>

<Stack spacing={2} sx={{ mt: 1 }}>
          <TextField value={mealType}
           onChange={(e) => setMealType(e.target.value)} select label="Meal Type" fullWidth size="small">
            <MenuItem value="Breakfast">Breakfast</MenuItem>
            <MenuItem value="Mid Snack">Mid Snack</MenuItem>
            <MenuItem value="Lunch">Lunch</MenuItem>
            <MenuItem value="4Pm Snack">4Pm Snack</MenuItem>
            <MenuItem value="Dinner">Dinner</MenuItem>
          </TextField>

          <TextField value={foodItems}
            onChange={(e) => setFoodItems(e.target.value)} label="Food Items" fullWidth size="small" />
          <TextField value={calories}
            onChange={(e) => setCalories(e.target.value)} label="Calories (kcal)" type="number" fullWidth size="small" />
        </Stack>
        <Button sx={{margin:2}} onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button sx={{margin:2}} color="inherit" onClick={handleAddMeal}>
          Save
        </Button>
        </Box>
      </Modal>
    </div>
  )
}

export default AddEditMealModal