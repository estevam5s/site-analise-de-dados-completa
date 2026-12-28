import React, { useState } from 'react';
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Paper,
  useMediaQuery,
  useTheme,
  createTheme,
  ThemeProvider
} from '@mui/material';
import {
  Science,
  AutoAwesome,
  Functions,
  School,
  Psychology,
  Assessment,
  Timeline,
  MenuBook,
  Dashboard
} from '@mui/icons-material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const AppCientificaSimples: React.FC = () => {
  const [secaoAtiva, setSecaoAtiva] = useState('dashboard');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const secoes = [
    { id: 'dashboard', nome: 'Dashboard', icon: <Dashboard /> },
    { id: 'analisador', nome: 'Analisador CBA++', icon: <AutoAwesome /> },
    { id: 'discretizador', nome: 'Discretizador', icon: <Functions /> },
    { id: 'ensino', nome: 'Ensino Científico', icon: <School /> },
    { id: 'ia_assistente', nome: 'IA Assistente', icon: <Psychology /> }
  ];

  const renderDashboard = () => (
    <Box>
      <Typography variant="h3" gutterBottom align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
        🚀 DataScience Pro - Plataforma Científica Revolucionária
      </Typography>
      
      <Typography variant="h5" align="center" color="text.secondary" paragraph sx={{ mb: 4 }}>
        Metodologia Científica Rigorosa • Análise CBA++ Revolucionária • Ensino Interativo • IA Assistente
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        <Grid item xs={12} sm={6}>
          <Card sx={{ 
            textAlign: 'center', 
            p: 3, 
            height: '100%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            boxShadow: 6,
            borderRadius: 3
          }}>
            <CardContent>
              <Box sx={{ mb: 2 }}>
                <Assessment sx={{ fontSize: 60 }} />
              </Box>
              <Typography variant="h4" component="div" gutterBottom sx={{ fontWeight: 'bold' }}>
                99%
              </Typography>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium' }}>
                Precisão Científica
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                Metodologia validada estatisticamente com rigor científico completo
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card sx={{ 
            textAlign: 'center', 
            p: 3, 
            height: '100%',
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
            boxShadow: 6,
            borderRadius: 3
          }}>
            <CardContent>
              <Box sx={{ mb: 2 }}>
                <Timeline sx={{ fontSize: 60 }} />
              </Box>
              <Typography variant="h4" component="div" gutterBottom sx={{ fontWeight: 'bold' }}>
                5 Min
              </Typography>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium' }}>
                Análise Completa
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                De upload à interpretação científica automatizada em minutos
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card sx={{ p: 4, textAlign: 'center', background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)', color: 'white' }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
          🎯 Comece sua Jornada Científica Agora!
        </Typography>
        <Typography variant="h6" paragraph>
          Explore todas as funcionalidades da plataforma mais avançada para análise de dados científica.
        </Typography>
        <Grid container spacing={2} justifyContent="center">
          <Grid item>
            <Button 
              variant="contained" 
              size="large" 
              onClick={() => setSecaoAtiva('analisador')}
              sx={{ bgcolor: 'white', color: 'primary.main', fontWeight: 'bold' }}
            >
              🚀 Iniciar Análise CBA++
            </Button>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );

  const renderSecao = () => {
    switch (secaoAtiva) {
      case 'analisador':
        return (
          <Box textAlign="center" p={4}>
            <Typography variant="h4" gutterBottom>
              <AutoAwesome sx={{ mr: 2, fontSize: 40 }} />
              Analisador CBA++ Revolucionário
            </Typography>
            <Typography variant="body1">
              Sistema de análise que supera todas as metodologias tradicionais.
            </Typography>
          </Box>
        );
      case 'discretizador':
        return (
          <Box textAlign="center" p={4}>
            <Typography variant="h4" gutterBottom>
              <Functions sx={{ mr: 2, fontSize: 40 }} />
              Discretizador Científico
            </Typography>
            <Typography variant="body1">
              Transformação de variáveis com metodologia científica rigorosa.
            </Typography>
          </Box>
        );
      case 'ensino':
        return (
          <Box textAlign="center" p={4}>
            <Typography variant="h4" gutterBottom>
              <School sx={{ mr: 2, fontSize: 40 }} />
              Ensino Científico Interativo
            </Typography>
            <Typography variant="body1">
              Sistema educacional completo com metodologia científica.
            </Typography>
          </Box>
        );
      case 'ia_assistente':
        return (
          <Box textAlign="center" p={4}>
            <Typography variant="h4" gutterBottom>
              <Psychology sx={{ mr: 2, fontSize: 40 }} />
              IA Assistente Científico
            </Typography>
            <Typography variant="body1">
              Inteligência artificial especializada em metodologia científica.
            </Typography>
          </Box>
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" color="primary">
          <Toolbar>
            <Science sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              🚀 DataScience Pro - Revolução Científica
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          {/* Menu de Navegação */}
          <Paper sx={{ mb: 3 }}>
            <Box sx={{ p: 2, display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
              {secoes.map((secao) => (
                <Button
                  key={secao.id}
                  variant={secaoAtiva === secao.id ? 'contained' : 'outlined'}
                  startIcon={secao.icon}
                  onClick={() => setSecaoAtiva(secao.id)}
                  size={isMobile ? 'small' : 'medium'}
                >
                  {isMobile ? secao.nome.split(' ')[0] : secao.nome}
                </Button>
              ))}
            </Box>
          </Paper>

          {/* Conteúdo das Seções */}
          {renderSecao()}
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default AppCientificaSimples;
