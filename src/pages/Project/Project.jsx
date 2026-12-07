import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';

function Project({ project }) {
  return (
    <Container
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
        mt: 14,
      }}
    >
      <h1
        style={{
          textAlign: 'center',
          lineHeight: '1.1',
          fontSize: 'clamp(2rem, 8vw, 5.625rem)',
          margin: 0,
          marginTop: '24px',
          overflowWrap: 'anywhere',
        }}
      >
        {project?.name}
      </h1>
      <p style={{ fontSize: 'clamp(1.25rem, 4vw, 2rem)', margin: 0 }}>
        {project?.category}
      </p>
      {project?.description && (
        <p style={{ fontSize: 'clamp(1rem, 3vw, 1.5rem)', margin: 0 }}>
          {project?.description}
        </p>
      )}
      {project?.year && (
        <p
          style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            margin: 0,
            color: 'rgb(76, 71, 71)',
          }}
        >
          {project?.year}
        </p>
      )}
      <Container
        sx={{
          display: 'flex',
          flexDirection: 'row',
          gap: 2,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 2,
        }}
      >
        {project?.prizes?.map((prize, index) => (
          <img
            key={index}
            src={prize}
            alt={`${project?.name} - Premio ${index + 1}`}
            style={{
              maxWidth: 'clamp(100px, 20%, 180px)',
              height: 'fit-content',
            }}
          />
        ))}
      </Container>
      {project?.video && (
        <iframe
          width="100%"
          style={{ aspectRatio: '16 / 9', height: 'auto', maxHeight: '620px' }}
          src={project?.video}
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      )}
      {project?.images && project.images.length > 0 && (
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Box sx={{ flexGrow: 1 }}>
            <Grid
              container
              spacing={{ xs: 2, md: 2 }}
              columns={{ xs: 12, sm: 12, md: 12 }}
              sx={{ justifyContent: 'center' }}
            >
              {project?.images.map((image, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6 }}>
                  <img
                    key={index}
                    src={image}
                    alt={`${project?.name} - ${index + 1}`}
                    style={{ display: 'block', width: '100%', height: 'auto' }}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Stack>
      )}
      <Stack flow="column" spacing={2} sx={{ marginTop: 2, width: '100%' }}>
        {project?.credits?.directed && (
          <>
            <p
              style={{
                fontSize: '20px',
                fontWeight: '200',
                margin: 0,
              }}
            >
              DIRECCIÓN Y GUIÓN
            </p>
            <p
              style={{
                fontSize: '20px',
                margin: '0 0 16px 0',
                lineHeight: '1',
                fontWeight: '600',
              }}
            >
              {project?.credits?.directed}
            </p>
          </>
        )}
        {project?.credits?.plot && (
          <>
            <p
              style={{
                fontSize: '20px',
                fontWeight: '200',
                margin: 0,
              }}
            >
              SINOPSIS
            </p>
            <p
              style={{
                fontSize: '20px',
                margin: '0 0 16px 0',
                lineHeight: '1',
                fontWeight: '600',
              }}
            >
              {project?.credits?.plot}
            </p>
          </>
        )}
        {project?.credits?.genre && (
          <>
            <p
              style={{
                fontSize: '20px',
                fontWeight: '200',
                margin: 0,
              }}
            >
              GÉNERO
            </p>
            <p
              style={{
                fontSize: '20px',
                margin: '0 0 16px 0',
                lineHeight: '1',
                fontWeight: '600',
              }}
            >
              {project?.credits?.genre}
            </p>
          </>
        )}
        {project?.credits?.runtime && (
          <>
            <p
              style={{
                fontSize: '20px',
                fontWeight: '200',
                margin: 0,
              }}
            >
              DURACIÓN
            </p>
            <p
              style={{
                fontSize: '20px',
                margin: '0 0 16px 0',
                lineHeight: '1',
                fontWeight: '600',
              }}
            >
              {project?.credits?.runtime}
            </p>
          </>
        )}
      </Stack>
    </Container>
  );
}

export default Project;
