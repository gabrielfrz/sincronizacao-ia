"use strict";

const dataset = window.PROJECT_DATA.scenarios;
const ai = window.SynchronizationAI;
const names = {
  monitor: "Monitor",
  rw_lock: "ReadWriteLock",
  stamped_lock: "StampedLock",
};
const labels = Object.keys(names);

const element = (selector) => document.querySelector(selector);
const fmt = (value) =>
  `${(value / 1e6).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} M ops/s`;
const fmtLatency = (value) =>
  `${Number(value).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} µs`;
const fmtPercent = (value, digits = 1) =>
  `${(value * 100).toLocaleString("pt-BR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`;

function currentInput() {
  return {
    threads: Number(element("#threads").value),
    readRatio: Number(element("#read-ratio").value) / 100,
    distribution: element("#distribution").value,
    operationSpan: Number(element("#operation-span").value),
    duration: Number(element("#duration").value),
  };
}

function renderRangeValues() {
  element("#threads-value").textContent = element("#threads").value;
  element("#read-ratio-value").textContent = `${element("#read-ratio").value}%`;
}

function probabilityBars(probabilities) {
  return labels
    .map(
      (className) => `
        <div class="probability-row">
          <span>${names[className]}</span>
          <div class="probability-track">
            <div class="probability-fill probability-${className}" style="width:${probabilities[className] * 100}%"></div>
          </div>
          <strong>${fmtPercent(probabilities[className])}</strong>
        </div>`
    )
    .join("");
}

function scenarioDistance(scenario, input) {
  const threadDistance = Math.abs(scenario.threads - input.threads) / 15;
  const readDistance = Math.abs(scenario.readRatio - input.readRatio) / 0.75;
  const distributionDistance = scenario.distribution === input.distribution ? 0 : 1;
  const spanDistance =
    Math.abs(Math.log2(scenario.operationSpan) - Math.log2(input.operationSpan)) / 9;
  return threadDistance + readDistance + distributionDistance + spanDistance;
}

function nearestHistoricalScenario(input) {
  return dataset.reduce((nearest, scenario) =>
    scenarioDistance(scenario, input) < scenarioDistance(nearest, input)
      ? scenario
      : nearest
  );
}

function renderAIPreview() {
  renderRangeValues();
  const input = currentInput();
  const prediction = ai.predict(input);
  const historical = nearestHistoricalScenario(input);
  element("#preview-choice").textContent = names[prediction.predictedClass];
  element("#preview-confidence").textContent = fmtPercent(prediction.confidence);
  element("#preview-explanation").textContent = prediction.explanation;
  element("#probability-bars").innerHTML = probabilityBars(prediction.probabilities);
  element("#historical-reference").innerHTML = `
    Cenário histórico mais próximo: <strong>${historical.threads} threads ·
    ${Math.round(historical.readRatio * 100)}% leitura ·
    ${historical.distribution} · span ${historical.operationSpan}</strong>.
    Vencedor observado: <strong>${names[historical.winner]}</strong>.
  `;
  return prediction;
}

function renderData() {
  const distribution = element("#data-distribution").value;
  const winner = element("#data-winner").value;
  const operationSpan = element("#data-span").value;
  const rows = dataset.filter(
    (scenario) =>
      (distribution === "all" || scenario.distribution === distribution) &&
      (winner === "all" || scenario.winner === winner) &&
      (operationSpan === "all" || scenario.operationSpan === Number(operationSpan))
  );
  element("#data-count").textContent = `${rows.length} cenários`;
  element("#data-body").innerHTML = rows
    .map(
      (scenario) => `
        <tr>
          <td>${scenario.threads}</td>
          <td>${Math.round(scenario.readRatio * 100)}%</td>
          <td>${scenario.distribution}</td>
          <td>${scenario.operationSpan}</td>
          <td>${fmt(scenario.throughput.monitor)}</td>
          <td>${fmt(scenario.throughput.rw_lock)}</td>
          <td>${fmt(scenario.throughput.stamped_lock)}</td>
          <td><strong>${names[scenario.winner]}</strong></td>
        </tr>`
    )
    .join("");
}

