import { Box, Button, Container, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import DownloadIcon from '@mui/icons-material/Download';
import {
  addLogAPI,
  getUserMealsAPI,
  getUserWaterAPI,
  getWorkoutAPI,
  updateLogAPI,
  viewAllLogsAPI
} from '../services/apiServices';

function ReportDownload() {
  const [todayMeals, setTodayMeals] = useState([]);
  const [todayWater, setTodayWater] = useState([]);
  const [todayWorkouts, setTodayWorkouts] = useState([]);

  const now = new Date();
  const todayDate = now.toLocaleDateString('en-US');
  const userId = localStorage.getItem('userId');
  const username = localStorage.getItem('username');
  const email = localStorage.getItem('email');

  useEffect(() => {
    if (userId) {
      fetchTodayData();
    }
  }, [userId]);

  const fetchTodayData = async () => {
    try {
      const mealsRes = await getUserMealsAPI(userId);
      const waterRes = await getUserWaterAPI(userId);
      const workoutsRes = await getWorkoutAPI(userId);

      if (mealsRes.status === 200) {
        setTodayMeals(mealsRes.data.filter(item => item.date === todayDate));
      }
      if (waterRes.status === 200) {
        setTodayWater(waterRes.data.filter(item => item.date === todayDate));
      }
      if (workoutsRes.status === 200) {
        setTodayWorkouts(workoutsRes.data.filter(item => item.date === todayDate));
      }
    } catch (err) {
      console.log(err);
    }
  };

  const totalCalories = todayMeals.reduce((sum, item) => sum + Number(item.calories || 0), 0);

  const totalGlasses = todayWater.reduce((sum, item) => sum + Number(item.glasses || item.waterIntake || 1), 0);
  const totalWaterMl = totalGlasses * 200;

  const totalBurned = todayWorkouts.reduce((sum, item) => sum + Number(item.calorie || item.caloriesBurned ||item.calories|| 0), 0);

  const downloadPdf = async () => {
    let canvas = await html2canvas(document.getElementById('result'), { scale: 3 });
    let imageUrl = canvas.toDataURL("image/png");

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imageUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('daily-diet-fit tracker.pdf');

    const timeZone = new Date();
    const formattedDate = `${timeZone.toLocaleDateString()},${timeZone.toLocaleTimeString()}`;

    const logData = {
      userId,
      date: todayDate,
      downloadedAt: formattedDate,
      username,
      email,
      mealsCount: todayMeals.length,
      totalCalories,
      totalGlasses,
      totalWaterMl,
      workoutsCount: todayWorkouts.length,
      totalBurned
    };

    try {
      const allLogsRes = await viewAllLogsAPI();
      const existingLog = allLogsRes.data.find(
        (item) => String(item.userId) === String(userId) && item.date === todayDate
      );

      if (existingLog) {
        const result = await updateLogAPI(existingLog.id, logData);
        if (result.status >= 200 && result.status < 300) {
          alert("Report downloaded and updated in logs!");
        }
      } else {
        const result = await addLogAPI(logData);
        if (result.status >= 200 && result.status < 300) {
          alert("Report downloaded and saved to logs!");
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Container>
      <Box sx={{ marginTop: '70px' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <Box>
            <Typography variant='h3' sx={{ color: '#050a63', fontFamily: 'fangsong', fontWeight: 800 }}>
              Today's Report
            </Typography>
          </Box>
          <Box>
            <Box sx={{ marginTop: '10px' }}>
              <Button onClick={downloadPdf}>
                Download Report<DownloadIcon />
              </Button>
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                '& > :not(style)': {
                  m: 1,
                  width: '500px',
                  height: '600px',
                },
              }}
            >
              <Paper id='result' elevation={3} sx={{ border: '2px solid #044f53' }}>
                <Box sx={{ margin: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                  <Typography sx={{ color: '#044f53', fontWeight: 600 }} variant='h4'>
                    Daily-Diet-Fit-Tracker
                  </Typography>
                  <Typography sx={{ color: 'grey', fontWeight: 500 }} variant='h6'>
                    Fitness-Report on {todayDate}
                  </Typography>
<Typography variant='body1'>
  {username && email ? `${username} | ${email}` : email || username}
</Typography>           
     </Box>

                <Box sx={{ mx: 2, p: 1 }}>
                  <Typography variant='subtitle' sx={{ fontWeight: 'bold', color: 'indigo' }}>
                    Daily Diet Summary
                  </Typography>
                  <Typography variant="body2" sx={{ p: 1, lineHeight: 1.6, textAlign: 'justify' }}>
                    Today, you logged <span style={{color:'maroon',fontSize:'20px',fontWeight:500}}> {todayMeals.length} meals</span>  , 
                    consuming a total of <span style={{color:'maroon',fontSize:'20px',fontWeight:500}}> {totalCalories} kcal</span>   across your daily diet plan.
                    Tracking your daily meals helps maintain balanced nutrition and keeps you aligned with your overall calorie goals.
                  </Typography>
                </Box>

                <Box sx={{ mx: 2, p: 1 }}>
                  <Typography variant='subtitle' sx={{ fontWeight: 'bold', color: 'indigo' }}>
                    Hydration Summary
                  </Typography>
                  <Typography variant="body2" sx={{ p: 1, lineHeight: 1.6, textAlign: 'justify' }}>
                    To maintain proper hydration and support your metabolism, you recorded a total water
                    intake of <span style={{color:'maroon',fontSize:'20px',fontWeight:500}}> {totalWaterMl} ml</span>   across
                    <span style={{color:'maroon',fontSize:'20px',fontWeight:500}}> {totalGlasses} glasses</span>   today. Staying hydrated keeps your energy levels high throughout the day.
                  </Typography>
                </Box>

                <Box sx={{ mx: 2, p: 1 }}>
                  <Typography variant='subtitle' sx={{ fontWeight: 'bold', color: 'indigo' }}>
                    Workout Summary
                  </Typography>
                  <Typography variant="body2" sx={{ p: 1, lineHeight: 1.6, textAlign: 'justify' }}>
                    You stayed committed to your fitness routine by completing
                     <span style={{color:'maroon',fontSize:'20px',fontWeight:500}}> {todayWorkouts.length}</span> 
                    workout sessions today,
                    burning an estimated<span style={{color:'maroon',fontSize:'20px',fontWeight:500}}> {totalBurned} kcal</span>. Keep up the consistency!
                  </Typography>
                </Box>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

export default ReportDownload;