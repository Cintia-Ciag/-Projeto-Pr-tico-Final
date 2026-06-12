// src/styles/components/Tarefa.styles.js
import styled from 'styled-components';

export const TarefaContainer = styled.li`
display: flex;
justify-content: space-between;
align-items: center;
background-color: ${(props) => props.theme.surface};
padding: 15px;
margin-bottom: 10px;
border-radius: 8px;
border: 1px solid ${(props) => props.theme.border};
`;

export const TextoTarefa = styled.span`
text-decoration: ${(props) => (props.concluida ? 'line-through' : 'none')};
color: ${(props) => (props.concluida ? '#888' : props.theme.text)};
cursor: pointer;
flex: 1;
`;

export const BotaoRemover = styled.button`
background-color: ${(props) => props.theme.danger};
color: white;
margin-left: 10px;
`;