function liveResultBars(result, measuredWinner) {
  const maximum = Math.max(...labels.map((name) => result.results[name].throughput));
  return labels
    .map(
      (name) => `
        <div class="bar-row">
          <span class="bar-name">${names[name]}</span>
          <div class="bar-track">
            <div class="bar-fill ${name === measuredWinner ? "winner" : ""}" style="width:${(result.results[name].throughput / maximum) * 100}%"></div>
          </div>
          <span class="bar-value">
            ${fmt(result.results[name].throughput)}
            <small>P95 ${fmtLatency(result.results[name].p95LatencyUs)}</small>
          </span>
        </div>`
    )
    .join("");
}

async function runBenchmark(event) {
  event.preventDefault();
  const button = element("#run-button");
  const dot = element("#status-dot");
  const title = element("#status-title");
  const elapsed = element("#elapsed");
  const log = element("#run-log");
  const input = currentInput();
  const prediction = renderAIPreview();

  button.disabled = true;
  dot.className = "running";
  title.textContent = "Benchmark em execução…";
  elapsed.textContent = "Aguarde";
  log.hidden = true;
  element("#empty-state").hidden = true;
  element("#run-results").hidden = true;
  const started = performance.now();

  try {
    const response = await fetch("/api/benchmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        threads: input.threads,
        readRatio: Math.round(input.readRatio * 100),
        distribution: input.distribution,
        operationSpan: input.operationSpan,
        duration: input.duration,
      }),
    });
    const raw = await response.text();
    let result;
    try {
      result = JSON.parse(raw);
    } catch {
      throw new Error(
        "A aplicação foi aberta pelo servidor errado. Feche esta aba e inicie novamente pelo start.bat."
      );
    }
    if (!response.ok) {
      throw new Error(result.error || "Falha na execução");
    }

    const measured = labels.reduce((best, candidate) =>
      result.results[candidate].throughput > result.results[best].throughput
        ? candidate
        : best
    );
    const agreed = prediction.predictedClass === measured;
    element("#model-choice").textContent = names[prediction.predictedClass];
    element("#measured-choice").textContent = names[measured];
    element("#agreement").textContent = agreed ? "Coincidiram" : "Divergiram";
    element("#agreement").style.color = agreed ? "#5bd39a" : "#ff8872";
    element("#live-bars").innerHTML = liveResultBars(result, measured);
    element("#machine-info").textContent = result.machine;
    element("#scenario-info").textContent =
      `${input.threads} threads · ${Math.round(input.readRatio * 100)}% leitura · ${input.distribution} · span ${input.operationSpan}`;
    element("#run-results").hidden = false;
    dot.className = "done";
    title.textContent = "Ensaio concluído";
    elapsed.textContent = `${((performance.now() - started) / 1000)
      .toFixed(1)
      .replace(".", ",")} s`;
  } catch (error) {
    dot.className = "error";
    title.textContent = "Não foi possível executar";
    elapsed.textContent = "";
    log.hidden = false;
    log.textContent = `${error.message}\n\nUse o start.bat para abrir a aplicação completa com o servidor do benchmark.`;
  } finally {
    button.disabled = false;
  }
}

element("#benchmark-form").addEventListener("submit", runBenchmark);
["#threads", "#read-ratio"].forEach((selector) =>
  element(selector).addEventListener("input", renderAIPreview)
);
["#distribution", "#operation-span"].forEach((selector) =>
  element(selector).addEventListener("change", renderAIPreview)
);
["#data-distribution", "#data-winner", "#data-span"].forEach((selector) =>
  element(selector).addEventListener("change", renderData)
);

renderAIPreview();
renderData();
