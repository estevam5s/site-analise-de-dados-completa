import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const AppTest: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box textAlign="center">
        <Typography variant="h2" component="h1" gutterBottom>
          🚀 DataScience Pro - Teste
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Página de teste funcionando corretamente!
        </Typography>
        <Typography variant="body1">
          Se você está vendo esta mensagem, o React está carregando normalmente.
        </Typography>
      </Box>
    </Container>
  );
};

export default AppTest;
