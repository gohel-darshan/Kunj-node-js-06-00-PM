import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Box, Button, Card, CardContent, Grid, TextField, Typography } from '@mui/material'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import ParticlesBackground from '../ui/ParticlesBackground'
import useAuth from '../hooks/useAuth'

const signUpSchema = yup.object({
  name: yup.string().min(3, 'Minimum 3 characters').required('Name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Minimum 6 characters')
    .matches(/[A-Z]/, 'Include at least one uppercase letter')
    .matches(/[0-9]/, 'Include at least one number')
})

const SignUp = () => {
  const navigate = useNavigate()
  const { signup } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: yupResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: ''
    }
  })

  const onSubmit = async (values) => {
    try {
      await signup(values)
      toast.success('Account created! Please sign in.')
      reset()
      setTimeout(() => navigate('/'), 1200)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to create account')
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#020617',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <ParticlesBackground />
      <ToastContainer position='top-right' autoClose={2000} hideProgressBar theme='dark' />
      <Card sx={{ maxWidth: 820, width: '100%', zIndex: 1, borderRadius: 4, backdropFilter: 'blur(8px)', background: 'rgba(15, 23, 42, 0.75)', boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.8)' }}>
        <CardContent sx={{ p: 6 }}>
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Typography variant='h4' component='h1' color='white' fontWeight={700} gutterBottom>
                Create an Account
              </Typography>
              <Typography variant='body2' color='rgba(255,255,255,0.6)' mb={4}>
                Join the platform and explore a tailored experience.
              </Typography>
              <Box component='form' onSubmit={handleSubmit(onSubmit)} noValidate>
                <TextField
                  margin='normal'
                  fullWidth
                  label='Full Name'
                  variant='outlined'
                  autoComplete='name'
                  color='primary'
                  focused
                  InputLabelProps={{ style: { color: 'rgba(255,255,255,0.8)' } }}
                  inputProps={{ style: { color: 'white' } }}
                  {...register('name')}
                  error={Boolean(errors.name)}
                  helperText={errors.name?.message}
                />
                <TextField
                  margin='normal'
                  fullWidth
                  label='Email Address'
                  variant='outlined'
                  type='email'
                  autoComplete='email'
                  color='primary'
                  focused
                  InputLabelProps={{ style: { color: 'rgba(255,255,255,0.8)' } }}
                  inputProps={{ style: { color: 'white' } }}
                  {...register('email')}
                  error={Boolean(errors.email)}
                  helperText={errors.email?.message}
                />
                <TextField
                  margin='normal'
                  fullWidth
                  label='Password'
                  variant='outlined'
                  type='password'
                  autoComplete='new-password'
                  color='primary'
                  focused
                  InputLabelProps={{ style: { color: 'rgba(255,255,255,0.8)' } }}
                  inputProps={{ style: { color: 'white' } }}
                  {...register('password')}
                  error={Boolean(errors.password)}
                  helperText={errors.password?.message}
                />
                <Button
                  type='submit'
                  fullWidth
                  size='large'
                  variant='contained'
                  sx={{ mt: 3, borderRadius: 2, textTransform: 'none', fontWeight: 600, py: 1.5 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Creating account...' : 'Create Account'}
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  background: 'linear-gradient(145deg, rgba(59, 130, 246, 0.3), rgba(14, 165, 233, 0.2))',
                  color: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  p: 4
                }}
              >
                <Typography variant='h5' fontWeight={600} mb={2}>
                  Powerful dashboard awaits
                </Typography>
                <Typography variant='body2' color='rgba(255,255,255,0.75)' mb={3}>
                  Access analytics, manage users, and monitor performance with our intuitive platform.
                </Typography>
                <Typography variant='body2' color='rgba(255,255,255,0.75)'>
                  Already a member?{' '}
                  <Typography component={RouterLink} to='/' color='primary.light' sx={{ textDecoration: 'none', fontWeight: 600 }}>
                    Sign in
                  </Typography>
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}

export default SignUp