// src/App.tsx

import React, { useState } from 'react';
// Se o seu projeto tem um App.css, importe-o. Se não, use o index.css
// import './App.css'; 

// Definição dos modelos para o select
const modelos = [
  { value: 'mm1', label: 'M/M/1' },
  { value: 'mmc', label: 'M/M/c' },
  { value: 'mm1k', label: 'M/M/1/K' },
  { value: 'mmck', label: 'M/M/c/K' },
  { value: 'md1', label: 'M/D/1' },
  { value: 'mg1', label: 'M/G/1' },
];

// Estrutura de dados para os inputs
interface InputData {
  lambda: number | ''; // Taxa de Chegada (λ)
  mu: number | '';     // Taxa de Serviço (μ)
  c: number | '';      // Número de Servidores (c)
  k: number | '';      // Capacidade do Sistema (K)
  // Adicione outros inputs se necessário, como 'sigma' para M/G/1
}

// Estrutura para os resultados
interface MetricResults {
  rho: string;
  L: string;
  Lq: string;
  W: string;
  Wq: string;
}

// Card de exibição de métricas - Componente simples (você vai estilizar no CSS)
const MetricCard: React.FC<{ title: string; value: string; description: string }> = ({ title, value, description }) => (
  <div className="metric-card">
    <p className="card-title">{title}</p>
    <p className="card-value">{value}</p>
    <p className="card-description">{description}</p>
  </div>
);


function App() {
  const [modeloSelecionado, setModeloSelecionado] = useState(modelos[0].value);
  const [inputData, setInputData] = useState<InputData>({
    lambda: '',
    mu: '',
    c: 1, 
    k: '',
  });

  // Simulação de resultados (para o layout aparecer)
  const [resultados, setResultados] = useState<MetricResults | null>(null);
  const [erro, setErro] = useState<string>('');


  // --- Funções de Manipulação (para Tamires) ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const numericValue = name !== 'modelo' && value !== '' ? parseFloat(value) : value;

    if (name === 'modelo') {
      setModeloSelecionado(value);
    } else {
      setInputData({
        ...inputData,
        [name]: numericValue,
      });
    }
  };

  const handleCalcular = () => {
    // Simulação de Cálculo/Validação (Para ser substituído pela lógica do Gian/Tamires)
    setErro(''); 
    
    if (inputData.lambda === '' || inputData.mu === '' || (inputData.lambda as number) >= (inputData.mu as number) * (inputData.c || 1) && !['mm1k', 'mmck'].includes(modeloSelecionado)) {
        setErro('Erro: Taxa de Chegada deve ser menor que a Taxa de Serviço.');
        setResultados(null);
        return;
    }

    setResultados({
        rho: '0.50',
        L: '1.00 clientes',
        Lq: '0.50 clientes',
        W: '2.00 und. tempo',
        Wq: '1.00 und. tempo',
    });
  };
  // ---------------------------------------------


  // Função para renderizar os inputs relevantes para o modelo escolhido
  const renderInputs = () => {
    const isMMcOrMMcK = ['mmc', 'mmck'].includes(modeloSelecionado);
    const isKModel = ['mm1k', 'mmck'].includes(modeloSelecionado);

    return (
      <div className="input-group-grid">
        {/* Input λ (Sempre visível) */}
        <InputComponent 
          label="Taxa de Chegada (λ)" 
          name="lambda" 
          value={inputData.lambda} 
          onChange={handleInputChange} 
          placeholder="Ex: 5 clientes/hora"
        />

        {/* Input μ (Sempre visível) */}
        <InputComponent 
          label="Taxa de Serviço (μ)" 
          name="mu" 
          value={inputData.mu} 
          onChange={handleInputChange} 
          placeholder="Ex: 6 clientes/hora"
        />

        {/* Input c (Servidores) */}
        {isMMcOrMMcK && (
          <InputComponent 
            label="Número de Servidores (c)" 
            name="c" 
            value={inputData.c} 
            onChange={handleInputChange} 
            placeholder="Ex: 2"
          />
        )}
        
        {/* Input K (Capacidade) */}
        {isKModel && (
          <InputComponent 
            label="Capacidade do Sistema (K)" 
            name="k" 
            value={inputData.k} 
            onChange={handleInputChange} 
            placeholder="Ex: 10"
          />
        )}
        
        {/* Input para Desvio Padrão (σ) para M/G/1 (Opcional, Gian decide se precisa) */}
        {modeloSelecionado === 'mg1' && (
            <InputComponent 
                label="Desvio Padrão do Serviço (σ)" 
                name="sigma" 
                value={''} // Placeholder
                onChange={handleInputChange} 
                placeholder="Ex: 0.1"
            />
        )}
      </div>
    );
  };

  return (
    <div className="app-container">
      
      {/* Título Principal */}
      <header className="header">
        <h1 className="main-title">Calculadora de Teoria das Filas</h1>
        <p className="subtitle">
          Ferramenta para cálculo das métricas de 6 modelos clássicos de filas.
        </p>
      </header>

      {/* Card Principal - Formulário */}
      <main className="form-card">
        
        <h2 className="section-title">Configuração do Modelo</h2>

        {/* Seleção do Modelo */}
        <div className="input-field">
          <label className="input-label">
            Selecione o Modelo de Fila
          </label>
          <select
            name="modelo"
            value={modeloSelecionado}
            onChange={handleInputChange}
            className="select-model"
          >
            {modelos.map((modelo) => (
              <option key={modelo.value} value={modelo.value}>
                {modelo.label}
              </option>
            ))}
          </select>
        </div>

        {/* Campos de Entrada */}
        <h3 className="section-title sub-title">Parâmetros de Entrada</h3>
        {renderInputs()}

        {/* Botão de Cálculo */}
        <button
          onClick={handleCalcular}
          className="calculate-button"
        >
          🚀 Calcular Métricas
        </button>
      </main>

      {/* Área de Erro/Resultado */}
      <section className="results-section">
        {/* Mensagem de Erro */}
        {erro && (
          <div className="error-message">
            <p><strong>Validação:</strong> {erro}</p>
          </div>
        )}

        {/* Exibição dos Resultados */}
        {resultados && (
          <div className="results-card">
            <h2 className="section-title">Resultados Calculados ({modelos.find(m => m.value === modeloSelecionado)?.label})</h2>
            <div className="metrics-grid">
              <MetricCard title="Utilização (ρ)" value={resultados.rho} description="Probabilidade de Servidor Ocupado" />
              <MetricCard title="Clientes no Sistema (L)" value={resultados.L} description="Número médio total" />
              <MetricCard title="Clientes na Fila (Lq)" value={resultados.Lq} description="Número médio esperando" />
              <MetricCard title="Tempo no Sistema (W)" value={resultados.W} description="Tempo médio total" />
              <MetricCard title="Tempo na Fila (Wq)" value={resultados.Wq} description="Tempo médio de espera" />
            </div>
          </div>
        )}
      </section>

    </div>
  );
}


// Componente auxiliar para padronizar os inputs
const InputComponent: React.FC<{ label: string; name: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string }> = ({ label, name, value, onChange, placeholder }) => (
    <div className="input-field">
        <label htmlFor={name} className="input-label">
            {label}
        </label>
        <input
            type="number"
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            min="0"
            step="any"
            className="input-text"
        />
    </div>
);


export default App;