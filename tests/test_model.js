"use strict";

const assert = require("node:assert/strict");

global.window = global;
require("../data.js");
require("../ml-model.js");
require("../ml-inference.js");

assert.equal(PROJECT_DATA.metadata.rawMeasurements, 1080);
assert.equal(PROJECT_DATA.scenarios.length, 120);
assert.deepEqual(ML_MODEL.architecture, [7, 16, 8, 3]);

const referenceCases = [
  {
    input: { threads: 1, readRatio: 0.2, distribution: "uniform", operationSpan: 1 },
    expected: { monitor: 0.21873605527759632, rw_lock: 0.7751570897559095, stamped_lock: 0.006106854966494208 },
  },
  {
    input: { threads: 8, readRatio: 0.8, distribution: "hotspot", operationSpan: 64 },
    expected: { monitor: 0.9977245078509345, rw_lock: 2.5498718274880226e-10, stamped_lock: 0.0022754918940785032 },
  },
  {
    input: { threads: 16, readRatio: 0.95, distribution: "uniform", operationSpan: 512 },
    expected: { monitor: 0.007711335815049903, rw_lock: 0.9909860175683726, stamped_lock: 0.001302646616577373 },
  },
];

for (const testCase of referenceCases) {
  const result = SynchronizationAI.predict(testCase.input);
  const total = Object.values(result.probabilities).reduce((sum, value) => sum + value, 0);
  assert.ok(Math.abs(total - 1) < 1e-12, "As probabilidades devem somar 1");
  for (const [className, expected] of Object.entries(testCase.expected)) {
    assert.ok(
      Math.abs(result.probabilities[className] - expected) < 1e-12,
      `A inferência JavaScript divergiu do scikit-learn para ${className}`
    );
  }
}

const predictions = new Set();
for (const threads of [1, 2, 4, 8, 16]) {
  for (const readRatio of [0.2, 0.5, 0.8, 0.95]) {
    for (const distribution of ["uniform", "hotspot"]) {
      for (const operationSpan of [1, 64, 512]) {
        predictions.add(
          SynchronizationAI.predict({ threads, readRatio, distribution, operationSpan })
            .predictedClass
        );
      }
    }
  }
}

assert.deepEqual(
  [...predictions].sort(),
  ["monitor", "rw_lock", "stamped_lock"],
  "A grade de cenários deve produzir as três recomendações"
);

console.log("Modelo validado: paridade com scikit-learn e três classes dinâmicas.");
