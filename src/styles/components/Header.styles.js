// src/styles/components/Header.styles.js
import styled from 'styled-components';

export const HeaderContainer = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
`;

export const ThemeButton = styled.button`
    background-color: ${(props) => props.theme.surface};
    color: ${(props) => props.theme.text};
    border: 1px solid ${(props) => props.theme.border};
`;