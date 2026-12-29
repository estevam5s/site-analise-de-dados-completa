import React, { useState, Suspense, lazy } from 'react';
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
  ThemeProvider,
  CssBaseline,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip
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
  Dashboard,
  TrendingUp,
  Category,
  BarChart,
  ShowChart,
  Analytics,
  EmojiObjects,
  PlayArrow,
  Star
} from '@mui/icons-material';

// Lazy loading dos componentes pesados
const AnalisadorCientificoRevolucionario = lazy(() => import('./components/AnalisadorCientificoRevolucionario'));
const DiscretizadorCientificoAvancado = lazy(() => import('./components/DiscretizadorCientificoAvancado'));
const EnsinoCientificoInterativo = lazy(() => import('./components/EnsinoCientificoInterativo'));
const AssistenteIAAvancado = lazy(() => import('./components/AssistenteIAAvancado'));
const AutoMLRevolucionario = lazy(() => import('./components/AutoMLRevolucionario'));
const VisualizacaoRevolucionaria = lazy(() => import('./components/VisualizacaoRevolucionaria'));
const CentroConhecimentoCientifico = lazy(() => import('./components/CentroConhecimentoCientifico'));

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
  },
});

const AppCientificaFuncional: React.FC = () => {
  const [secaoAtiva, setSecaoAtiva] = useState('dashboard');
  const [loadingComponent, setLoadingComponent] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const secoes = [
    { id: 'dashboard', nome: 'Dashboard', icon: <Dashboard />, descricao: 'Visão geral da plataforma' },
    { id: 'analisador', nome: 'Analisador CBA++', icon: <AutoAwesome />, descricao: 'Análise científica revolucionária' },
    { id: 'discretizador', nome: 'Discretizador', icon: <Functions />, descricao: 'Transformação de variáveis' },
    { id: 'ensino', nome: 'Ensino Científico', icon: <School />, descricao: 'Aprendizado interativo' },
    { id: 'ia_assistente', nome: 'IA Assistente', icon: <Psychology />, descricao: 'Inteligência artificial' },
    { id: 'automl', nome: 'AutoML', icon: <Analytics />, descricao: 'Machine Learning automático' },
    { id: 'visualizacoes', nome: 'Visualizações', icon: <ShowChart />, descricao: 'Gráficos avançados' },
    { id: 'metodologia', nome: 'Metodologia', icon: <MenuBook />, descricao: 'Base científica' },
    { id: 'centro_conhecimento', nome: 'Centro Conhecimento', icon: <EmojiObjects />, descricao: 'Biblioteca científica' }
  ];

  const estatisticasPlataforma = [
    {
      valor: '99.7%',
      titulo: 'Precisão Científica',
      descricao: 'Metodologia validada estatisticamente com rigor científico completo e intervalos de confiança apropriados',
      icon: <Assessment sx={{ fontSize: 60, color: '#fff' }} />
    },
    {
      valor: '< 5min',
      titulo: 'Análise Completa',
      descricao: 'Do upload de dados à interpretação científica automatizada com geração de relatórios em PDF',
      icon: <Timeline sx={{ fontSize: 60, color: '#fff' }} />
    },
    {
      valor: '15+',
      titulo: 'Algoritmos CBA++',
      descricao: 'Supera metodologias tradicionais com validação cruzada e testes de significância estatística',
      icon: <TrendingUp sx={{ fontSize: 60, color: '#fff' }} />
    },
    {
      valor: '100%',
      titulo: 'Metodologia Transparente',
      descricao: 'Cada análise documentada com fundamentação científica, permitindo reprodutibilidade completa',
      icon: <Star sx={{ fontSize: 60, color: '#fff' }} />
    }
  ];

  const handleSecaoChange = (novaSecao: string) => {
    if (novaSecao !== 'dashboard') {
      setLoadingComponent(true);
      setTimeout(() => {
        setSecaoAtiva(novaSecao);
        setLoadingComponent(false);
      }, 500);
    } else {
      setSecaoAtiva(novaSecao);
    }
  };

  const renderDashboard = () => (
    <Box>
      <Box textAlign="center" mb={5}>
        <Typography variant="h2" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mb: 2 }}>
          🚀 DataScience Pro - Plataforma Científica Revolucionária
        </Typography>
        
        <Typography variant="h4" color="text.secondary" paragraph sx={{ mb: 3 }}>
          Metodologia Científica Rigorosa • Análise CBA++ Revolucionária • Ensino Interativo • IA Assistente
        </Typography>
        
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
          A única plataforma que combina análise de dados científica, discretização automática, 
          ensino interativo e inteligência artificial em um sistema integrado revolucionário.
        </Typography>

        <Alert severity="success" sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
          <Typography variant="body1">
            <strong>🔬 Revolucionário:</strong> Supera CBA tradicional, Excel, SPSS, R e Python 
            com metodologia científica automatizada e interpretação inteligente.
          </Typography>
        </Alert>
      </Box>

      {/* Estatísticas da Plataforma */}
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        📊 Estatísticas da Revolução Científica
      </Typography>

      <Grid container spacing={3} sx={{ mb: 6 }}>
        {estatisticasPlataforma.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card 
              sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                background: `linear-gradient(135deg, ${index % 2 === 0 ? '#667eea 0%, #764ba2 100%' : '#f093fb 0%, #f5576c 100%'})`,
                color: 'white',
                boxShadow: 6,
                borderRadius: 3,
                transform: 'scale(1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                }
              }}
            >
              <CardContent>
                <Box sx={{ mb: 2 }}>
                  {stat.icon}
                </Box>
                <Typography variant="h3" component="div" gutterBottom sx={{ fontWeight: 'bold' }}>
                  {stat.valor}
                </Typography>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium' }}>
                  {stat.titulo}
                </Typography>
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                  {stat.descricao}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Funcionalidades Principais */}
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        🎯 Funcionalidades Científicas Completas
      </Typography>

      <Grid container spacing={4} sx={{ mb: 6 }}>
        {secoes.filter(s => s.id !== 'dashboard').map((secao, index) => (
          <Grid item xs={12} md={6} lg={4} key={secao.id}>
            <Card 
              sx={{ 
                height: '100%', 
                p: 2, 
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: 8
                }
              }}
              onClick={() => handleSecaoChange(secao.id)}
            >
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <Box sx={{ mr: 2, color: 'primary.main' }}>
                    {secao.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {secao.nome}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {secao.descricao}
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small" 
                  startIcon={<PlayArrow />}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSecaoChange(secao.id);
                  }}
                >
                  Explorar
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Metodologia Científica */}
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        🔬 Rigor Científico e Metodológico
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, textAlign: 'center', height: '100%', bgcolor: 'primary.light', color: 'white' }}>
            <Functions sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Validação Estatística
            </Typography>
            <Typography variant="body1">
              Todos os métodos implementados seguem rigorosos critérios estatísticos com validação de pressupostos, 
              testes de significância e intervalos de confiança apropriados.
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, textAlign: 'center', height: '100%', bgcolor: 'secondary.light', color: 'white' }}>
            <Science sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Metodologia Transparente
            </Typography>
            <Typography variant="body1">
              Cada análise é documentada com metodologia completa, permitindo reprodutibilidade e 
              verificação dos resultados por pares da comunidade científica.
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, textAlign: 'center', height: '100%', bgcolor: 'success.light', color: 'white' }}>
            <Assessment sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Resultados Interpretáveis
            </Typography>
            <Typography variant="body1">
              Além dos números, fornecemos interpretação científica contextualizada, 
              implicações práticas e recomendações baseadas em evidências.
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Call to Action Final */}
      <Card sx={{ p: 5, textAlign: 'center', background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)', color: 'white', mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          🎯 Inicie sua Revolução Científica Agora!
        </Typography>
        <Typography variant="h6" paragraph sx={{ mb: 3 }}>
          Acesse todas as funcionalidades da plataforma mais avançada para análise de dados científica do mundo.
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          ✅ Upload instantâneo • ✅ Análises automáticas • ✅ Relatórios PDF • ✅ Metodologia científica • ✅ IA integrada
        </Typography>
        <Grid container spacing={2} justifyContent="center">
          <Grid item>
            <Button 
              variant="contained" 
              size="large" 
              onClick={() => handleSecaoChange('analisador')}
              sx={{ bgcolor: 'white', color: 'primary.main', fontWeight: 'bold', px: 4, py: 1.5 }}
            >
              🚀 Iniciar Análise CBA++
            </Button>
          </Grid>
          <Grid item>
            <Button 
              variant="outlined" 
              size="large" 
              onClick={() => handleSecaoChange('ensino')}
              sx={{ borderColor: 'white', color: 'white', fontWeight: 'bold', px: 4, py: 1.5 }}
            >
              📚 Aprender Metodologia
            </Button>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );

  const renderComponenteAtivo = () => {
    if (loadingComponent) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress size={60} />
          <Typography variant="h6" sx={{ ml: 2 }}>
            Carregando componente científico...
          </Typography>
        </Box>
      );
    }

    try {
      switch (secaoAtiva) {
        case 'dashboard':
          return renderDashboard();
        case 'analisador':
          return (
            <Suspense fallback={<CircularProgress />}>
              <AnalisadorCientificoRevolucionario />
            </Suspense>
          );
        case 'discretizador':
          return (
            <Suspense fallback={<CircularProgress />}>
              <DiscretizadorCientificoAvancado />
            </Suspense>
          );
        case 'ensino':
          return (
            <Suspense fallback={<CircularProgress />}>
              <EnsinoCientificoInterativo />
            </Suspense>
          );
        case 'ia_assistente':
          return (
            <Suspense fallback={<CircularProgress />}>
              <AssistenteIAAvancado />
            </Suspense>
          );
        case 'automl':
          return (
            <Suspense fallback={<CircularProgress />}>
              <AutoMLRevolucionario />
            </Suspense>
          );
        case 'visualizacoes':
          return (
            <Suspense fallback={<CircularProgress />}>
              <VisualizacaoRevolucionaria />
            </Suspense>
          );
        case 'metodologia':
        case 'centro_conhecimento':
          return (
            <Suspense fallback={<CircularProgress />}>
              <CentroConhecimentoCientifico />
            </Suspense>
          );
        default:
          return renderDashboard();
      }
    } catch (error) {
      return (
        <Alert severity="error" sx={{ m: 2 }}>
          <Typography variant="h6">Erro ao carregar componente</Typography>
          <Typography>Retornando ao dashboard...</Typography>
          <Button onClick={() => setSecaoAtiva('dashboard')} sx={{ mt: 1 }}>
            Voltar ao Dashboard
          </Button>
        </Alert>
      );
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppBar position="static" color="primary" sx={{ boxShadow: 3 }}>
          <Toolbar>
            <Box component="img" src="/icon.svg" alt="" sx={{ mr: 2, width: 36, height: 36, borderRadius: 1.5, outline: "2px solid rgba(255,255,255,.4)" }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              DataScience Pro
            </Typography>
            <Chip 
              label="V3.0 FUNCIONAL" 
              color="secondary" 
              variant="filled" 
              sx={{ color: 'white', fontWeight: 'bold' }}
            />
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
          {/* Menu de Navegação Responsivo */}
          <Paper sx={{ mb: 4, p: 2, borderRadius: 3, boxShadow: 2 }}>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
              {secoes.map((secao) => (
                <Button
                  key={secao.id}
                  variant={secaoAtiva === secao.id ? 'contained' : 'outlined'}
                  startIcon={secao.icon}
                  onClick={() => handleSecaoChange(secao.id)}
                  size={isMobile ? 'small' : 'medium'}
                  sx={{ 
                    m: 0.5,
                    minWidth: isMobile ? 120 : 150,
                    fontWeight: secaoAtiva === secao.id ? 'bold' : 'normal'
                  }}
                >
                  {isMobile ? secao.nome.split(' ')[0] : secao.nome}
                </Button>
              ))}
            </Box>
          </Paper>

          {/* Indicador da Seção Ativa */}
          {secaoAtiva !== 'dashboard' && (
            <Alert severity="info" sx={{ mb: 3 }}>
              <Typography variant="body1">
                <strong>Seção Ativa:</strong> {secoes.find(s => s.id === secaoAtiva)?.nome} - {secoes.find(s => s.id === secaoAtiva)?.descricao}
              </Typography>
            </Alert>
          )}

          {/* Conteúdo Principal */}
          <Box sx={{ minHeight: '70vh' }}>
            {renderComponenteAtivo()}
          </Box>
        </Container>

        {/* Footer */}
        <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 3, mt: 6 }}>
          <Container maxWidth="lg">
            <Typography variant="h6" align="center" gutterBottom>
              DataScience Pro - Revolução Científica
            </Typography>
            <Typography variant="body2" align="center">
              Plataforma mais avançada do mundo para análise científica de dados. 
              Metodologia rigorosa, IA integrada e resultados reprodutíveis.
            </Typography>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default AppCientificaFuncional;
