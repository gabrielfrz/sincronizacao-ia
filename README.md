# Bancada local de concorrência

Ferramenta de apoio à apresentação de Gabriel Aragão e Breno Moura. Os slides apresentam o projeto; esta aplicação serve apenas para explicar o fluxo, executar um ensaio real e consultar a base histórica.

## Executar

1. Instale Python 3 e JDK 21.
2. Dê dois cliques em `start.bat`.
3. O navegador abrirá automaticamente em `http://localhost:8765`.
4. Escolha o cenário e clique em **Executar as três estratégias**.

O ensaio cria três `TreeMap` independentes, aplica a mesma carga a Monitor, `ReadWriteLock` e `StampedLock`, mede operações por segundo e compara o vencedor com a recomendação do k-NN treinado nos 30 cenários históricos.

## Observação metodológica

O ensaio ao vivo é curto e pode variar entre execuções por causa do sistema operacional, aquecimento da JVM e carga da máquina. Ele demonstra o funcionamento; os resultados acadêmicos apresentados nos slides continuam sendo os do CSV coletado com 180 medições.
