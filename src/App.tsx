import React from 'react';
import SorteioTable from './SorteioTable';
import './App.css';
import useSorteio from './hooks/useSorteio';

const App: React.FC = () => {
  const {
    unidadesTexto,
    vagasTexto,
    unidades,
    vagas,
    unidadeSelecionada,
    vagaSelecionada,
    vagaSelecionada2,
    sorteioNome,
    sorteios,
    mensagemDuplicada,
    logs,
    setSorteioNome,
    setUnidadeSelecionada,
    setVagaSelecionada,
    setVagaSelecionada2,
    atualizarUnidades,
    atualizarVagas,
    sortearUnidade,
    sortearVaga,
    sortearAmbos,
    removerVaga,
    associar,
    associarTudo,
    exportarCSV,
    copiarTabela,
    limparBaseLocal,
    addLog,
    setSorteios,
    setUnidades,
    setUnidadesTexto,
  } = useSorteio();

  return (
    <div className="container">
      <h1>Sistema de Sorteio de Vagas</h1>

      <div className="input-block">
        <input
          type="text"
          placeholder="Nome do sorteio"
          value={sorteioNome}
          onChange={(e) => setSorteioNome(e.target.value)}
        />
      </div>

      <div className="main-grid">
        <div className="input-block">
          <textarea
            placeholder="Lista de unidades"
            value={unidadesTexto}
            onChange={(e) => atualizarUnidades(e.target.value)}
          />
          <p className="counter">{unidades.length} unidades restantes</p>

          <div className="actions-inline">
            <button className="btn-sortear" onClick={sortearUnidade}>
              Sortear Unidade
            </button>
            <input
              type="text"
              value={unidadeSelecionada}
              onChange={(e) => setUnidadeSelecionada(e.target.value)}
              placeholder="Unidade"
            />
            <button
              className="btn-remover"
              onClick={() => {
                if (unidadeSelecionada && unidades.includes(unidadeSelecionada)) {
                  const novasUnidades = unidades.filter((u) => u !== unidadeSelecionada);
                  setUnidades(novasUnidades);
                  setUnidadesTexto(novasUnidades.join('\n'));
                  setUnidadeSelecionada('');
                  addLog(`Unidade removida → ${unidadeSelecionada}`);
                }
              }}
            >
              Remover
            </button>
          </div>

          <div className="actions-inline">
            <button className="btn-sortear-ambos" onClick={sortearAmbos}>
              Sortear Unidade e Vaga
            </button>
          </div>
        </div>

        <div className="input-block">
          <textarea
            placeholder="Lista de vagas"
            value={vagasTexto}
            onChange={(e) => atualizarVagas(e.target.value)}
          />
          <p className="counter">{vagas.length} vagas restantes</p>

          <div className="actions-inline">
            <button className="btn-sortear" onClick={sortearVaga}>
              Sortear Vaga
            </button>
            <input
              type="text"
              className="input-small"
              value={vagaSelecionada}
              onChange={(e) => setVagaSelecionada(e.target.value)}
              placeholder="Vaga"
            />
            <input
              type="text"
              className="input-small"
              value={vagaSelecionada2}
              onChange={(e) => setVagaSelecionada2(e.target.value)}
              placeholder="Segunda vaga"
            />
            <button className="btn-remover" onClick={removerVaga}>
              Remover
            </button>
          </div>

          <div className="actions-inline">
            <button className="btn-associar" onClick={associar}>
              Associar Vaga à Unidade
            </button>
            <button className="btn-associar-tudo" onClick={associarTudo}>
              Associar Tudo
            </button>
          </div>

          {mensagemDuplicada && <p className="error">{mensagemDuplicada}</p>}
        </div>
      </div>

      <p className="counter">{sorteios.length} itens sorteados</p>
      <SorteioTable
        sorteios={sorteios}
        onRemove={(index) => {
          const item = sorteios[index];
          if (window.confirm(`Remover?\nUnidade: ${item.unidade}\nVaga: ${item.vaga}`)) {
            const novaLista = [...sorteios];
            novaLista.splice(index, 1);
            setSorteios(novaLista);
            addLog(`Linha removida → Unidade: ${item.unidade}, Vaga: ${item.vaga}`);
          }
        }}
      />

      <div className="export-zone">
        <button className="btn-exportar" onClick={exportarCSV}>
          Exportar para CSV
        </button>
        <button className="btn-copiar-tabela" onClick={copiarTabela}>
          Copiar tabela
        </button>
      </div>

      <div className="audit-log">
        <h3>Log de Auditoria</h3>
        <div className="log-container">
          {logs.map((log, i) => (
            <p key={i}>{log}</p>
          ))}
        </div>
      </div>

      <div className="danger-zone">
        <button
          className="btn-limpar"
          onClick={() => {
            if (window.confirm('Você tem certeza que quer limpar a base de dados local?')) {
              limparBaseLocal();
            }
          }}
        >
          Limpar base de dados local
        </button>
      </div>
    </div>
  );
};

export default App;
