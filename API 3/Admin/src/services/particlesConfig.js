export const particlesOptions = {
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: 'repulse'
      },
      resize: true
    },
    modes: {
      repulse: {
        distance: 100,
        duration: 0.4
      }
    }
  },
  particles: {
    color: {
      value: '#ffffff'
    },
    links: {
      color: '#ffffff',
      distance: 150,
      enable: true,
      opacity: 0.2,
      width: 1
    },
    collisions: {
      enable: false
    },
    move: {
      directions: 'none',
      enable: true,
      outModes: {
        default: 'out'
      },
      random: false,
      speed: 1.5,
      straight: false
    },
    number: {
      density: {
        enable: true,
        area: 800
      },
      value: 60
    },
    opacity: {
      value: 0.4
    },
    shape: {
      type: 'circle'
    },
    size: {
      value: { min: 1, max: 4 }
    }
  },
  detectRetina: true
}