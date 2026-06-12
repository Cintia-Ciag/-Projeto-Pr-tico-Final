import { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import styled from 'styled-components';
import { lightTheme, darkTheme } from './styles/themes';
import { GlobalStyle } from './styles/GlobalStyle';

import Header from './components/Header';
import FormularioTarefa from './components/FormularioTarefa';
import TarefaItem from './components/TarefaItem';
import Filtros from './components/Filtros';

const AppContainer = styled.main`
  width: 100%;
  max-width: 500px;
  padding: 20px;
`;

const ListaTarefas = styled.ul`
  list-style: none;
`;

export default function App() {
  // Estados da Aplicação
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState('todas');
  const [tema, setTema] = useState('claro');

  // Lógica de manipulação de tarefas
  const adicionarTarefa = (texto) => {
    const novaTarefa = {
      id: Date.now(),
      texto: texto,
      concluida: false,
    };
    setTarefas([...tarefas, novaTarefa]);
  };

  const toggleTarefa = (id) => {
    setTarefas(tarefas.map(tarefa => 
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ));
  };

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  };

  const alternarTema = () => {
    setTema(tema === 'claro' ? 'escuro' : 'claro');
  };

  // Lógica de filtragem
  const tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtro === 'ativas') return !tarefa.concluida;
    if (filtro === 'concluidas') return tarefa.concluida;
    return true; // para 'todas'
  });

  return (
    <ThemeProvider theme={tema === 'claro' ? lightTheme : darkTheme}>
      <GlobalStyle />
      <AppContainer>
        <Header tema={tema} alternarTema={alternarTema} />
        <FormularioTarefa adicionarTarefa={adicionarTarefa} />
        <Filtros filtroAtual={filtro} setFiltroAtual={setFiltro} />
        
        <ListaTarefas>
          {tarefasFiltradas.map(tarefa => (
            <TarefaItem 
              key={tarefa.id} 
              tarefa={tarefa} 
              toggleTarefa={toggleTarefa}
              removerTarefa={removerTarefa}
            />
          ))}
        </ListaTarefas>
      </AppContainer>
    </ThemeProvider>
  );
}