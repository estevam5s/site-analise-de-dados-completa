import React, { useState, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  CloudUpload,
  FileUpload,
  Analytics,
  Assessment,
  DataObject,
  CheckCircle,
  Warning,
  Error as ErrorIcon,
  Info,
  TrendingUp,
  BarChart,
  ScatterPlot,
  Timeline,
  Functions,
  FilterAlt,
  Transform,
  Download,
  Visibility,
  Refresh,
  Delete,
  Edit,
  Save,
  ExpandMore,
  AutoAwesome,
  Science
} from '@mui/icons-material';
import Papa from 'papaparse';

interface DataColumn {
  name: string;
  type: 'numeric' | 'categorical' | 'temporal' | 'text' | 'boolean';
  values: any[];
  originalValues: any[];
  statistics?: {
    count: number;
    nullCount: number;
    uniqueCount: number;
    min?: number;
    max?: number;
    mean?: number;
    median?: number;
    mode?: any;
    std?: number;
    quartiles?: number[];
  };
  quality: {
    completeness: number;
    validity: number;
    consistency: number;
    uniqueness: number;
  };
  suggestions: string[];
  transformations: string[];
}

interface AnalysisResult {
  correlations?: { var1: string; var2: string; correlation: number; significance: number }[];
  outliers?: { column: string; outlierCount: number; outlierIndices: number[] }[];
  patterns?: { description: string; confidence: number }[];
  recommendations?: string[];
}

