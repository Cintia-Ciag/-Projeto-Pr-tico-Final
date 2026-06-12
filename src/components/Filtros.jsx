import styled from 'styled-components';

const FiltrosContainer = styled.div`
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    justify-content: center;

button {
    background-color: transparent;
    border: 1px solid ${(props) => props.theme.border};
    color: ${(props) => props.theme.text};
    
    &.ativo {
        background-color: ${(props) => props.theme.primary};
        color: white;
        border-color: ${(props) => props.theme.primary};
    }
}
`;

export default function Filtros({ filtroAtual, setFiltroAtual }) {
const filtros = ['todas', 'ativas', 'concluidas'];

    return (
    <FiltrosContainer>
        {filtros.map((f) => (
        <button
            key={f}
            className={filtroAtual === f ? 'ativo' : ''}
            onClick={() => setFiltroAtual(f)}
        >
            {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
    ))}
    </FiltrosContainer>
);
}