import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import LandingPageIcon from "@mui/icons-material/Public";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MobileAppIcon from "@mui/icons-material/PhoneIphone";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import Logo from "../../components/navbar/logo";
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import Footer from "../../components/footer/footer";
import UserPersonall from "./user-persons";

export default function AboutProject() {
  const navigate = useNavigate();

  return (
    <Box
       sx={{
    bgcolor: "#fff",
    color: "#000",
    backgroundImage: "url(/oval.png)",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "top left",
    backgroundSize: "800px auto",
    minHeight: "100vh",
    width: "100%",
  }}

    >
      <Box
        sx={{
          display: "flex",
        }}
      >
        {/* العمود اليسار */}
        <Grid item xs={12} md={6} sx={{ pl: 8, pr: 1,py:6, width:"70%" }}>
          {/* سهم الرجوع + اللوغو */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <IconButton onClick={() => navigate("/")} sx={{ mr: 1 }}>
              <ArrowBackIosNewIcon sx={{ color: "#aaa", fontSize: "1rem" }} />
            </IconButton>
            <Logo />
          </Box>
             <Typography variant="body2" sx={{fontFamily:'unset', color:'#666', mb:9}}>
            About Project
          </Typography>
         
         <Box sx={{display:'flex', flexDirection:{xs:'column', md:'row'}, gap:'0.5rem'}}>

          <Typography
            variant="body1"
            sx={{
              bgcolor: "#000",
              color: "#fff",
              display: "inline-block",
              px: 2,
              py: 1,
              ml:2,
              borderRadius: "6px",
              fontWeight: "bold",
              mb: 8,
     

            }}
          >
            The project includes:
          </Typography>
          <Typography sx={{border:"dash 2px #000",color:'#dedede', fontWeight:'bold', pt:'0.2rem' }}>---------------------------------------------------------------------------------</Typography>

         </Box>
  
          <Typography variant="body1" sx={{ lineHeight: 2.8, color: "#333" }}>
            Express Syria is an integrated digital system that aims to enhance
            the <br/> experience of <br/> shipping parcels locally within Syria and
            internationally to all countries,<br/> through user-friendly interfaces
            and a design that reflects<br/> the professionalism of the service.
          </Typography>
        </Grid>

        {/* العمود اليمين: صورة + بطاقات */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            position: "relative",
            display: "flex",
            justifyContent: "flex-end",
            width:'40%',
            pr: -10, 
          }}
        >
          {/* الصورة */}
          <Box
            component="img"
            src="/more4.webp"
            alt="Boxes"
            sx={{
              width: "100%",
              objectFit:"cover",
              borderRadius: 0,
              m: 0,
              p: 0,
              display: "block",
            }}
          />

          {/* البطاقات فوق الصورة */}
          <Box
            sx={{
              position: "absolute",
              top: "23%",
              left: "-20%",
              display: "flex",
              flexDirection: "column",
              gap: 1,
              width: "55%",
            }}
          >
            <Card
              sx={{
                p: 1.5,
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                boxShadow: 2,
              }}
            >
                  <KeyboardDoubleArrowRightIcon
                sx={{
                  position: "absolute",
                  left: -65,
                  top: "21%",
                  transform: "translateY(-50%)",
                  color: "#0118D8",
                  fontSize: "2.2rem",
                }}
              />
              <LandingPageIcon sx={{ color: "#1976d2", mt: 0.5 }} />
              <CardContent sx={{ p: 0 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold", color:"#0118D8" }}>
                  Landing Page
                </Typography>
                <Typography variant="body2" color="#0118D8">
                  A marketing interface that showcases Express Syria’s benefits
                  and services in an attractive way.
                </Typography>
              </CardContent>
            </Card>

            <Card
              sx={{
                p: 1.5,
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                bgcolor: "#0118D8",
                color: "#fff",
                boxShadow: 2,
              }}
            >
                 <KeyboardDoubleArrowRightIcon
                sx={{
                  position: "absolute",
                  left: -65,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#0118D8",
                  fontSize: "2.2rem",
                }}
              />
              <DashboardIcon sx={{ mt: 0.5 }} />
              <CardContent sx={{ p: 0 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                  Dashboard
                </Typography>
                <Typography variant="body2">
                  Integrated control panel for employees and supervisors.
                </Typography>
              </CardContent>
            </Card>

            <Card
              sx={{
                p: 1.5,
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                boxShadow: 2,
              }}
            >
                  <KeyboardDoubleArrowRightIcon
                sx={{
                  position: "absolute",
                  left: -65,
                  top: "80%",
                  transform: "translateY(-50%)",
                  color: "#0118D8",
                  fontSize: "2.2rem",
                }}
              />
              <MobileAppIcon sx={{ color: "#0118D8", mt: 0.5 }} />
              <CardContent sx={{ p: 0 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold" , color:"#0118D8" }}>
                  Download Mobile app
                </Typography>
                <Typography variant="body2" color="#0118D8">
                  A customer app that allows you to easily track shipments,
                  manage parcels, and communicate with service centers.
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Box>
      <UserPersonall/>
      <Footer/>
    </Box>
  );
}
