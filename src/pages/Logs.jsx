import { Box, Container, IconButton, Typography} from '@mui/material';
import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import DeleteIcon from '@mui/icons-material/Delete';
import { deleteLogAPI, viewAllLogsAPI } from '../services/apiServices';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';


function Logs() {
  const [logs, setLogs] = useState([]);
  const userId = localStorage.getItem('userId');
  const [page,setPage] = useState(1)
//   const totalPages = Math.ceil(logs.length/2)
  const currentLogs = logs.slice((page-1)*2,page*2)
  useEffect(() => {
    fetchAllLogs();
  }, [userId]);

  const fetchAllLogs = async () => {
    try {
      const response = await viewAllLogsAPI();
      if (response.status === 200) {
        const userLogs = response.data.filter(item => item.userId === userId);
        setLogs(userLogs.reverse());
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteLog = async (id) => {
    try {
      const response = await deleteLogAPI(id);
      if (response.status >= 200 && response.status < 300) {
        fetchAllLogs();
      }
    } catch (err) {
      console.log(err);
    }
  };
  const handlePageChange = (event,value) =>{
  setPage(value)
  }
  return (
    <Container>
      <Box sx={{ marginTop: '70px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: '10px', mb: '20px' }}>
          <Typography variant='h3' sx={{ color: '#050a63', fontFamily: 'fangsong', fontWeight: 800 }}>
            Your Daily Logs
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            '& > :not(style)': {
              m: 2,
              width: '500px',
              minHeight: '550px',
            },
          }}
        >
          {logs.length > 0 ? (
            currentLogs.map((log) => (
              <Paper key={log.id} elevation={3} sx={{ border: '2px solid #044f53', position: 'relative' }}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
                  <IconButton onClick={() => handleDeleteLog(log.id)} color="error">
                    <DeleteIcon />
                  </IconButton>
                </Box>

                <Box sx={{ mx: 3, mb: 2, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                  <Typography sx={{ color: '#044f53', fontWeight: 600 }} variant='h4'>
                    Daily-Diet-Fit-Tracker
                  </Typography>
                  <Typography sx={{ color: 'grey', fontWeight: 500 }} variant='h6'>
                    Fitness-Report on {log.date}
                  </Typography>
                  <Typography variant='caption' sx={{ color: 'text.secondary' }}>
                    Saved on: {log.downloadedAt}
                  </Typography>
                  <Typography variant='body1'>
                    {log.username} || {log.email}
                  </Typography>
                </Box>

                <Box sx={{ mx: 2, p: 1 }}>
                  <Typography variant='subtitle1' sx={{ fontWeight: 'bold', color: 'indigo' }}>
                    Daily Diet Summary
                  </Typography>
                  <Typography variant="body2" sx={{ p: 1, lineHeight: 1.6, textAlign: 'justify' }}>
                    You logged {log.mealsCount} meals, consuming a total of {log.totalCalories} kcal across your daily diet plan.
                    {log.mealsCount > 0 && ` Your logged food items include ${log.mealNames}.`}
                  </Typography>
                </Box>

                <Box sx={{ mx: 2, p: 1 }}>
                  <Typography variant='subtitle1' sx={{ fontWeight: 'bold', color: 'indigo' }}>
                    Hydration Summary
                  </Typography>
                  <Typography variant="body2" sx={{ p: 1, lineHeight: 1.6, textAlign: 'justify' }}>
                    You recorded a total water intake of {log.totalWaterMl} ml across {log.totalGlasses} glasses.
                  </Typography>
                </Box>

                <Box sx={{ mx: 2, p: 1 }}>
                  <Typography variant='subtitle1' sx={{ fontWeight: 'bold', color: 'indigo' }}>
                    Workout Summary
                  </Typography>
                  <Typography variant="body2" sx={{ p: 1, lineHeight: 1.6, textAlign: 'justify' }}>
                    You completed {log.workoutsCount} workout sessions
                    {log.workoutsCount > 0 ? ` (${log.workoutNames})` : ''}, burning an estimated {log.totalBurned} kcal.
                  </Typography>
                </Box>
              </Paper>
            ))
          ) : (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
              <Typography variant='h6' sx={{ color: 'grey' }}>
                No downloaded reports found in your history yet.
              </Typography>
            </Box>

          )}
        </Box>
        {logs.length > 0 && (
          <Stack spacing={2} sx={{ alignItems: 'center', mt: 4, mb: 3 }}>
            <Pagination
              count={5}
              page={page}
              onChange={handlePageChange}
              color="primary"
            />
          </Stack>
        )}
      </Box>
    </Container>
  )
}

export default Logs