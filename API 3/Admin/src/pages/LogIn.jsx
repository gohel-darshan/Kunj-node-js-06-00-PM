import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Box, Button, Card, CardContent, TextField, Typography } from '@mui/material'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import ParticlesBackground from '../ui/ParticlesBackground'
import useAuth from '../hooks/useAuth'

const loginSchema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Minimum 6 characters').required('Password is required')
})

const LogIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(loginSchema)
  })

  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (isAuthenticated) {
      const redirectPath = location.state?.from?.pathname || '/dashboard'
      navigate(redirectPath, { replace: true })
    }
  }, [isAuthenticated, location.state, navigate])

  const onSubmit = async (values) => {
    try {
      await login(values)
      toast.success('Logged in successfully!')
      setTimeout(() => {
        navigate('/dashboard', { replace: true })
      }, 1200)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid email or password')
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0F172A',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <ParticlesBackground />
      <ToastContainer position='top-right' autoClose={2000} hideProgressBar theme='dark' />
      <Card sx={{ width: 420, zIndex: 1, backdropFilter: 'blur(8px)', background: 'rgba(15, 23, 42, 0.75)', borderRadius: 4, boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.8)' }}>
        <CardContent sx={{ p: 5 }}>
          <Typography variant='h4' component='h1' color='white' fontWeight={700} gutterBottom>
            Welcome Back
          </Typography>
          <Typography variant='body2' color='rgba(255,255,255,0.6)' mb={4}>
            Sign in to your account to continue.
          </Typography>
          <Box component='form' onSubmit={handleSubmit(onSubmit)} noValidate>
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
              autoComplete='current-password'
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
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </Box>
          <Typography variant='body2' color='rgba(255,255,255,0.6)' mt={3}>
            Don&apos;t have an account?{' '}
            <Typography component={RouterLink} to='/signup' color='primary.light' sx={{ textDecoration: 'none', fontWeight: 600 }}>
              Create one
            </Typography>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  )
}

export default LogIn