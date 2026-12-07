import * as React from 'react';
import { AppBar, Toolbar, Typography, CssBaseline, Stack } from '@mui/material';

export default function NavBar(props) {
  return (
    <>
      <CssBaseline />
      <AppBar
        sx={{
          backgroundColor: 'rgba(0, 0, 0, 0)',
          backdropFilter: 'blur(5px)',
        }}
      >
        <Toolbar
          sx={{
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: { xs: 1.5, sm: 2 },
            px: { xs: 2, sm: 3 },
            py: { xs: 1.5, sm: 2 },
          }}
        >
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{
              border: '3px solid rgb(0, 0, 0)',
              alignSelf: { xs: 'center', sm: 'auto' },
              maxWidth: '100%',
            }}
            py={{ xs: 1, sm: 2 }}
            px={1.5}
          >
            <a href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Typography
                variant="h1"
                component="div"
                sx={{
                  color: 'black',
                  fontWeight: 'bold',
                  fontSize: { xs: '1rem', sm: '1.625rem' },
                  whiteSpace: 'nowrap',
                }}
              >
                J.M. RAMÍREZ HERRERA
              </Typography>
            </a>
          </Stack>
          <Stack
            direction="row"
            alignItems="center"
            sx={{
              marginLeft: { xs: 0, sm: 'auto' },
              justifyContent: { xs: 'center', sm: 'flex-end' },
              flexWrap: 'wrap',
              gap: { xs: '8px 16px', sm: '16px' },
              width: { xs: '100%', sm: 'auto' },
            }}
          >
            <a href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  color: 'black',
                  fontWeight: 'bold',
                  fontSize: { xs: '0.875rem', sm: '1.25rem' },
                }}
              >
                Inicio
              </Typography>
            </a>
            <a
              href="/projects"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <Typography
                variant="h6"
                component="div"
                sx={{
                  color: 'black',
                  fontWeight: 'bold',
                  fontSize: { xs: '0.875rem', sm: '1.25rem' },
                }}
              >
                Proyectos
              </Typography>
            </a>
            <a
              href="/about-me"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <Typography
                variant="h6"
                component="div"
                sx={{
                  color: 'black',
                  fontWeight: 'bold',
                  fontSize: { xs: '0.875rem', sm: '1.25rem' },
                }}
              >
                Sobre mí
              </Typography>
            </a>
            <a
              href="/contact"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <Typography
                variant="h6"
                component="div"
                sx={{
                  color: 'black',
                  fontWeight: 'bold',
                  fontSize: { xs: '0.875rem', sm: '1.25rem' },
                }}
              >
                Contacto
              </Typography>
            </a>
          </Stack>
        </Toolbar>
      </AppBar>
      <Toolbar />
    </>
  );
}