const ProcessadorArquivosInteligente: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [progress, setProgress] = useState(0);
  const [parsedData, setParsedData] = useState<DataColumn[]>([]);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult>({});
  const [showRawData, setShowRawData] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
  const [filterCriteria, setFilterCriteria] = useState<any>({});
  const [errors, setErrors] = useState<string[]>([]);

  const detectColumnType = (values: any[]): 'numeric' | 'categorical' | 'temporal' | 'text' | 'boolean' => {
    const nonNullValues = values.filter(v => v !== null && v !== undefined && v !== '');
    
    if (nonNullValues.length === 0) return 'text';

    // Detectar booleano
    const booleanPattern = /^(true|false|sim|não|yes|no|0|1)$/i;
    if (nonNullValues.every(v => booleanPattern.test(String(v)))) {
      return 'boolean';
    }

    // Detectar numérico
    const numericCount = nonNullValues.filter(v => {
      const num = Number(String(v).replace(',', '.'));
      return !isNaN(num) && isFinite(num);
    }).length;
    
    if (numericCount / nonNullValues.length > 0.8) {
      return 'numeric';
    }

    // Detectar temporal
    const temporalPattern = /^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}$|^\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}$/;
    if (nonNullValues.some(v => temporalPattern.test(String(v)))) {
      return 'temporal';
    }

    // Detectar categórico vs texto
    const uniqueRatio = new Set(nonNullValues).size / nonNullValues.length;
    return uniqueRatio < 0.1 ? 'categorical' : 'text';
  };

  const calculateStatistics = (values: any[], type: string) => {
    const nonNullValues = values.filter(v => v !== null && v !== undefined && v !== '' && v !== 'null' && v !== 'undefined');
    const count = values.length;
    const nullCount = count - nonNullValues.length;
    const uniqueCount = new Set(nonNullValues).size;

    if (type === 'numeric') {
      const numValues = nonNullValues
        .map(v => {
          const str = String(v).replace(',', '.');
          const num = Number(str);
          return isNaN(num) || !isFinite(num) ? null : num;
        })
        .filter(n => n !== null) as number[];
      
      if (numValues.length === 0) {
        return { 
          count, 
          nullCount, 
          uniqueCount,
          min: 0,
          max: 0,
          mean: 0,
          median: 0,
          std: 0,
          quartiles: [0, 0, 0]
        };
      }

      const sorted = [...numValues].sort((a, b) => a - b);
      const min = Math.min(...numValues);
      const max = Math.max(...numValues);
      const mean = numValues.reduce((a, b) => a + b, 0) / numValues.length;
      
      const median = sorted.length % 2 === 0 
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
        : sorted[Math.floor(sorted.length / 2)];

      const variance = numValues.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / numValues.length;
      const std = Math.sqrt(variance);

      const quartiles = [
        sorted[Math.floor(sorted.length * 0.25)] || 0,
        median,
        sorted[Math.floor(sorted.length * 0.75)] || 0
      ];

      return { count, nullCount, uniqueCount, min, max, mean, median, std, quartiles };
    }

    // Para tipos não numéricos, calcular moda
    if (nonNullValues.length === 0) {
      return { count, nullCount, uniqueCount, mode: '' };
    }

    const frequency = nonNullValues.reduce((acc, val) => {
      const key = String(val);
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as any);

    const mode = Object.keys(frequency).reduce((a, b) => 
      frequency[a] > frequency[b] ? a : b, Object.keys(frequency)[0] || ''
    );

    return { count, nullCount, uniqueCount, mode };
  };

  const assessDataQuality = (values: any[], type: string) => {
    const totalCount = values.length;
    const nonNullValues = values.filter(v => v !== null && v !== undefined && v !== '');
    
    const completeness = (nonNullValues.length / totalCount) * 100;
    const uniqueness = (new Set(nonNullValues).size / nonNullValues.length) * 100;
    
    let validity = 100;
    let consistency = 100;

    if (type === 'numeric') {
      const invalidCount = nonNullValues.filter(v => {
        const num = Number(String(v).replace(',', '.'));
        return isNaN(num) || !isFinite(num);
      }).length;
      validity = ((nonNullValues.length - invalidCount) / nonNullValues.length) * 100;
    }

    // Verificar consistência de formato
    if (type === 'temporal') {
      const formats = nonNullValues.map(v => {
        const str = String(v);
        if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(str)) return 'dd/mm/yyyy';
        if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(str)) return 'yyyy-mm-dd';
        return 'other';
      });
      
      const mostCommonFormat = formats.reduce((acc, format) => {
        acc[format] = (acc[format] || 0) + 1;
        return acc;
      }, {} as any);

      const maxFormatCount = Math.max(...Object.values(mostCommonFormat) as number[]);
      consistency = (maxFormatCount / formats.length) * 100;
    }

    return { completeness, validity, consistency, uniqueness };
  };

  const generateSuggestions = (column: DataColumn): string[] => {
    const suggestions: string[] = [];
    
    if (column.quality.completeness < 95) {
      suggestions.push(`${(100 - column.quality.completeness).toFixed(1)}% valores ausentes - considere imputação`);
    }

    if (column.type === 'numeric') {
      if (column.statistics && column.statistics.std) {
        const cv = (column.statistics.std / column.statistics.mean!) * 100;
        if (cv > 50) {
          suggestions.push('Alta variabilidade - verificar outliers');
        }
      }
      suggestions.push('Candidata para discretização em tercis/quartis');
      suggestions.push('Verificar distribuição normal com histograma');
    }

    if (column.type === 'categorical' && column.quality.uniqueness > 90) {
      suggestions.push('Muitas categorias únicas - considere agrupamento');
    }

    if (column.type === 'text' && column.quality.uniqueness < 20) {
      suggestions.push('Baixa variabilidade - pode ser tratada como categórica');
    }

    return suggestions;
  };

  const generateTransformations = (column: DataColumn): string[] => {
    const transformations: string[] = [];

    if (column.type === 'numeric') {
      transformations.push('Log(x) - para reduzir assimetria');
      transformations.push('Sqrt(x) - normalização suave');
      transformations.push('Z-score - padronização');
      transformations.push('Min-Max - normalização 0-1');
      if (column.name.toLowerCase().includes('umidade')) {
        transformations.push(`Secura = 100 - ${column.name}`);
      }
    }

    if (column.type === 'categorical') {
      transformations.push('One-hot encoding');
      transformations.push('Label encoding');
      transformations.push('Agrupamento por frequência');
    }

    if (column.type === 'temporal') {
      transformations.push('Extrair ano, mês, dia');
      transformations.push('Calcular idade/tempo decorrido');
      transformations.push('Criar variáveis sazonais');
    }

    return transformations;
  };

  const processFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    setProcessingStep('Lendo arquivo...');
    setProgress(10);
    setErrors([]);

    try {
      const text = await file.text();
      
      setProcessingStep('Analisando estrutura...');
      setProgress(30);

      Papa.parse(text, {
        header: true,
        dynamicTyping: false,
        skipEmptyLines: true,
        complete: (results) => {
          setProcessingStep('Processando colunas...');
          setProgress(50);

          if (results.errors.length > 0) {
            setErrors(results.errors.map(e => e.message));
          }

          const columns: DataColumn[] = [];
          
          if (results.data.length === 0) {
            setErrors(['Arquivo vazio ou formato inválido']);
            setIsProcessing(false);
            return;
          }

          const headers = Object.keys(results.data[0] as any);
          
          headers.forEach((header, index) => {
            setProcessingStep(`Analisando coluna: ${header}`);
            setProgress(50 + (index / headers.length) * 30);

            const values = results.data.map((row: any) => row[header]);
            const type = detectColumnType(values);
            const statistics = calculateStatistics(values, type);
            const quality = assessDataQuality(values, type);

            const column: DataColumn = {
              name: header,
              type,
              values: values,
              originalValues: [...values],
              statistics,
              quality,
              suggestions: [],
              transformations: []
            };

            column.suggestions = generateSuggestions(column);
            column.transformations = generateTransformations(column);

            columns.push(column);
          });

          setProcessingStep('Executando análises...');
          setProgress(80);

          // Análise de correlações para variáveis numéricas
          const numericColumns = columns.filter(col => col.type === 'numeric');
          const correlations: { var1: string; var2: string; correlation: number; significance: number }[] = [];

          for (let i = 0; i < numericColumns.length; i++) {
            for (let j = i + 1; j < numericColumns.length; j++) {
              const col1 = numericColumns[i];
              const col2 = numericColumns[j];
              
              const pairs = col1.values.map((v1, idx) => [
                Number(String(v1).replace(',', '.')),
                Number(String(col2.values[idx]).replace(',', '.'))
              ]).filter(([a, b]) => !isNaN(a) && !isNaN(b));

              if (pairs.length > 3) {
                const correlation = calculateCorrelation(pairs.map(p => p[0]), pairs.map(p => p[1]));
                if (Math.abs(correlation) > 0.1) {
                  correlations.push({
                    var1: col1.name,
                    var2: col2.name,
                    correlation,
                    significance: calculateSignificance(correlation, pairs.length)
                  });
                }
              }
            }
          }

          // Detectar outliers
          const outliers = numericColumns.map(col => {
            const numValues = col.values.map(v => Number(String(v).replace(',', '.'))).filter(n => !isNaN(n));
            if (numValues.length < 4) return null;

            const sorted = [...numValues].sort((a, b) => a - b);
            const q1 = sorted[Math.floor(sorted.length * 0.25)];
            const q3 = sorted[Math.floor(sorted.length * 0.75)];
            const iqr = q3 - q1;
            const lowerBound = q1 - 1.5 * iqr;
            const upperBound = q3 + 1.5 * iqr;

            const outlierIndices: number[] = [];
            col.values.forEach((value, index) => {
              const num = Number(String(value).replace(',', '.'));
              if (!isNaN(num) && (num < lowerBound || num > upperBound)) {
                outlierIndices.push(index);
              }
            });

            return outlierIndices.length > 0 ? {
              column: col.name,
              outlierCount: outlierIndices.length,
              outlierIndices
            } : null;
          }).filter(Boolean) as any[];

          setProcessingStep('Finalizando...');
          setProgress(100);

          setParsedData(columns);
          setAnalysisResults({
            correlations,
            outliers,
            patterns: generatePatterns(columns),
            recommendations: generateRecommendations(columns)
          });

          setTimeout(() => {
            setIsProcessing(false);
            setProcessingStep('');
            setProgress(0);
          }, 500);
        },
        error: (error) => {
          setErrors([`Erro ao processar arquivo: ${error.message}`]);
          setIsProcessing(false);
        }
      });

    } catch (error: any) {
      setErrors([`Erro ao ler arquivo: ${error.message}`]);
      setIsProcessing(false);
    }
  }, []);

  const calculateCorrelation = (x: number[], y: number[]): number => {
    if (!x || !y || x.length === 0 || y.length === 0 || x.length !== y.length) {
      return 0;
    }

    const n = x.length;
    const sumX = x.reduce((a, b) => a + (b || 0), 0);
    const sumY = y.reduce((a, b) => a + (b || 0), 0);
    const sumXY = x.reduce((acc, xi, i) => acc + (xi || 0) * (y[i] || 0), 0);
    const sumX2 = x.reduce((acc, xi) => acc + (xi || 0) * (xi || 0), 0);
    const sumY2 = y.reduce((acc, yi) => acc + (yi || 0) * (yi || 0), 0);

    const numerator = n * sumXY - sumX * sumY;
    const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));

    return denominator === 0 ? 0 : numerator / denominator;
  };

  const calculateSignificance = (correlation: number, n: number): number => {
    const t = correlation * Math.sqrt((n - 2) / (1 - correlation * correlation));
    // Aproximação simples para p-value
    return Math.abs(t) > 2 ? 0.05 : 0.1;
  };

  const generatePatterns = (columns: DataColumn[]) => {
    const patterns: { description: string; confidence: number }[] = [];

    if (!columns || columns.length === 0) {
      return patterns;
    }

    // Padrão: Alta correlação
    const numericCols = columns.filter(col => col?.type === 'numeric') || [];
    if (numericCols.length >= 2) {
      patterns.push({
        description: `Dataset com ${numericCols.length} variáveis numéricas - adequado para análise de correlação`,
        confidence: 0.9
      });
    }

    // Padrão: Dados categóricos
    const categoricalCols = columns.filter(col => col?.type === 'categorical') || [];
    if (categoricalCols.length > 0) {
      patterns.push({
        description: `${categoricalCols.length} variáveis categóricas identificadas - ideais para análise CBA`,
        confidence: 0.85
      });
    }

    // Padrão: Qualidade dos dados
    const validColumns = columns.filter(col => col?.quality?.completeness !== undefined);
    if (validColumns.length > 0) {
      const avgCompleteness = validColumns.reduce((acc, col) => acc + (col.quality?.completeness || 0), 0) / validColumns.length;
      if (avgCompleteness > 95) {
        patterns.push({
          description: 'Excelente qualidade dos dados - completude > 95%',
          confidence: 0.95
        });
      } else if (avgCompleteness > 80) {
        patterns.push({
          description: 'Boa qualidade dos dados - algumas imputações podem ser necessárias',
          confidence: 0.75
        });
      }
    }

    return patterns;
  };

  const generateRecommendations = (columns: DataColumn[]): string[] => {
    const recommendations: string[] = [];

    if (!columns || columns.length === 0) {
      recommendations.push('Carregue um arquivo CSV para receber recomendações específicas');
      return recommendations;
    }

    const numericCols = columns.filter(col => col?.type === 'numeric') || [];
    const categoricalCols = columns.filter(col => col?.type === 'categorical') || [];

    if (numericCols.length >= 2) {
      recommendations.push('Executar análise de correlação entre variáveis numéricas');
      recommendations.push('Aplicar discretização em tercis para análise CBA');
    }

    if (categoricalCols.length > 0) {
      recommendations.push('Realizar análise de regras de associação (CBA)');
    }

    if (numericCols.length >= 3) {
      recommendations.push('Considerar análise de componentes principais (PCA)');
      recommendations.push('Executar análise de cluster (K-means + dendrograma)');
    }

    const lowQualityCols = columns.filter(col => col?.quality?.completeness !== undefined && col.quality.completeness < 90);
    if (lowQualityCols.length > 0) {
      const colNames = lowQualityCols.map(col => col?.name || 'N/A').join(', ');
      recommendations.push(`Tratar valores ausentes em: ${colNames}`);
    }

    if (recommendations.length === 0) {
      recommendations.push('Dataset processado com sucesso - pronto para análises avançadas');
    }

    return recommendations;
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.csv') && !file.name.endsWith('.txt')) {
        setErrors(['Formato não suportado. Use arquivos CSV ou TXT.']);
        return;
      }
      setUploadedFile(file);
      processFile(file);
    }
  };

  const renderDataPreview = () => (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">
            <DataObject sx={{ mr: 1 }} />
            Prévia dos Dados ({parsedData?.[0]?.values?.length || 0} registros)
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setShowRawData(true)}
            startIcon={<Visibility />}
            disabled={!parsedData || parsedData.length === 0}
          >
            Ver Todos os Dados
          </Button>
        </Box>

        <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                {(parsedData || []).slice(0, 10).map((col) => (
                  <TableCell key={col?.name || Math.random()}>
                    <Box>
                      <Typography variant="subtitle2">{col?.name || 'N/A'}</Typography>
                      <Chip 
                        size="small" 
                        label={col?.type || 'unknown'} 
                        color={
                          col?.type === 'numeric' ? 'primary' :
                          col?.type === 'categorical' ? 'secondary' :
                          col?.type === 'temporal' ? 'success' : 'default'
                        }
                      />
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {Array.from({ length: Math.min(10, parsedData?.[0]?.values?.length || 0) }, (_, i) => (
                <TableRow key={i}>
                  {(parsedData || []).slice(0, 10).map((col, colIndex) => (
                    <TableCell key={`${col?.name || colIndex}-${i}`}>
                      {String(col?.values?.[i] || '').substring(0, 50)}
                      {String(col?.values?.[i] || '').length > 50 && '...'}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );

  const renderAnalysisResults = () => (
    <Grid container spacing={3} sx={{ mt: 2 }}>
      {/* Estatísticas Gerais */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <Assessment sx={{ mr: 1 }} />
              Estatísticas do Dataset
            </Typography>
            <List dense>
              <ListItem>
                <ListItemIcon><DataObject /></ListItemIcon>
                <ListItemText 
                  primary={`${parsedData?.length || 0} colunas × ${parsedData?.[0]?.values?.length || 0} registros`}
                  secondary="Dimensões do dataset"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon><Functions /></ListItemIcon>
                <ListItemText 
                  primary={`${parsedData?.filter(col => col.type === 'numeric')?.length || 0} numéricas, ${parsedData?.filter(col => col.type === 'categorical')?.length || 0} categóricas`}
                  secondary="Distribuição de tipos"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon><CheckCircle /></ListItemIcon>
                <ListItemText 
                  primary={`${parsedData?.length > 0 ? (parsedData.reduce((acc, col) => acc + (col.quality?.completeness || 0), 0) / parsedData.length).toFixed(1) : '0'}%`}
                  secondary="Qualidade média dos dados"
                />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Grid>

      {/* Correlações */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <TrendingUp sx={{ mr: 1 }} />
              Correlações Significativas
            </Typography>
            {analysisResults.correlations && analysisResults.correlations.length > 0 ? (
              <List dense>
                {analysisResults.correlations.slice(0, 5).map((corr, index) => (
                  <ListItem key={index}>
                    <ListItemText 
                      primary={`${corr.var1 || 'N/A'} ↔ ${corr.var2 || 'N/A'}`}
                      secondary={`r = ${(corr.correlation || 0).toFixed(3)} (p < ${corr.significance || 0.1})`}
                    />
                    <Chip 
                      size="small"
                      label={Math.abs(corr.correlation || 0) > 0.7 ? 'Forte' : Math.abs(corr.correlation || 0) > 0.3 ? 'Moderada' : 'Fraca'}
                      color={Math.abs(corr.correlation || 0) > 0.7 ? 'error' : Math.abs(corr.correlation || 0) > 0.3 ? 'warning' : 'default'}
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Nenhuma correlação significativa encontrada
              </Typography>
            )}
          </CardContent>
        </Card>
      </Grid>

      {/* Padrões Identificados */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <AutoAwesome sx={{ mr: 1 }} />
              Padrões Identificados
            </Typography>
            <Grid container spacing={2}>
              {analysisResults.patterns?.map((pattern, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <Alert 
                    severity={pattern.confidence > 0.8 ? 'success' : 'info'}
                    sx={{ height: '100%' }}
                  >
                    <Typography variant="body2">
                      {pattern.description}
                    </Typography>
                    <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                      Confiança: {(pattern.confidence * 100).toFixed(0)}%
                    </Typography>
                  </Alert>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Recomendações */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <Science sx={{ mr: 1 }} />
              Recomendações Científicas
            </Typography>
            <List>
              {analysisResults.recommendations?.map((rec, index) => (
                <ListItem key={index}>
                  <ListItemIcon><CheckCircle color="primary" /></ListItemIcon>
                  <ListItemText primary={rec} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  return (
    <Box sx={{ maxWidth: 1200, margin: 'auto', p: 3 }}>
      <Typography variant="h4" gutterBottom align="center">
        <FileUpload sx={{ mr: 2, fontSize: 40 }} />
        Processador de Arquivos Inteligente
      </Typography>
      
      <Typography variant="h6" align="center" color="text.secondary" gutterBottom>
        Upload e análise automática de dados CSV com insights científicos
      </Typography>

      {/* Upload Area */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box
            sx={{
              border: '2px dashed #ccc',
              borderRadius: 2,
              p: 4,
              textAlign: 'center',
              cursor: 'pointer',
              '&:hover': { borderColor: 'primary.main' }
            }}
          >
            <input
              type="file"
              accept=".csv,.txt"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
              id="file-upload"
            />
            <label htmlFor="file-upload">
              <CloudUpload sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Clique para selecionar arquivo CSV
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Formatos suportados: .csv, .txt (máximo 10MB)
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 2 }}
                startIcon={<FileUpload />}
              >
                Selecionar Arquivo
              </Button>
            </label>
          </Box>
        </CardContent>
      </Card>

      {/* Errors */}
      {errors.length > 0 && (
        <Alert severity="error" sx={{ mb: 2 }}>
          <Typography variant="body2">
            {errors.map((error, index) => (
              <div key={index}>• {error}</div>
            ))}
          </Typography>
        </Alert>
      )}

      {/* Processing */}
      {isProcessing && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <Analytics sx={{ mr: 1 }} />
              Processando: {uploadedFile?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {processingStep}
            </Typography>
            <LinearProgress variant="determinate" value={progress} sx={{ mt: 2 }} />
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {parsedData.length > 0 && !isProcessing && (
        <>
          {renderDataPreview()}
          {renderAnalysisResults()}
        </>
      )}

      {/* Raw Data Dialog */}
      <Dialog open={showRawData} onClose={() => setShowRawData(false)} maxWidth="xl" fullWidth>
        <DialogTitle>Dados Completos</DialogTitle>
        <DialogContent>
          <TableContainer sx={{ maxHeight: 600 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  {parsedData.map((col) => (
                    <TableCell key={col.name}>{col.name}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.from({ length: parsedData[0]?.values.length || 0 }, (_, i) => (
                  <TableRow key={i}>
                    {parsedData.map((col) => (
                      <TableCell key={col.name}>
                        {String(col.values[i] || '')}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowRawData(false)}>Fechar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProcessadorArquivosInteligente;
