import React, { useState, useEffect, useRef } from "react";
import SorteioTable from "./SorteioTable";
import "./App.css";

const App: React.FC = () => {
  const [unidadesTexto, setUnidadesTexto] = useState<string>("");
  const [vagasTexto, setVagasTexto] = useState<string>("");
  const [unidades, setUnidades] = useState<string[]>([]);
  const [vagas, setVagas] = useState<string[]>([]);
  const [unidadeSelecionada, setUnidadeSelecionada] = useState<string>("");
  const [vagaSelecionada, setVagaSelecionada] = useState<string>("");
  const [vagaSelecionada2, setVagaSelecionada2] = useState<string>("");
  const [sorteioNome, setSorteioNome] = useState<string>("");
  const [sorteios, setSorteios] = useState<{ unidade: string; vaga: string; sorteio: string; timestamp: string }[]>([]);
  const [mensagemDuplicada, setMensagemDuplicada] = useState<string>("");
  const [logs, setLogs] = useState<string[]>([]);

  const firstRender = useRef(true);

  const dataAgoraFormatada = () => {
    const now = new Date();
    return now.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })
      .split("/")
      .reverse()
      .join("-") + " " +
      now.toLocaleTimeString("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour12: false
      });
  }

  const addLog = (msg: string) => {
    const timestamp = dataAgoraFormatada();
    const logMsg = `[${timestamp}] ${msg}`;
    setLogs(prev => [logMsg, ...prev]);
  };

  useEffect(() => {
    const data = localStorage.getItem("sorteioData");
    if (data) {
      const parsed = JSON.parse(data);
      setUnidades(parsed.unidades || []);
      setVagas(parsed.vagas || []);
      setUnidadesTexto((parsed.unidades || []).join("\n"));
      setVagasTexto((parsed.vagas || []).join("\n"));
      setSorteios(parsed.sorteios || []);
      setLogs(parsed.logs || []);
      setSorteioNome(parsed.sorteioNome || "");
    }
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    localStorage.setItem("sorteioData", JSON.stringify({ unidades, vagas, sorteios, logs, sorteioNome }));
  }, [unidades, vagas, sorteios, logs, sorteioNome]);

  const atualizarUnidades = (texto: string) => {
    setUnidadesTexto(texto);
    const lista = texto.split("\n").map(item => item.trim()).filter(item => item !== "");
    setUnidades(lista);
    addLog("Campo Unidades atualizado");
  };

  const atualizarVagas = (texto: string) => {
    setVagasTexto(texto);
    const lista = texto.split("\n").map(item => item.trim()).filter(item => item !== "");
    setVagas(lista);
    addLog("Campo Vagas atualizado");
  };

  // Função auxiliar para interpretar linha de vaga
  const interpretarLinhaVaga = (linha: string): { vaga1: string; vaga2?: string } => {
    const partes = linha.split(/\s|\t/).filter(p => p !== "");
    if (partes.length === 1 && /^\d+$/.test(partes[0])) {
      return { vaga1: partes[0] }; // só número
    }
    if (partes.length >= 3 && /^\d+$/.test(partes[0]) && partes[1].toLowerCase() === "dupla" && /^\d+$/.test(partes[2])) {
      return { vaga1: partes[0], vaga2: partes[2] }; // número + Dupla + outro número
    }
    if (partes.length === 2 && /^\d+$/.test(partes[0]) && ((partes[1].toLowerCase() === "simples") || partes[1].toLowerCase() === "dupla")) {
      return { vaga1: partes[0] }; // número + Simples / Dupla (sozinho)
    }
    return { vaga1: partes[0] }; // fallback
  };

  const sortearUnidade = () => {
    if (unidades.length === 0) return alert("Nenhuma unidade disponível!");
    const sorteado = unidades[Math.floor(Math.random() * unidades.length)];
    setUnidadeSelecionada(sorteado);
    addLog(`Sortear Unidade → ${sorteado}`);
  };

  const sortearVaga = () => {
    if (vagas.length === 0) return alert("Nenhuma vaga disponível!");
    const sorteada = vagas[Math.floor(Math.random() * vagas.length)];
    const interpretada = interpretarLinhaVaga(sorteada);
    setVagaSelecionada(interpretada.vaga1);
    setVagaSelecionada2(interpretada.vaga2 || "");
    addLog(`Sortear Vaga → ${interpretada.vaga1}${interpretada.vaga2 ? " e " + interpretada.vaga2 : ""}`);
  };

  const sortearAmbos = () => {
    if (unidades.length === 0 || vagas.length === 0) {
      alert("Não há unidades ou vagas suficientes para sortear ambos!");
      return;
    }
    const unidade = unidades[Math.floor(Math.random() * unidades.length)];
    const sorteada = vagas[Math.floor(Math.random() * vagas.length)];
    const interpretada = interpretarLinhaVaga(sorteada);
    setUnidadeSelecionada(unidade);
    setVagaSelecionada(interpretada.vaga1);
    setVagaSelecionada2(interpretada.vaga2 || "");
    addLog(`Sortear Unidade e Vaga → ${unidade} / ${interpretada.vaga1}${interpretada.vaga2 ? " e " + interpretada.vaga2 : ""}`);
  };

  const removerVaga = () => {
    if (!vagaSelecionada && !vagaSelecionada2) {
      addLog("Botão Remover Vaga → Nenhum valor informado");
      return;
    }

    let removidas: string[] = [];

    if (vagaSelecionada && vagas.includes(vagaSelecionada)) {
      const novasVagas = vagas.filter(v => v !== vagaSelecionada);
      setVagas(novasVagas);
      setVagasTexto(novasVagas.join("\n"));
      removidas.push(vagaSelecionada);
    }

    if (vagaSelecionada2 && vagas.includes(vagaSelecionada2)) {
      const novasVagas = vagas.filter(v => v !== vagaSelecionada2);
      setVagas(novasVagas);
      setVagasTexto(novasVagas.join("\n"));
      removidas.push(vagaSelecionada2);
    }

    if (removidas.length > 0) {
      addLog(`Vagas removidas → ${removidas.join(", ")}`);
    } else {
      addLog("Nenhuma vaga removida");
    }

    setVagaSelecionada("");
    setVagaSelecionada2("");
  };

  const associar = () => {
    setMensagemDuplicada("");

    if (!unidadeSelecionada) sortearUnidade();
    if (!vagaSelecionada) sortearVaga();

    if (!unidadeSelecionada || !vagaSelecionada) {
      alert("Não foi possível associar. Verifique listas.");
      return;
    }

    if (sorteios.some(s => s.vaga === vagaSelecionada)) {
      setMensagemDuplicada(`A vaga "${vagaSelecionada}" já foi associada a outra unidade!`);
      return;
    }
    if (vagaSelecionada2 && sorteios.some(s => s.vaga === vagaSelecionada2)) {
      setMensagemDuplicada(`A vaga "${vagaSelecionada2}" já foi associada a outra unidade!`);
      return;
    }

    const timestamp = dataAgoraFormatada();

    const novoSorteios: { unidade: string; vaga: string; sorteio: string; timestamp: string }[] = [
      { unidade: unidadeSelecionada, vaga: vagaSelecionada, sorteio: sorteioNome, timestamp }
    ];

    if (vagaSelecionada2.trim() !== "") {
      novoSorteios.push({
        unidade: unidadeSelecionada,
        vaga: vagaSelecionada2,
        sorteio: sorteioNome,
        timestamp
      });
    }

    setSorteios([...novoSorteios, ...sorteios]);
    addLog(`Associar → ${unidadeSelecionada}, Vaga(s): ${[vagaSelecionada, vagaSelecionada2].filter(v => v).join(", ")}`);

    const novasUnidades = unidades.filter(u => u !== unidadeSelecionada);
    const novasVagas = vagas.filter(v => v !== vagaSelecionada && v !== vagaSelecionada2);
    setUnidades(novasUnidades);
    setVagas(novasVagas);

    setUnidadesTexto(novasUnidades.join("\n"));
    setVagasTexto(novasVagas.join("\n"));

    setUnidadeSelecionada("");
    setVagaSelecionada("");
    setVagaSelecionada2("");
  };

  const associarTudo = () => {
    setMensagemDuplicada("");
    if (unidades.length === 0 || vagas.length === 0) {
      alert("Não há unidades ou vagas suficientes para associar tudo!");
      return;
    }

    let novasUnidades = [...unidades];
    let novasVagas = [...vagas];
    let novosSorteios = [...sorteios];

    while (novasUnidades.length > 0 && novasVagas.length > 0) {
      const unidade = novasUnidades[Math.floor(Math.random() * novasUnidades.length)];
      const linhaVaga = novasVagas[Math.floor(Math.random() * novasVagas.length)];
      const interpretada = interpretarLinhaVaga(linhaVaga);

      if (novosSorteios.some(s => s.vaga === interpretada.vaga1)) {
        setMensagemDuplicada(`A vaga "${interpretada.vaga1}" já foi associada a outra unidade!`);
        novasVagas = novasVagas.filter(v => v !== linhaVaga);
        continue;
      }

      const timestamp = dataAgoraFormatada();
      novosSorteios.push({ unidade, vaga: interpretada.vaga1, sorteio: sorteioNome, timestamp });
      addLog(`Associar Vaga à Unidade → ${unidade}, Vaga(s): ${interpretada.vaga1}`);

      if (interpretada.vaga2 && !novosSorteios.some(s => s.vaga === interpretada.vaga2)) {
        novosSorteios.push({ unidade, vaga: interpretada.vaga2, sorteio: sorteioNome, timestamp });
        addLog(`Associar Vaga à Unidade → ${unidade}, Vaga(s): ${interpretada.vaga2}`);
      }

      novasUnidades = novasUnidades.filter(u => u !== unidade);
      novasVagas = novasVagas.filter(v => v !== linhaVaga);
    }

    setSorteios(novosSorteios);
    setUnidades(novasUnidades);
    setVagas(novasVagas);
    setUnidadesTexto(novasUnidades.join("\n"));
    setVagasTexto(novasVagas.join("\n"));

    addLog("Associar Tudo executado");
  };

  const exportarCSV = () => {
    if (sorteios.length === 0) {
      alert("Não há dados para exportar.");
      return;
    }

    const linhas = [
      "Unidade,Vaga,Sorteio,Horário",
      ...sorteios.map(s =>
        `${s.unidade.replace(/\t/g, " ")},${s.vaga.replace(/\t/g, " ")},${s.sorteio.replace(/\t/g, " ")},${s.timestamp}`
      )
    ];

    const blob = new Blob([linhas.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "sorteios.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addLog("Exportação para CSV realizada");
  };

  const copiarTabela = () => {
    if (sorteios.length === 0) {
      alert("Não há dados para copiar.");
      return;
    }

    const linhas = [
      "Unidade\tVaga\tSorteio\tHorário",
      ...sorteios.map(s =>
        `${s.unidade.replace(/\t/g, " ")}\t${s.vaga.replace(/\t/g, " ")}\t${s.sorteio.replace(/\t/g, " ")}\t${s.timestamp}`
      )
    ];

    const texto = linhas.join("\n");

    navigator.clipboard.writeText(texto)
      .then(() => {
        addLog("Tabela copiada para a área de transferência");
      })
      .catch(() => {
        alert("Falha ao copiar a tabela.");
      });
  };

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
            <button className="btn-sortear" onClick={sortearUnidade}>Sortear Unidade</button>
            <input
              type="text"
              value={unidadeSelecionada}
              onChange={(e) => setUnidadeSelecionada(e.target.value)}
              placeholder="Unidade"
            />
            <button className="btn-remover" onClick={() => {
              if (unidadeSelecionada && unidades.includes(unidadeSelecionada)) {
                const novasUnidades = unidades.filter(u => u !== unidadeSelecionada);
                setUnidades(novasUnidades);
                setUnidadesTexto(novasUnidades.join("\n"));
                setUnidadeSelecionada("");
                addLog(`Unidade removida → ${unidadeSelecionada}`);
              }
            }}>Remover</button>
          </div>

          <div className="actions-inline">
            <button className="btn-sortear-ambos" onClick={sortearAmbos}>Sortear Unidade e Vaga</button>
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
            <button className="btn-sortear" onClick={sortearVaga}>Sortear Vaga</button>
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
            <button className="btn-remover" onClick={removerVaga}>Remover</button>
          </div>

          <div className="actions-inline">
            <button className="btn-associar" onClick={associar}>Associar Vaga à Unidade</button>
            <button className="btn-associar-tudo" onClick={associarTudo}>Associar Tudo</button>
          </div>

          {mensagemDuplicada && <p className="error">{mensagemDuplicada}</p>}
        </div>
      </div>

      <p className="counter">{sorteios.length} itens sorteados</p>
      <SorteioTable sorteios={sorteios} onRemove={(index) => {
        const item = sorteios[index];
        if (window.confirm(`Remover?\nUnidade: ${item.unidade}\nVaga: ${item.vaga}`)) {
          const novaLista = [...sorteios];
          novaLista.splice(index, 1);
          setSorteios(novaLista);
          addLog(`Linha removida → Unidade: ${item.unidade}, Vaga: ${item.vaga}`);
        }
      }} />

      <div className="export-zone">
        <button className="btn-exportar" onClick={exportarCSV}>Exportar para CSV</button>
        <button className="btn-copiar-tabela" onClick={copiarTabela}>Copiar tabela</button>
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
        <button className="btn-limpar" onClick={() => {
          if (window.confirm("Você tem certeza que quer limpar a base de dados local?")) {
            localStorage.clear();
            setUnidades([]);
            setVagas([]);
            setSorteios([]);
            setUnidadeSelecionada("");
            setVagaSelecionada("");
            setVagaSelecionada2("");
            setLogs([]);
            setSorteioNome("");
            setUnidadesTexto("");
            setVagasTexto("");
            setMensagemDuplicada("");
            addLog("Base de dados local limpa");
          }
        }}>Limpar base de dados local</button>
      </div>
    </div>
  );
};

export default App;