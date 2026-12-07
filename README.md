# Sincronização IA

Aplicação acadêmica que usa uma **rede neural MLP treinada com medições reais** para recomendar a estratégia de sincronização mais adequada entre `Monitor`, `ReadWriteLock` e `StampedLock`.

A recomendação muda dinamicamente conforme o cenário. Depois, um benchmark Java executa as três estratégias na máquina atual e compara o vencedor medido com a previsão da IA.

## Onde a IA é aplicada

1. O benchmark histórico gerou 1.080 medições em 120 cenários.
2. O vencedor por throughput virou o rótulo de cada cenário.
3. Cinco entradas numéricas são normalizadas com `StandardScaler` e a distribuição é codificada com `OneHotEncoder`.
4. Uma `MLPClassifier` com arquitetura **7 → 16 → 8 → 3**, ativações ReLU e saída Softmax aprende relações não lineares.
5. A aplicação web executa a mesma rede com os pesos, biases, scaler e categorias exportados do pipeline treinado.

Não é uma regra fixa disfarçada de IA: a inferência é calculada pela rede neural real em `ml-inference.js`, usando os parâmetros de `ml-model.js`.

## Entradas dinâmicas

- Número de threads: 1 a 16.
- Proporção de leituras: 20% a 95%.
- Distribuição: uniforme ou hotspot.
- Tamanho da operação: 1, 64 ou 512 posições.

A interface mostra a recomendação, a confiança Softmax e as probabilidades das três classes antes de executar o benchmark.

## Executar

Requisitos: Python 3 e JDK 21.

No Windows, dê dois cliques em `start.bat`. A aplicação será aberta em `http://localhost:8765`.

Também é possível executar pelo terminal:

```powershell
javac LiveBenchmark.java
python server.py 8765
```

## Resultados do modelo

A validação foi feita com Leave-One-Out nos 120 cenários:

| Métrica | MLP |
|---|---:|
| Acurácia | 68,33% |
| Macro F1 | 52,89% |
| Regret médio | 2,70% |
| Regret máximo | 38,84% |

O regret mede quanto throughput seria perdido ao seguir a recomendação em vez da melhor estratégia daquele cenário. Mesmo quando a classe não coincide, uma perda pequena pode indicar uma recomendação operacionalmente próxima da melhor.

## Arquivos principais

- `notebook/entregavel_3_final_ia.ipynb`: análise, treinamento e avaliação.
- `benchmark_concorrencia_real.csv`: 1.080 medições usadas no trabalho.
- `modelo_sincronizacao_ia.joblib`: pipeline treinado no scikit-learn.
- `ml-model.js`: parâmetros do modelo exportados para o navegador.
- `ml-inference.js`: pré-processamento e forward pass da MLP em JavaScript.
- `LiveBenchmark.java`: ensaio real das três estratégias.
- `server.py`: servidor local e API do benchmark.
- `tools/export_web_assets.py`: regenera os dados e o modelo usados pela interface.

## Reproduzir os artefatos web

```powershell
python -m pip install -r requirements-training.txt
python tools/export_web_assets.py
```

O script consolida o CSV e exporta exatamente o pipeline salvo no arquivo `.joblib`. Os artefatos já estão versionados; essa etapa só é necessária após um novo treinamento.

## Limitações

A prova de conceito foi coletada em um hardware, usa uma `StripedIntArray`, três repetições por combinação e um conjunto delimitado de cargas. O ensaio ao vivo também varia com aquecimento da JVM, sistema operacional e carga da máquina. Portanto, a aplicação demonstra o processo de IA e não substitui benchmarking no ambiente de produção.

Autores: Gabriel Aragão e Breno Moura.
