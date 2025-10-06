import React from 'react'
import { Box, Button, Card, CardContent, Grid, IconButton, Typography } from '@mui/material'
import LogoutIcon from '@mui/icons-material/Logout'
import InsightsIcon from '@mui/icons-material/Insights'
import GroupIcon from '@mui/icons-material/Group'
import SecurityIcon from '@mui/icons-material/Security'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import useAuth from '../hooks/useAuth'

const stats = [
  {
    label: 'Active Users',
    value: '1,245',
    change: '+12.4%',
    icon: <GroupIcon fontSize='large' color='primary' />
  },
  {
    label: 'Daily Sessions',
    value: '3,578',
    change: '+8.2%',
    icon: <InsightsIcon fontSize='large' color='primary' />
  },
  {
    label: 'Security Checks',
    value: '98%',
    change: '+3.1%',
    icon: <SecurityIcon fontSize='large' color='primary' />
  }
]

const upcoming = [
  {
    title: 'System audit',
    description: 'Review latest security reports and system logs',
    status: 'Scheduled'
  },
  {
    title: 'Team onboarding',
    description: 'Prepare resources for new team members',
    status: 'Pending'
  },
  {
    title: 'Performance review',
    description: 'Analyze past quarter metrics and feedback',
    status: 'In progress'
  }
]

const Dashboard = () => {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#0F172A', py: 6, px: { xs: 2, md: 6 } }}>
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 4, background: 'linear-gradient(145deg, rgba(59, 130, 246, 0.2), rgba(14, 165, 233, 0.15))', color: 'white', boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.8)' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
              <Box>
                <Typography variant='h4' fontWeight={700} gutterBottom>
                  Welcome back, {user?.name}
                </Typography>
                <Typography variant='body1' color='rgba(255,255,255,0.7)'>
                  Track system metrics, monitor activity, and manage your team with ease.
                </Typography>
              </Box>
              <Button
                variant='contained'
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, py: 1.2 }}
              >
                Log out
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {stats.map((stat) => (
          <Grid item xs={12} md={4} key={stat.label}>
            <Card sx={{ borderRadius: 4, background: '#111C3D', color: 'white', boxShadow: '0 20px 45px -15px rgba(17, 28, 61, 0.8)' }}>
              <CardContent>
                <Box display='flex' justifyContent='space-between' alignItems='center'>
                  {stat.icon}
                  <Typography variant='subtitle2' color='rgba(255,255,255,0.6)'>
                    {stat.change}
                  </Typography>
                </Box>
                <Typography variant='h5' fontWeight={700} mt={2}>
                  {stat.value}
                </Typography>
                <Typography variant='body2' color='rgba(255,255,255,0.6)'>
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}

        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 4, background: '#111C3D', color: 'white', boxShadow: '0 20px 45px -15px rgba(17, 28, 61, 0.8)' }}>
            <CardContent>
              <Typography variant='h6' fontWeight={700} mb={3}>
                Upcoming tasks
              </Typography>
              {upcoming.map((item) => (
                <Box key={item.title} display='flex' alignItems='center' justifyContent='space-between' mb={2}>
                  <Box>
                    <Typography variant='subtitle1' fontWeight={600}>
                      {item.title}
                    </Typography>
                    <Typography variant='body2' color='rgba(255,255,255,0.6)'>
                      {item.description}
                    </Typography>
                  </Box>
                  <Button variant='outlined' color='primary' sx={{ borderRadius: 2, textTransform: 'none', borderColor: 'rgba(59, 130, 246, 0.4)', color: 'white' }}>
                    {item.status}
                  </Button>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 4, background: '#111C3D', color: 'white', boxShadow: '0 20px 45px -15px rgba(17, 28, 61, 0.8)' }}>
            <CardContent>
              <Box display='flex' alignItems='center' justifyContent='space-between'>
                <Typography variant='h6' fontWeight={700}>
                  System health
                </Typography>
                <IconButton sx={{ color: 'rgba(34, 197, 94, 0.8)' }}>
                  <CheckCircleIcon />
                </IconButton>
              </Box>
              <Typography variant='body2' color='rgba(255,255,255,0.6)' mt={1}>
                All systems are operational with no outstanding alerts.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard