
import React, { useState } from 'react';
import { MetricCard } from './components/MetricCard';
import { InputComponent } from './components/InputComponent';
import { calculateMM1Metrics, calculateMMcMetrics, calculateMD1Metrics, calculateMG1Metrics, calculateMM1KMetrics, calculateMMcKMetrics } from './utils/metrics';

const modelos = [
  { value: 'mm1', label: 'M/M/1' },
  { value: 'mmc', label: 'M/M/c' },
  { value: 'mm1k', label: 'M/M/1/K' },
  { value: 'mmck', label: 'M/M/c/K' },
  { value: 'md1', label: 'M/D/1' },
  { value: 'mg1', label: 'M/G/1' },
] as const;

// Estrutura de dados para os inputs
interface InputData {
  lambda: number | ''; // Taxa de Chegada (λ)
  mu: number | '';     // Taxa de Serviço (μ)
  c: number | '';      // Número de Servidores (c)
  k: number | '';      // Capacidade do Sistema (K)
  serviceTime: number | ''; // Tempo médio de serviço para M/D/1 e M/G/1
  sigma: number | ''; // Variância do tempo de serviço para M/G/1
}

// Estrutura para os resultados
interface MetricResults {
  rho: string;
  L: string;
  Lq: string;
  W: string;
  Wq: string;
  P0: string;
  PK?: string;
  Pqueue?: string;
  lambdaEffective?: string;
  rhoEffective?: string;
  Cv2?: string;
}


function App() {
  const [modeloSelecionado, setModeloSelecionado] = useState<typeof modelos[number]['value']>(modelos[0].value);
  const [inputData, setInputData] = useState<InputData>({
    lambda: '',
    mu: '',
    c: '',
    k: '',
    serviceTime: '',
    sigma: '',
  });

  const [resultados, setResultados] = useState<MetricResults | null>(null);
  const [erro, setErro] = useState<string>('');

  function handleModelChange(event: React.ChangeEvent<HTMLSelectElement>) {
    setModeloSelecionado(event.target.value as typeof modelos[number]['value']);
    setErro('');
    setResultados(null);
  }

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    const numericValue = value !== '' ? parseFloat(value) : value;

    setInputData({
      ...inputData,
      [name]: numericValue,
    });

  }

  function handleCalcular() {
    setErro('');

    if (modeloSelecionado === 'mm1') {
      if (inputData.lambda === '' || inputData.mu === '') {
        setErro('Por favor, preencha todos os campos obrigatórios.');
        setResultados(null);
        return;
      }

      try {
        const results = calculateMM1Metrics(inputData.lambda as number, inputData.mu as number);
        setResultados({
          rho: (results.rho * 100).toFixed(2) + '%',
          L: results.L.toFixed(2) + ' clientes',
          Lq: results.Lq.toFixed(2) + ' clientes',
          W: results.W.toFixed(2) + ' und. tempo',
          Wq: results.Wq.toFixed(2) + ' und. tempo',
          P0: (results.P0 * 100).toFixed(2) + '%',
        });
      } catch (error) {
        setErro((error as Error).message);
        setResultados(null);
        return;
      }
    }

    if (modeloSelecionado === 'mmc') {
      if (inputData.lambda === '' || inputData.mu === '' || inputData.c === '') {
        setErro('Por favor, preencha todos os campos obrigatórios.');
        setResultados(null);
        return;
      }

      try {
        const results = calculateMMcMetrics(
          inputData.lambda as number,
          inputData.mu as number,
          inputData.c as number
        );
        setResultados({
          rho: (results.rho * 100).toFixed(2) + '%',
          L: results.L.toFixed(2) + ' clientes',
          Lq: results.Lq.toFixed(2) + ' clientes',
          W: results.W.toFixed(2) + ' und. tempo',
          Wq: results.Wq.toFixed(2) + ' und. tempo',
          P0: (results.P0 * 100).toFixed(2) + '%',
          Pqueue: (results.Pqueue * 100).toFixed(2) + '%',
        });
      } catch (error) {
        setErro((error as Error).message);
        setResultados(null);
        return;
      }
    }

    if (modeloSelecionado === 'mm1k') {
      if (inputData.lambda === '' || inputData.mu === '' || inputData.k === '') {
        setErro('Por favor, preencha todos os campos obrigatórios.');
        setResultados(null);
        return;
      }

      try {
        const results = calculateMM1KMetrics(
          inputData.lambda as number,
          inputData.mu as number,
          inputData.k as number
        );
        setResultados({
          rho: (results.rho * 100).toFixed(2) + '%',
          L: results.L.toFixed(2) + ' clientes',
          Lq: results.Lq.toFixed(2) + ' clientes',
          W: results.W.toFixed(2) + ' und. tempo',
          Wq: results.Wq.toFixed(2) + ' und. tempo',
          P0: (results.P0 * 100).toFixed(2) + '%',
          PK: (results.PK * 100).toFixed(2) + '%',
          lambdaEffective: results.lambdaEff.toFixed(2) + ' clientes/und. tempo',
        });
      } catch (error) {
        setErro((error as Error).message);
        setResultados(null);
        return;
      }
    }

    if (modeloSelecionado === 'mmck') {
      if (inputData.lambda === '' || inputData.mu === '' || inputData.c === '' || inputData.k === '') {
        setErro('Por favor, preencha todos os campos obrigatórios.');
        setResultados(null);
        return;
      }

      try {
        const results = calculateMMcKMetrics(
          inputData.lambda as number,
          inputData.mu as number,
          inputData.c as number,
          inputData.k as number
        );
        setResultados({
          rho: (results.rho * 100).toFixed(2) + '%',
          L: results.L.toFixed(2) + ' clientes',
          Lq: results.Lq.toFixed(2) + ' clientes',
          W: results.W.toFixed(2) + ' und. tempo',
          Wq: results.Wq.toFixed(2) + ' und. tempo',
          P0: (results.P0 * 100).toFixed(2) + '%',
          PK: (results.PK * 100).toFixed(2) + '%',
          lambdaEffective: results.lambdaEff.toFixed(2) + ' clientes/und. tempo',
          rhoEffective: (results.rhoEff * 100).toFixed(2) + '%',
        });
      } catch (error) {
        setErro((error as Error).message);
        setResultados(null);
        return;
      }
    }

    if (modeloSelecionado === 'md1') {
      if (inputData.lambda === '' || inputData.serviceTime === '') {
        setErro('Por favor, preencha todos os campos obrigatórios.');
        setResultados(null);
        return;
      }

      try {
        const results = calculateMD1Metrics(
          inputData.lambda as number,
          inputData.serviceTime as number
        );
        setResultados({
          rho: (results.rho * 100).toFixed(2) + '%',
          L: results.L.toFixed(2) + ' clientes',
          Lq: results.Lq.toFixed(2) + ' clientes',
          W: results.W.toFixed(2) + ' und. tempo',
          Wq: results.Wq.toFixed(2) + ' und. tempo',
          P0: (results.P0 * 100).toFixed(2) + '%',
        });
      } catch (error) {
        setErro((error as Error).message);
        setResultados(null);
        return;
      }
    }

    if (modeloSelecionado === 'mg1') {
      if (inputData.lambda === '' || inputData.serviceTime === '' || inputData.sigma === '') {
        setErro('Por favor, preencha todos os campos obrigatórios.');
        setResultados(null);
        return;
      }

      try {
        const results = calculateMG1Metrics(
          inputData.lambda as number,
          inputData.serviceTime as number,
          inputData.sigma as number
        );
        setResultados({
          rho: (results.rho * 100).toFixed(2) + '%',
          Cv2: results.Cv2.toFixed(2),
          L: results.L.toFixed(2) + ' clientes',
          Lq: results.Lq.toFixed(2) + ' clientes',
          W: results.W.toFixed(2) + ' und. tempo',
          Wq: results.Wq.toFixed(2) + ' und. tempo',
          P0: (results.P0 * 100).toFixed(2) + '%',
        });
      } catch (error) {
        setErro((error as Error).message);
        setResultados(null);
        return;
      }
    }
  }


  return (
    <div className="app-container">
      <header className="header">
        <h1 className="main-title">Calculadora de Teoria das Filas</h1>
        <p className="subtitle">
          Ferramenta para cálculo das métricas de 6 modelos clássicos de filas.
        </p>
      </header>

      <main className="form-card">
        <h2 className="section-title">Configuração do Modelo</h2>
        <div className="input-field">
          <label className="input-label" htmlFor="modelo">
            Selecione o Modelo de Fila
          </label>
          <select
            name="modelo"
            id="modelo"
            value={modeloSelecionado}
            onChange={handleModelChange}
            className="select-model"
          >
            {modelos.map((modelo) => (
              <option key={modelo.value} value={modelo.value}>
                {modelo.label}
              </option>
            ))}
          </select>
        </div>

        <h3 className="section-title sub-title">Parâmetros de Entrada</h3>
        <div className="input-group-grid">
          <InputComponent
            label="Taxa de Chegada (λ)"
            name="lambda"
            value={inputData.lambda}
            onChange={handleInputChange}
            placeholder="Ex: 5 clientes/hora"
          />

          {
            (modeloSelecionado === 'md1' || modeloSelecionado === 'mg1') ? null : (
              <InputComponent
                label="Taxa de Serviço (μ)"
                name="mu"
                value={inputData.mu}
                onChange={handleInputChange}
                placeholder="Ex: 6 clientes/hora"
              />)
          }

          {
            (modeloSelecionado === 'mmc' || modeloSelecionado === 'mmck') ? (
              <InputComponent
                label="Número de Servidores (c)"
                name="c"
                value={inputData.c}
                onChange={handleInputChange}
                placeholder="Ex: 2"
              />
            ) : null
          }
          {
            modeloSelecionado === 'mm1k' || modeloSelecionado === "mmck" ? (<InputComponent
              label="Capacidade do Sistema (K)"
              name="k"
              value={inputData.k}
              onChange={handleInputChange}
              placeholder="Ex: 10"
            />) : null
          }

          {modeloSelecionado === 'md1' || modeloSelecionado === 'mg1' ? (
            <InputComponent
              label="Tempo Médio de Serviço (1/μ)"
              name="serviceTime"
              value={inputData.serviceTime}
              onChange={handleInputChange}
              placeholder="Ex: 0.1 horas"
            />
          ) : null}

          {modeloSelecionado === 'mg1' && (
            <InputComponent
              label="Desvio Padrão do Serviço (σ)"
              name="sigma"
              value={inputData.sigma}
              onChange={handleInputChange}
              placeholder="Ex: 0.1"
            />
          )}
        </div>

        <button
          onClick={handleCalcular}
          className="calculate-button"
        >
          🚀 Calcular Métricas
        </button>
      </main>

      <section className="results-section">
        {erro && (
          <div className="error-message">
            <p><strong>Erro:</strong> {erro}</p>
          </div>
        )}

        {resultados && (
          <div className="results-card">
            <h2 className="section-title">Resultados Calculados ({modelos.find(m => m.value === modeloSelecionado)?.label})</h2>
            <div className="metrics-grid">
              <MetricCard title="Utilização (ρ)" value={resultados.rho} description="Probabilidade de Servidor Ocupado" />
              <MetricCard title="Clientes no Sistema (L)" value={resultados.L} description="Número médio total" />
              <MetricCard title="Clientes na Fila (Lq)" value={resultados.Lq} description="Número médio esperando" />
              <MetricCard title="Tempo no Sistema (W)" value={resultados.W} description="Tempo médio total" />
              <MetricCard title="Tempo na Fila (Wq)" value={resultados.Wq} description="Tempo médio de espera" />
              <MetricCard
                title='Probabilidade do Sistema Vazio (P0)'
                value={resultados.P0}
                description='Probabilidade de não haver clientes no sistema'
              />
              {
                ['mm1k', 'mmck'].includes(modeloSelecionado) && resultados.PK && <MetricCard
                  title='Probabilidade de Sistema Cheio (PK)'
                  value={resultados.PK}
                  description='Probabilidade de o sistema estar na capacidade máxima'
                />
              }
              {
                ['mm1k', 'mmck'].includes(modeloSelecionado) && resultados.lambdaEffective && <MetricCard
                  title='Taxa de Chegada Efetiva (λeff)'
                  value={resultados.lambdaEffective}
                  description='Taxa de chegada ajustada pela capacidade do sistema'
                />
              }
              {
                modeloSelecionado === 'mmc' && resultados.Pqueue && <MetricCard
                  title='Probabilidade de Fila (Pqueue)'
                  value={resultados.Pqueue}
                  description='Probabilidade de haver clientes esperando na fila'
                />
              }
              {
                modeloSelecionado === 'mmck' && resultados.rhoEffective && <MetricCard
                  title='Utilização Efetiva (ρeff)'
                  value={resultados.rhoEffective}
                  description='Utilização do sistema ajustada pela capacidade'
                />
              }
              {
                modeloSelecionado === 'mg1' && resultados.Cv2 && <MetricCard
                  title='Coeficiente de Variação ao Quadrado (Cv²)'
                  value={resultados.Cv2}
                  description='Medida da variabilidade do tempo de serviço'
                />
              }
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;