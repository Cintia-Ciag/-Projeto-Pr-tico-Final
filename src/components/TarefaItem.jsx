import { TarefaContainer, TextoTarefa, BotaoRemover } from '../styles/components/Tarefa.styles';

export default function TarefaItem({ tarefa, toggleTarefa, removerTarefa }) {
    return (
    <TarefaContainer>
        <TextoTarefa 
        concluida={tarefa.concluida} 
        onClick={() => toggleTarefa(tarefa.id)}
    >
        {tarefa.texto}
    </TextoTarefa>
    <BotaoRemover onClick={() => removerTarefa(tarefa.id)}>
        Remover
    </BotaoRemover>
    </TarefaContainer>
);
}