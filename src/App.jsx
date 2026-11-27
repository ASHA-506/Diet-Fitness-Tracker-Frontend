import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import DietTracker from "./pages/DietTracker"
import WorkoutTracker from "./pages/WorkoutTracker"
import WaterTracker from "./pages/WaterTracker"
import CalendarSchedule from "./pages/CalendarSchedule"
import { Route, Routes, useLocation } from "react-router-dom"
import { useState } from "react"
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material"
import RegisterLogin from "./pages/RegisterLogin"
import CalorieCalculator from "./pages/CalorieCalculator"
import ReportDownload from "./pages/ReportDownload"
import Logs from "./pages/Logs"



function App() {
const [darkMode,setDarkMode]=useState(false)
const theme = createTheme({
  palette:{
    mode:darkMode?"dark":"light"
  }
})

const location = useLocation()
const hideHeader = location.pathname === '/';
const hideFooter = location.pathname === '/'
  return (
    <>
<ThemeProvider theme={theme}>
  <CssBaseline/>
    {!hideHeader&& <Header  darkMode={darkMode} setDarkMode={setDarkMode}/>}
  <Routes>
        <Route path="/" element={<RegisterLogin/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/calorie" element={<CalorieCalculator/>} />
        <Route path="/diet" element={<DietTracker/>} />
        <Route path="/workout" element={<WorkoutTracker/>} />
        <Route path="/water" element={<WaterTracker/>} />
        <Route path="/schedule" element={<CalendarSchedule/>} />
        <Route path="/report" element={<ReportDownload/>} />
        <Route path="/logs" element={<Logs/>} />
      </Routes>

     {!hideFooter&& <Footer/>}

</ThemeProvider>
    </>
  )
}

export default App
