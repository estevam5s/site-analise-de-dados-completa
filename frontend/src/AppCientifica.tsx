import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  Button,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Chip,
  Divider,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Science,
  School,
  Analytics,
  TrendingUp,
  Assessment,
  Psychology,
  AutoGraph,
  Functions,
  Calculate,
  Timeline,
  BarChart,
  ScatterPlot,
  MenuBook,
  Lightbulb,
  DataUsage,
  ShowChart,
  AutoAwesome,
  Speed,
  Public,
  Category,
} from '@mui/icons-material';

// Importar componentes científicos essenciais
import CentroConhecimentoCientifico from './components/CentroConhecimentoCientifico';
import AssistenteIAAvancado from './components/AssistenteIAAvancado';
import VisualizacaoRevolucionaria from './components/VisualizacaoRevolucionaria';
import AutoMLRevolucionario from './components/AutoMLRevolucionario';
import AnalisadorCientificoRevolucionario from './components/AnalisadorCientificoRevolucionario';
import DiscretizadorCientificoAvancado from './components/DiscretizadorCientificoAvancado';
import EnsinoCientificoInterativo from './components/EnsinoCientificoInterativo';

const AppCientifica: React.FC = () => {
  const [secaoAtiva, setSecaoAtiva] = useState('dashboard');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const secoes = [
    { id: 'dashboard', nome: 'Dashboard Científico', icon: <Assessment /> },
    { id: 'analisador', nome: 'Analisador CBA++', icon: <AutoAwesome /> },
    { id: 'discretizador', nome: 'Discretizador Científico', icon: <Category /> },
    { id: 'ensino', nome: 'Ensino Científico', icon: <School /> },
    { id: 'ia_assistente', nome: 'IA Assistente', icon: <Psychology /> },
    { id: 'automl', nome: 'AutoML Científico', icon: <Functions /> },
    { id: 'visualizacoes', nome: 'Visualizações Avançadas', icon: <ShowChart /> },
    { id: 'metodologia', nome: 'Metodologia Científica', icon: <Science /> },
    { id: 'centro_conhecimento', nome: 'Centro do Conhecimento', icon: <MenuBook /> },
  ];

  const estatisticasPlataforma = [
    { 
      titulo: "Analisador CBA++ Revolucionário", 
      valor: "∞", 
      descricao: "Supera metodologias tradicionais com validação científica rigorosa, análise automática de qualidade de dados e interpretação estatística completa",
      icon: <AutoAwesome color="primary" sx={{ fontSize: 40 }} />
    },
    { 
      titulo: "Discretizador Científico Avançado", 
      valor: "100%", 
      descricao: "Automatização completa de tercis/quartis com metodologia científica validada, interpretação estatística e geração de código Excel",
      icon: <Category color="secondary" sx={{ fontSize: 40 }} />
    },
    { 
      titulo: "Ensino Científico Interativo", 
      valor: "∞", 
      descricao: "Sistema didático completo com cases reais, metodologia científica passo a passo, exercícios práticos e avaliação de conhecimento",
      icon: <School color="info" sx={{ fontSize: 40 }} />
    },
    { 
      titulo: "IA Assistente Científico", 
      valor: "∞", 
      descricao: "Análises automáticas com interpretação científica completa, recomendações metodológicas e validação estatística avançada",
      icon: <Psychology color="warning" sx={{ fontSize: 40 }} />
    },
  ];

  const renderDashboard = () => (
    <Box>
      <Typography variant="h3" gutterBottom align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
        🚀 DataScience Pro - Plataforma Científica Revolucionária
      </Typography>
      
      <Typography variant="h5" align="center" color="text.secondary" paragraph sx={{ mb: 4 }}>
        Metodologia Científica Rigorosa • Análise CBA++ Revolucionária • Ensino Interativo • IA Assistente
      </Typography>

      {/* Estatísticas da Plataforma */}
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {estatisticasPlataforma.map((stat, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <Card 
              sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                boxShadow: 6,
                borderRadius: 3
              }}
            >
              <CardContent>
                <Box sx={{ mb: 2 }}>
                  {stat.icon}
                </Box>
                <Typography variant="h4" component="div" gutterBottom sx={{ fontWeight: 'bold' }}>
                  {stat.valor}
                </Typography>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium' }}>
                  {stat.titulo}
                </Typography>
                <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                  {stat.descricao}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Funcionalidades Principais */}
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        🎯 Funcionalidades Científicas Avançadas
      </Typography>

      <Grid container spacing={4} sx={{ mb: 5 }}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%', p: 2, boxShadow: 4, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: 'primary.main' }}>
                <AutoAwesome sx={{ mr: 1 }} />
                Analisador CBA++ Revolucionário
              </Typography>
              <Typography variant="body1" paragraph>
                Supera todas as metodologias tradicionais com análise científica completa:
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText 
                    primary="📊 Upload e processamento automático de arquivos CSV/Excel"
                    secondary="Detecção automática de tipos, análise de qualidade e estatísticas completas"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="🔬 Análise de correlações com significância estatística"
                    secondary="Pearson, Spearman e análise de outliers automatizada"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="🎯 Regras CBA++ com interpretação científica"
                    secondary="Geração e validação de regras com métricas de confiança avançadas"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="📈 Visualizações interativas e relatórios PDF"
                    secondary="Gráficos científicos com interpretação metodológica"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%', p: 2, boxShadow: 4, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: 'secondary.main' }}>
                <Category sx={{ mr: 1 }} />
                Discretizador Científico Avançado
              </Typography>
              <Typography variant="body1" paragraph>
                Automatização completa de discretização com metodologia rigorosa:
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText 
                    primary="📐 Tercis e Quartis automáticos com validação estatística"
                    secondary="Cálculos precisos com interpretação científica dos pontos de corte"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="📋 Geração automática de código Excel/SPSS"
                    secondary="Fórmulas prontas para uso em planilhas e software estatístico"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="🎯 Análise de distribuição e adequação do método"
                    secondary="Verificação de normalidade e recomendações metodológicas"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="📊 Visualização dos intervalos com estatísticas descritivas"
                    secondary="Gráficos interativos com análise de cada intervalo criado"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%', p: 2, boxShadow: 4, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: 'info.main' }}>
                <School sx={{ mr: 1 }} />
                Ensino Científico Interativo
              </Typography>
              <Typography variant="body1" paragraph>
                Sistema educacional completo com metodologia científica passo a passo:
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText 
                    primary="📚 Módulos didáticos com fundamentação teórica"
                    secondary="Conteúdo estruturado desde conceitos básicos até análises avançadas"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="🧪 Exercícios práticos com datasets reais"
                    secondary="Cases do mundo real com soluções passo a passo detalhadas"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="🎯 Sistema de avaliação e progresso"
                    secondary="Quizzes interativos e acompanhamento do aprendizado"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="📜 Certificação em Metodologia Científica"
                    secondary="Validação do conhecimento com certificado oficial"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%', p: 2, boxShadow: 4, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: 'warning.main' }}>
                <Psychology sx={{ mr: 1 }} />
                IA Assistente Científico
              </Typography>
              <Typography variant="body1" paragraph>
                Inteligência artificial especializada em metodologia científica:
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText 
                    primary="🤖 Análise automática de dados com interpretação científica"
                    secondary="IA que compreende contexto estatístico e metodológico"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="💡 Recomendações de métodos estatísticos adequados"
                    secondary="Sugestões baseadas em tipo de dados e objetivos de pesquisa"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="📝 Geração automática de relatórios científicos"
                    secondary="Documentos formatados com metodologia e resultados explicados"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="🔍 Detecção de problemas metodológicos"
                    secondary="Identificação de violações de pressupostos e sugestões de correção"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Metodologia Científica */}
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        🔬 Rigor Científico e Metodológico
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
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

      {/* Call to Action */}
      <Card sx={{ p: 4, textAlign: 'center', background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)', color: 'white' }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
          🎯 Comece sua Jornada Científica Agora!
        </Typography>
        <Typography variant="h6" paragraph>
          Explore todas as funcionalidades da plataforma mais avançada para análise de dados científica.
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          ✅ Upload de dados instantâneo • ✅ Análises automáticas • ✅ Relatórios científicos • ✅ Ensino interativo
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
          <Grid item>
            <Button 
              variant="outlined" 
              size="large" 
              onClick={() => setSecaoAtiva('ensino')}
              sx={{ borderColor: 'white', color: 'white', fontWeight: 'bold' }}
            >
              📚 Aprender Metodologia
            </Button>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Science sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            🚀 DataScience Pro - Revolução Mundial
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
        {secaoAtiva === 'dashboard' && renderDashboard()}
        {secaoAtiva === 'analisador' && <AnalisadorCientificoRevolucionario />}
        {secaoAtiva === 'discretizador' && <DiscretizadorCientificoAvancado />}
        {secaoAtiva === 'ensino' && <EnsinoCientificoInterativo />}
        {secaoAtiva === 'ia_assistente' && <AssistenteIAAvancado />}
        {secaoAtiva === 'automl' && <AutoMLRevolucionario />}
        {secaoAtiva === 'visualizacoes' && <VisualizacaoRevolucionaria />}
        {secaoAtiva === 'metodologia' && <CentroConhecimentoCientifico />}
        {secaoAtiva === 'centro_conhecimento' && <CentroConhecimentoCientifico />}
      </Container>
    </Box>
  );
};

export default AppCientifica;
