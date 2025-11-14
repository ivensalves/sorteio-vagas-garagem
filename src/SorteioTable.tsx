import React, { useState } from 'react';

interface Sorteio {
  unidade: string;
  vaga: string;
  sorteio: string;
  timestamp: string;
}

interface Props {
  sorteios: Sorteio[];
  // eslint-disable-next-line no-unused-vars
  onRemove: (index: number) => void;
}

const SorteioTable: React.FC<Props> = ({ sorteios, onRemove }) => {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Sorteio;
    direction: 'asc' | 'desc';
  } | null>(null);

  const compararValores = (a: string, b: string, direction: 'asc' | 'desc') => {
    const numA = parseInt(a.replace(/\D/g, ''), 10);
    const numB = parseInt(b.replace(/\D/g, ''), 10);

    if (!isNaN(numA) && !isNaN(numB)) {
      return direction === 'asc' ? numA - numB : numB - numA;
    }

    // fallback para ordenação alfabética
    const valA = a.toLowerCase();
    const valB = b.toLowerCase();
    if (valA < valB) return direction === 'asc' ? -1 : 1;
    if (valA > valB) return direction === 'asc' ? 1 : -1;
    return 0;
  };

  const sortedSorteios = React.useMemo(() => {
    const sortableItems = [...sorteios];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        return compararValores(a[sortConfig.key], b[sortConfig.key], sortConfig.direction);
      });
    }
    return sortableItems;
  }, [sorteios, sortConfig]);

  const requestSort = (key: keyof Sorteio) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key: keyof Sorteio) => {
    if (!sortConfig || sortConfig.key !== key) return '';
    return sortConfig.direction === 'asc' ? ' ▲' : ' ▼';
  };

  return (
    <table>
      <thead>
        <tr>
          <th onClick={() => requestSort('unidade')} style={{ cursor: 'pointer' }}>
            Unidade{getSortIndicator('unidade')}
          </th>
          <th onClick={() => requestSort('vaga')} style={{ cursor: 'pointer' }}>
            Vaga{getSortIndicator('vaga')}
          </th>
          <th onClick={() => requestSort('sorteio')} style={{ cursor: 'pointer' }}>
            Sorteio{getSortIndicator('sorteio')}
          </th>
          <th onClick={() => requestSort('timestamp')} style={{ cursor: 'pointer' }}>
            Horário{getSortIndicator('timestamp')}
          </th>
          <th>Ação</th>
        </tr>
      </thead>
      <tbody>
        {sortedSorteios.map((item, index) => (
          <tr key={index}>
            <td>{item.unidade}</td>
            <td>{item.vaga}</td>
            <td>{item.sorteio}</td>
            <td>{item.timestamp}</td>
            <td>
              <button
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: 'red',
                  fontSize: '18px',
                  cursor: 'pointer',
                }}
                onClick={() => onRemove(index)}
              >
                ✖
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SorteioTable;
