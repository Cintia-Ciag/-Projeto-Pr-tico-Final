import { useState } from 'react';
import styled from 'styled-components';

const FormContainer = styled.form`
display: flex;
gap: 10px;
margin-bottom: 20px;

input {
    flex: 1;
    padding: 10px;
    border-radius: 4px;
    border: 1px solid ${(props) => props.theme.border};
    background-color: ${(props) => props.theme.surface};
    color: ${(props) => props.theme.text};
}

button {
    background-color: ${(props) => props.theme.primary};
    color: white;
}
`;

export default function FormularioTarefa({ adicionarTarefa }) {
const [texto, setTexto] = useState('');

const handleSubmit = (e) => {
    e.preventDefault(); // Evita recarregar a página
    if (!texto.trim()) return; // Não adiciona tarefas vazias
    adicionarTarefa(texto);
    setTexto(''); // Limpa o input
};

return (
    <FormContainer onSubmit={handleSubmit}>
    <input 
        type="text" 
        placeholder="O que precisa ser feito?" 
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
    />
    <button type="submit">Adicionar</button>
    </FormContainer>
);
}