(function attachSynchronizationAI(global) {
  "use strict";

  const model = global.ML_MODEL;
  if (!model) {
    throw new Error("ML_MODEL não foi carregado antes do motor de inferência.");
  }

  const inputNames = {
    threads: "threads",
    read_ratio: "readRatio",
    hot_access_ratio: "hotAccessRatio",
    hot_key_ratio: "hotKeyRatio",
    operation_span: "operationSpan",
  };

  function defaultsForDistribution(distribution) {
    return distribution === "hotspot"
      ? { hotAccessRatio: 0.99, hotKeyRatio: 1 / 16_384 }
      : { hotAccessRatio: 0, hotKeyRatio: 0 };
  }

  function normalizeInput(rawInput) {
    const distribution = String(rawInput.distribution || "uniform").toLowerCase();
    if (!model.categories.includes(distribution)) {
      throw new Error(`Distribuição desconhecida: ${distribution}`);
    }
    const defaults = defaultsForDistribution(distribution);
    const input = {
      threads: Number(rawInput.threads),
      readRatio: Number(rawInput.readRatio),
      distribution,
      operationSpan: Number(rawInput.operationSpan),
      hotAccessRatio: Number(rawInput.hotAccessRatio ?? defaults.hotAccessRatio),
      hotKeyRatio: Number(rawInput.hotKeyRatio ?? defaults.hotKeyRatio),
    };
    if (!Number.isFinite(input.threads) || input.threads < 1 || input.threads > 64) {
      throw new Error("Threads deve estar entre 1 e 64.");
    }
    if (!Number.isFinite(input.readRatio) || input.readRatio < 0 || input.readRatio > 1) {
      throw new Error("readRatio deve estar entre 0 e 1.");
    }
    if (!Number.isFinite(input.operationSpan) || input.operationSpan < 1 || input.operationSpan > 512) {
      throw new Error("operationSpan deve estar entre 1 e 512.");
    }
    return input;
  }

  function preprocess(input) {
    const numeric = model.featuresNumeric.map((feature, index) => {
      const value = input[inputNames[feature]];
      return (value - model.scaler.mean[index]) / model.scaler.scale[index];
    });
    const categorical = model.categories.map((category) =>
      input.distribution === category ? 1 : 0
    );
    return numeric.concat(categorical);
  }

  function dense(vector, weights, biases) {
    return biases.map((bias, outputIndex) =>
      vector.reduce(
        (sum, value, inputIndex) => sum + value * weights[inputIndex][outputIndex],
        bias
      )
    );
  }

  function relu(vector) {
    return vector.map((value) => Math.max(0, value));
  }

  function softmax(vector) {
    const maximum = Math.max(...vector);
    const exponentials = vector.map((value) => Math.exp(value - maximum));
    const total = exponentials.reduce((sum, value) => sum + value, 0);
    return exponentials.map((value) => value / total);
  }

  function explanation(input, predictedClass) {
    const workload = input.readRatio >= 0.9
      ? "predominância forte de leituras"
      : input.readRatio <= 0.4
        ? "escritas frequentes"
        : "carga mista";
    const contention = input.threads >= 9
      ? "alta concorrência"
      : input.threads <= 2
        ? "baixa concorrência"
        : "concorrência moderada";
    const span = input.operationSpan >= 512
      ? "operação extensa"
      : input.operationSpan <= 1
        ? "operação curta"
        : "operação intermediária";
    return `A MLP relacionou ${contention}, ${workload}, ${span} e distribuição ${input.distribution} à classe ${predictedClass}.`;
  }

  function predict(rawInput) {
    const input = normalizeInput(rawInput);
    const encoded = preprocess(input);
    let activation = encoded;
    for (let layer = 0; layer < model.weights.length - 1; layer += 1) {
      activation = relu(dense(activation, model.weights[layer], model.biases[layer]));
    }
    const logits = dense(
      activation,
      model.weights[model.weights.length - 1],
      model.biases[model.biases.length - 1]
    );
    const probabilities = softmax(logits);
    const winnerIndex = probabilities.indexOf(Math.max(...probabilities));
    const predictedClass = model.classes[winnerIndex];
    return {
      input,
      encoded,
      predictedClass,
      confidence: probabilities[winnerIndex],
      probabilities: Object.fromEntries(
        model.classes.map((className, index) => [className, probabilities[index]])
      ),
      explanation: explanation(input, predictedClass),
      model: {
        name: model.name,
        architecture: model.architecture,
        validation: model.metrics.validation,
      },
    };
  }

  global.SynchronizationAI = Object.freeze({
    predict,
    preprocess,
    defaultsForDistribution,
    model,
  });
})(window);
