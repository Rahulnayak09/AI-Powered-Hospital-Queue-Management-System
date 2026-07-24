import React, { useState } from 'react';

import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Box,
  InputBase,
  alpha,
  styled,
} from '@mui/material';

import {
  Menu as MenuIcon,
  Search,
  Notifications,
  Person,
  Settings,
  Logout,
} from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';



const SearchBar = styled('div')(({ theme }) => ({

  position: 'relative',

  borderRadius: theme.shape.borderRadius,

  backgroundColor: alpha(theme.palette.common.white, 0.15),

  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },

  marginRight: theme.spacing(2),

  marginLeft: theme.spacing(3),

  width: 300,

}));



const SearchIconWrapper = styled('div')(({ theme }) => ({

  padding: theme.spacing(0,2),

  height:'100%',

  position:'absolute',

  pointerEvents:'none',

  display:'flex',

  alignItems:'center',

  justifyContent:'center',

}));



const StyledInputBase = styled(InputBase)(({theme})=>({

  color:'inherit',

  width:'100%',

  '& .MuiInputBase-input':{

    padding:theme.spacing(1,1,1,0),

    paddingLeft:`calc(1em + ${theme.spacing(4)})`,

    width:'100%',

  }

}));




const Navbar = ({onMenuClick}) => {


const {user,logout}=useAuth();

const navigate=useNavigate();



const [anchorEl,setAnchorEl]=useState(null);

const [notificationAnchor,setNotificationAnchor]=useState(null);


const [searchTerm,setSearchTerm]=useState("");




// Profile menu

const handleProfileMenu=(event)=>{

setAnchorEl(event.currentTarget);

};



const handleClose=()=>{

setAnchorEl(null);

};



// Logout

const handleLogout=()=>{

logout();

navigate('/login');

};




// Notification

const handleNotificationClick=(event)=>{

setNotificationAnchor(event.currentTarget);

};


const handleNotificationClose=()=>{

setNotificationAnchor(null);

};




// Search

const handleSearch=(event)=>{

if(event.key==="Enter" && searchTerm.trim()){


navigate(
`/patients/list?search=${searchTerm}`
);


}

};




return (

<AppBar
position="fixed"
sx={{
zIndex:(theme)=>theme.zIndex.drawer+1
}}
>


<Toolbar>


<IconButton

color="inherit"

edge="start"

onClick={onMenuClick}

sx={{mr:2}}

>

<MenuIcon/>

</IconButton>





<Box

sx={{
display:'flex',
alignItems:'center',
flexGrow:1
}}

>


<img

src={logo}

alt="Hospital Logo"

style={{
height:40,
marginRight:12
}}

/>


<Typography

variant="h6"

sx={{
fontWeight:700
}}

>

AI Hospital System

</Typography>


</Box>





{/* SEARCH */}

<SearchBar>


<SearchIconWrapper>

<Search/>

</SearchIconWrapper>



<StyledInputBase

placeholder="Search patients, doctors..."

value={searchTerm}

onChange={(e)=>
setSearchTerm(e.target.value)
}

onKeyDown={handleSearch}


/>


</SearchBar>





{/* Notifications */}


<IconButton

color="inherit"

onClick={handleNotificationClick}

>


<Badge

badgeContent={4}

color="error"

>

<Notifications/>

</Badge>


</IconButton>




<Menu

anchorEl={notificationAnchor}

open={Boolean(notificationAnchor)}

onClose={handleNotificationClose}

>


<MenuItem onClick={handleNotificationClose}>

<Box>

<Typography variant="subtitle2">

New Patient Registered

</Typography>

<Typography variant="caption">

John Doe - 2 mins ago

</Typography>

</Box>

</MenuItem>



<MenuItem onClick={handleNotificationClose}>

<Box>

<Typography variant="subtitle2">

Emergency Alert

</Typography>

<Typography variant="caption">

Patient critical condition

</Typography>

</Box>

</MenuItem>



</Menu>






{/* USER */}


<IconButton

color="inherit"

onClick={handleProfileMenu}

>


<Avatar

sx={{
width:32,
height:32,
bgcolor:'secondary.main'
}}

>

{
user?.name?.charAt(0)
||
user?.username?.charAt(0)
||
'U'
}

</Avatar>


</IconButton>





<Menu

anchorEl={anchorEl}

open={Boolean(anchorEl)}

onClose={handleClose}

>


<MenuItem onClick={handleClose}>

<Person sx={{mr:1}}/>

Profile

</MenuItem>



<MenuItem onClick={handleClose}>

<Settings sx={{mr:1}}/>

Settings

</MenuItem>



<MenuItem

onClick={handleLogout}

sx={{
color:'error.main'
}}

>

<Logout sx={{mr:1}}/>

Logout

</MenuItem>


</Menu>



</Toolbar>


</AppBar>

);


};


export default Navbar;