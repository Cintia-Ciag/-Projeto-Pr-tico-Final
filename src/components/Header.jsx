import { HeaderContainer, ThemeButton } from '../styles/components/Header.styles';

export default function Header({ tema, alternarTema }) {
    return (
        <HeaderContainer>
        <h1>Minhas Tarefas</h1>
        <ThemeButton onClick={alternarTema}>
            {tema === 'claro' ? '🌙 Modo Escuro' : '☀️ Modo Claro'}
        </ThemeButton>
        </HeaderContainer>
);
}