import { Box, Container, IconButton } from '@mui/material'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { Link } from 'react-router-dom'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect,useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);


function Home() {
// ------------AOS ANIMATION-------------------------------
useEffect(() => {
  AOS.init({ duration: 1500,once:false,mirror:'true'})
  AOS.refresh()
}, []);

// ------------GSAP ANIMATION------------------------------
const main = useRef();

  const scrollTo = () => {
    gsap.to(window, { duration:4.5, scrollTo: '.box-c', ease: 'power2.inOut' });
  };

  useGSAP(
    () => {
      gsap.from('.box-c', {
        y: 60,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.box-c',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    },
    { scope: main }
  );// ------------------------------------------------------------------------

function srcset(image, size, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${size * cols}&h=${
      size * rows
    }&fit=crop&auto=format&dpr=2 2x`,
  };
}

  return (

    <Container>
      <div  id="smooth-wrapper" ref={main}>
      <div  id="smooth-content">

      <Box data-aos="fade-left" sx={{width:'100%',height:'auto',
   marginTop:"120px",
    }}>
        <Typography variant='h3'><b>Welcome to Daily-Diet-Fit-Tracker</b></Typography>
<Box sx={{display:'flex',flexDirection:'row',justifyContent:'space-between'}}>        <Typography variant='h6'>Your All-In-One Partner for Diet, Hydration, and Fitness</Typography>
        <IconButton  className="button" onClick={scrollTo}>Scroll Down<KeyboardArrowDownIcon sx={{fontSize:'40px',color:'#044f53'}} /></IconButton>
</Box>
      </Box>
          <div className="box box-a gradient-blue" data-speed="0.5">
               <Box  data-aos="fade-right"  sx={{width:'100%',height:'auto',
  //  border:'3px solid #044f53',
   marginTop:5,
    // boxShadow:'0 2px 5px white'
    }}>
   <ImageList
      sx={{ width:'100%' }}
      variant="quilted"
      cols={8}
      rowHeight={90}
      
      
    >
      {itemData.map((item,index) => (
        <ImageListItem key={item.img} cols={item.cols || 1} rows={item.rows || 1} data-aos='zoom-1n' data-aos-delay={index*100}>
          <img
            {...srcset(item.img, 121, item.rows, item.cols)}
            alt={item.title}
            loading="lazy"
          />
        </ImageListItem>
      ))}
    </ImageList>
</Box>

<Box data-speed="0.8" sx={{width:'100%',height:'auto',
   marginTop:5,
    }} >
  <Typography  sx={{ color: 'secondary',fontSize:'18px',p:2 }}>

At Daily-Diet-Fit-Tracker, we believe that nutrition and physical activity go hand-in-hand. Whether you are
 aiming to build muscle, shed body fat, boost your daily endurance, or simply build healthier 
everyday habits, we are here to help you bridge the gap between what you eat and how you move.
<Button variant='contained' component={Link} to="/calorie" sx={{margin:1,backgroundColor: '#044f53',color:'white'}}> GET STARTED</Button>
  </Typography>


  <Typography variant='h6' sx={{margin:2}}> <b> What We Help You Track:</b>  </Typography>
  <Box sx={{ color: 'secondary',fontSize:'18px',p:2 }}>
<ul style={{listStyle:'none'}} >
  <li>🍎<b> Tailored Nutrition & Diet:</b> Plan your meals, understand your macronutrients (carbs, proteins, and fats), and discover how what you eat Directly dictates your training performance and recovery speed.
</li>
<li>💪 <b>Actionable Workout Plans:</b> Track your daily exercises, routines, and physical activity to stimulate strength, adaptation, and better cardiovascular health.
</li>
<li>💧<b> Smart Hydration Monitoring:</b> Keep your body operating at its peak by logging your water and electrolyte intake to prevent fatigue, cramping, and performance drops.
</li>
<li>📅 <b>Personalized Schedules:</b> Maintain consistency with structured plans that fit your busy lifestyle, ensuring you never miss a meal, workout, or rest day.
</li>
<li>📈<b> Progress History:</b> Celebrate your journey by looking back at your trends, patterns, and body composition improvements over time.
</li>
</ul>



  </Box>
</Box>


          </div>

          <div className="box box-c gradient-purple" data-speed="3.5">
                  <Box
      sx={{
        width:'auto',
        height:'auto',
        marginTop:5

      }}
      
      >
 <Card sx={{Width:'100%' }}>
      <CardMedia
        sx={{ height:'600px' ,
          
        }}
        image="https://www.plus100years.com/wp-content/uploads/2023/06/How-Your-Diet-Affects-Your-Fitness-Level-The-Importance-of-a-Healthy-Diet_0.png"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div" style={{p:2}}>
                  Diet controls your fitness progress by supplying the fuel, raw materials, and recovery resources your body needs:


        </Typography>
        <Box  sx={{ color: 'secondary',fontSize:'20px',p:2 }}>
          <ul>
          <li><b>Energy & Stamina:</b> Carbohydrates refill muscle glycogen for high-intensity training, while healthy fats provide sustained energy for endurance.</li>
          <li><b>Muscle Repair & Growth:</b> Dietary protein supplies amino acids to rebuild torn muscle fibers stronger after resistance training.</li>
          <li><b>Faster Recovery:</b> Micronutrients (vitamins, minerals) and antioxidants reduce exercise-induced inflammation, easing muscle soreness.</li>
          <li><b>Optimal Performance:</b> Adequate hydration and electrolytes prevent early fatigue, muscle cramps, and power drops.</li>
          <li><b>Body Composition:</b> Managing caloric intake dictates whether you shed body fat or add lean mass, directly shaping overall strength-to-weight ratio.</li>
          </ul>

        </Box>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>

      </Box>

          </div>


<div className="line"></div>

</div>
</div>
    </Container>
  )
}

const itemData = [

   {
    img: 'https://i.pinimg.com/736x/e5/a0/09/e5a009e774be39b8803d3d07427e2f03.jpg',
    title: 'balance',
    cols: 2,
    rows:3,
  },
  {
    img: 'https://i.pinimg.com/1200x/30/60/4d/30604d0ae31cf355a73fe757ae2ba95c.jpg',
    title: 'health food fitness',
    rows: 3,
    cols: 2,
  },
  {
    img: 'https://i.pinimg.com/1200x/b1/99/a8/b199a8c5da7894db9ef4932c657f1cf5.jpg',
    title: 'good food good mood',
    rows:2,
    cols:2,
  },
 
  {
    img: 'https://i.pinimg.com/736x/ea/a0/b6/eaa0b6dddd0fa9612dd4d47a97678267.jpg',
    title: 'fruits+',
    cols: 2,
    rows:3,
  },
  {
    img: 'https://i.pinimg.com/736x/d3/14/df/d314dfeafb8e7f0f4bf134a24def6a48.jpg',
    title: 'Honey',
    author: '@arwinneil',
    rows: 1,
    cols: 1,
  },
  {
    img: 'https://i.pinimg.com/736x/f4/cd/ce/f4cdce937996881109c74d63987d01a1.jpg',
    title: 'Basketball',
  },
  {
    img: 'https://i.pinimg.com/736x/68/ad/96/68ad96086b03aafdf44ec8f059263be3.jpg',
    title: 'gym',
    rows: 3,
    cols: 2,

    
  },
  {
    img: 'https://i.pinimg.com/1200x/c7/80/73/c78073ec81f43823ef2b4733fce93a17.jpg',
    title: 'water',
    rows: 3,
    cols: 2,
  },
  {
    img: 'https://i.pinimg.com/736x/11/6f/ec/116fec40247fa19aab7b126122ca6d4a.jpg',
    title: 'exercise',
        rows: 3,
    cols: 2,

  },
  {
    img: 'https://i.pinimg.com/736x/dd/95/74/dd9574a2e4fcf20561c63e50a7e7562c.jpg',
    title: 'sun',
            rows: 3,
    cols: 2,

  },
  // {
  //   img: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6',
  //   title: 'Bike',
  //   cols: 2,
  // },
];

export default Home