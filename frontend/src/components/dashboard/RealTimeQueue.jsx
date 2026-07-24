import React, { useState, useEffect } from 'react';

import {
  Card,
  CardContent,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Button,
  IconButton,
} from '@mui/material';

import {
  Person,
  AccessTime,
  MedicalServices,
  Refresh,
  Warning,
} from '@mui/icons-material';


const RealTimeQueue = () => {

  const [queueData, setQueueData] = useState([]);
  const [isConnected, setIsConnected] = useState(true);


  useEffect(() => {

    const generateQueueData = () => {

      const statuses = [
        'waiting',
        'in-consultation',
        'completed'
      ];

      const names = [
        'John Doe',
        'Jane Smith',
        'Bob Johnson',
        'Alice Brown',
        'Charlie Wilson',
        'Diana Ross'
      ];


      return names.map((name, index) => ({

        id: index + 1,

        name,

        priority:
          Math.floor(Math.random() * 5) + 5,

        waitTime:
          Math.floor(Math.random() * 30) + 5,

        status:
          statuses[
            Math.floor(
              Math.random() * statuses.length
            )
          ],

        doctor:
          index % 2 === 0
            ? 'Dr. Smith'
            : 'Dr. Jones',

        token:
          `A${String(index + 1).padStart(3,'0')}`

      }));

    };


    setQueueData(generateQueueData());


    const interval = setInterval(() => {

      setQueueData(generateQueueData());

    },10000);


    return () => clearInterval(interval);


  }, []);



  const getStatusColor = (status)=>{

    switch(status){

      case 'waiting':
        return 'warning';

      case 'in-consultation':
        return 'info';

      case 'completed':
        return 'success';

      default:
        return 'default';
    }

  };



  return (

    <Card>


      <CardContent>


        {/* HEADER */}

        <Box
          sx={{
            display:'flex',
            justifyContent:'space-between',
            alignItems:'center',
            mb:3
          }}
        >


          <Box
            sx={{
              display:'flex',
              alignItems:'center',
              gap:2
            }}
          >


            <Typography
              variant="h6"
              fontWeight={600}
            >
              Real-Time Queue
            </Typography>



            <Chip

              label={
                isConnected
                ? 'Live'
                : 'Connecting...'
              }


              size="small"


              color={
                isConnected
                ? 'success'
                : 'warning'
              }


              icon={

                <Box

                  sx={{
                    width:8,
                    height:8,
                    borderRadius:'50%',
                    bgcolor:
                    isConnected
                    ? 'success.main'
                    : 'warning.main'
                  }}

                />

              }


            />


          </Box>




          <Box>


            <IconButton size="small">

              <Refresh />

            </IconButton>



            <Button

              variant="contained"

              size="small"

              color="error"

              startIcon={<Warning />}

            >

              Emergency Override

            </Button>


          </Box>



        </Box>





        {/* STATS */}


        <Box

          sx={{
            display:'flex',
            gap:2,
            mb:3
          }}

        >


          {
            [

              {
                title:'Total Waiting',
                value:
                queueData.filter(
                  q=>q.status==='waiting'
                ).length
              },


              {
                title:'In Consultation',
                value:
                queueData.filter(
                  q=>q.status==='in-consultation'
                ).length
              },


              {
                title:'Avg. Wait Time',
                value:'18 min'
              },


              {
                title:'Doctors Available',
                value:5
              }


            ].map((item,index)=>(


              <Box

                key={index}

                sx={{

                  flex:1,

                  p:2,

                  bgcolor:'#f5f7fa',

                  borderRadius:1

                }}

              >


                <Typography

                  variant="caption"

                  color="textSecondary"

                >

                  {item.title}

                </Typography>


                <Typography

                  variant="h5"

                  fontWeight={600}

                >

                  {item.value}

                </Typography>



              </Box>


            ))

          }


        </Box>






        {/* QUEUE LIST */}


        <List

          sx={{

            maxHeight:400,

            overflow:'auto'

          }}

        >


          {

          queueData.map((item)=> (


          <ListItem


            key={item.id}


            sx={{

              mb:1,

              bgcolor:'#f8f9fa',

              borderRadius:1,

              border:'1px solid #e0e0e0'

            }}



            secondaryAction={


              <Box

                sx={{

                  display:'flex',

                  alignItems:'center',

                  gap:1

                }}

              >


                <Chip

                  label={item.status}

                  size="small"

                  color={
                    getStatusColor(item.status)
                  }

                />


                <Typography

                  variant="caption"

                  color="textSecondary"

                >

                  #{item.token}

                </Typography>


              </Box>


            }


          >



            <ListItemAvatar>


              <Avatar

                sx={{

                  bgcolor:

                  item.priority > 7

                  ? 'error.main'

                  : 'primary.main'

                }}

              >

                {
                  item.priority > 7

                  ? <Warning />

                  : <Person />

                }


              </Avatar>


            </ListItemAvatar>






            <ListItemText


              disableTypography


              primary={


                <Box

                  sx={{

                    display:'flex',

                    alignItems:'center',

                    gap:1

                  }}

                >


                  <Typography

                    fontWeight={600}

                  >

                    {item.name}

                  </Typography>



                  <Chip

                    label={
                      `Priority ${item.priority}`
                    }


                    size="small"


                    color={

                      item.priority > 7

                      ? 'error'

                      : item.priority > 5

                      ? 'warning'

                      : 'default'

                    }


                    sx={{
                      height:20
                    }}


                  />


                </Box>


              }




              secondary={


                <Box

                  sx={{

                    display:'flex',

                    alignItems:'center',

                    gap:2,

                    mt:0.5

                  }}

                >


                  <Box

                    sx={{

                      display:'flex',

                      alignItems:'center'

                    }}

                  >


                    <AccessTime

                      sx={{

                        fontSize:14,

                        mr:0.5,

                        color:'text.secondary'

                      }}

                    />


                    <Typography

                      variant="caption"

                      color="textSecondary"

                    >

                      Wait: {item.waitTime} min

                    </Typography>


                  </Box>





                  <Box

                    sx={{

                      display:'flex',

                      alignItems:'center'

                    }}

                  >


                    <MedicalServices

                      sx={{

                        fontSize:14,

                        mr:0.5,

                        color:'text.secondary'

                      }}

                    />


                    <Typography

                      variant="caption"

                      color="textSecondary"

                    >

                      {item.doctor}

                    </Typography>


                  </Box>


                </Box>


              }



            />


          </ListItem>


          ))}


        </List>



      </CardContent>


    </Card>


  );

};


export default RealTimeQueue;