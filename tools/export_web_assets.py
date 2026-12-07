"""Exporta a base consolidada e a MLP treinada para uso no navegador."""

from __future__ import annotations

import json
import os
import shutil
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
EXTERNAL_SOURCE_ROOT = Path(os.environ.get("SINCRONIZACAO_SOURCE_DIR", ROOT.parent))
DEPENDENCY_ROOT = EXTERNAL_SOURCE_ROOT / ".python_deps"
if DEPENDENCY_ROOT.exists():
    sys.path.insert(0, str(DEPENDENCY_ROOT))

import joblib
import numpy as np
import pandas as pd


def source_path(local_name: str, external_name: str | None = None) -> Path:
    local = ROOT / local_name
    if local.exists():
        return local
    return EXTERNAL_SOURCE_ROOT / (external_name or local_name)


CSV_SOURCE = source_path("benchmark_concorrencia_real.csv")
MODEL_SOURCE = source_path("modelo_sincronizacao_ia.joblib")
METRICS_SOURCE = source_path("metricas_modelos_atualizadas.json")
NOTEBOOK_SOURCE = source_path(
    "notebook/entregavel_3_final_ia.ipynb",
    "entregavel_3_final_ia_atualizado.ipynb",
)


def json_ready(value):
    if isinstance(value, np.ndarray):
        return value.tolist()
    if isinstance(value, (np.integer, np.floating)):
        return value.item()
    raise TypeError(f"Tipo não serializável: {type(value)!r}")


def export_dataset() -> dict:
    frame = pd.read_csv(CSV_SOURCE)
    scenario_keys = [
        "index_structure",
        "threads",
        "read_ratio",
        "access_distribution",
        "operation_span",
    ]
    grouped = (
        frame.groupby(scenario_keys + ["strategy"], as_index=False)
        .agg(
            throughput=("throughput_ops_s", "median"),
            p95_latency_us=("p95_latency_us", "median"),
        )
    )
    throughput = grouped.pivot(
        index=scenario_keys,
        columns="strategy",
        values="throughput",
    ).reset_index()
    latency = grouped.pivot(
        index=scenario_keys,
        columns="strategy",
        values="p95_latency_us",
    ).reset_index()
    hot = (
        frame.groupby(scenario_keys, as_index=False)
        .agg(
            hot_access_ratio=("hot_access_ratio", "median"),
            hot_key_ratio=("hot_key_ratio", "median"),
        )
    )
    scenarios = throughput.merge(hot, on=scenario_keys)
    strategies = ["monitor", "rw_lock", "stamped_lock"]
    scenarios["winner"] = scenarios[strategies].idxmax(axis=1)
    ordered = np.sort(scenarios[strategies].to_numpy(), axis=1)
    scenarios["winner_margin"] = (ordered[:, -1] - ordered[:, -2]) / ordered[:, -1]

    latency_lookup = latency.set_index(scenario_keys)
    records = []
    for row in scenarios.to_dict(orient="records"):
        key = tuple(row[name] for name in scenario_keys)
        latency_row = latency_lookup.loc[key]
        records.append(
            {
                "threads": int(row["threads"]),
                "readRatio": float(row["read_ratio"]),
                "distribution": row["access_distribution"],
                "operationSpan": int(row["operation_span"]),
                "hotAccessRatio": float(row["hot_access_ratio"]),
                "hotKeyRatio": float(row["hot_key_ratio"]),
                "throughput": {name: float(row[name]) for name in strategies},
                "p95LatencyUs": {name: float(latency_row[name]) for name in strategies},
                "winner": row["winner"],
                "winnerMargin": float(row["winner_margin"]),
            }
        )

    metrics = json.loads(METRICS_SOURCE.read_text(encoding="utf-8"))
    evaluation = []
    for item in metrics["comparativo"]:
        evaluation.append(
            {
                "method": item["Abordagem"],
                "type": item["Tipo"].lower().replace("machine learning", "ml"),
                "accuracy": item["Acurácia (%)"] / 100,
                "macroF1": item["Macro F1 (%)"] / 100,
                "meanRegret": item["Regret Médio (%)"] / 100,
                "maxRegret": item["Regret Máximo (%)"] / 100,
            }
        )

    payload = {
        "metadata": {
            "rawMeasurements": len(frame),
            "scenarios": len(records),
            "hardware": str(frame["hardware_id"].iloc[0]),
            "logicalCpus": int(frame["logical_cpus"].iloc[0]),
            "jvm": str(frame["jvm_version"].iloc[0]),
            "structure": str(frame["index_structure"].iloc[0]),
            "keySpace": int(frame["key_space"].iloc[0]),
            "repeats": int(frame["repeat"].nunique()),
            "features": metrics["features"],
            "modelChampion": metrics["modelo_campeao"],
        },
        "evaluation": evaluation,
        "scenarios": records,
    }
    (ROOT / "data.js").write_text(
        "window.PROJECT_DATA = "
        + json.dumps(payload, ensure_ascii=False, indent=2, default=json_ready)
        + ";\n",
        encoding="utf-8",
    )
    return payload


def export_model() -> dict:
    artifact = joblib.load(MODEL_SOURCE)
    pipeline = artifact["pipeline"]
    preprocessor = pipeline.named_steps["preprocessamento"]
    scaler = preprocessor.named_transformers_["num"]
    encoder = preprocessor.named_transformers_["cat"]
    classifier = pipeline.named_steps["classificador"]

    metrics = json.loads(METRICS_SOURCE.read_text(encoding="utf-8"))
    champion_metrics = next(
        item
        for item in metrics["comparativo"]
        if item["Abordagem"] == metrics["modelo_campeao"]
    )
    payload = {
        "name": metrics["modelo_campeao"],
        "kind": "MLPClassifier",
        "architecture": [
            int(classifier.coefs_[0].shape[0]),
            *[int(size) for size in classifier.hidden_layer_sizes],
            int(classifier.coefs_[-1].shape[1]),
        ],
        "activation": classifier.activation,
        "outputActivation": classifier.out_activation_,
        "featuresNumeric": artifact["features"][:-1],
        "featureCategorical": artifact["features"][-1],
        "scaler": {
            "mean": scaler.mean_,
            "scale": scaler.scale_,
        },
        "categories": [str(value) for value in encoder.categories_[0]],
        "classes": [str(value) for value in classifier.classes_],
        "weights": classifier.coefs_,
        "biases": classifier.intercepts_,
        "metrics": {
            "accuracy": champion_metrics["Acurácia (%)"] / 100,
            "macroF1": champion_metrics["Macro F1 (%)"] / 100,
            "meanRegret": champion_metrics["Regret Médio (%)"] / 100,
            "validation": "Leave-One-Out (120 folds)",
        },
    }
    (ROOT / "ml-model.js").write_text(
        "window.ML_MODEL = "
        + json.dumps(payload, ensure_ascii=False, separators=(",", ":"), default=json_ready)
        + ";\n",
        encoding="utf-8",
    )
    return payload


def copy_academic_assets() -> None:
    copies = [
        (CSV_SOURCE, ROOT / "benchmark_concorrencia_real.csv"),
        (MODEL_SOURCE, ROOT / "modelo_sincronizacao_ia.joblib"),
        (METRICS_SOURCE, ROOT / "metricas_modelos_atualizadas.json"),
    ]
    for source, destination in copies:
        if source.resolve() != destination.resolve():
            shutil.copy2(source, destination)
    notebook_dir = ROOT / "notebook"
    notebook_dir.mkdir(exist_ok=True)
    notebook = json.loads(NOTEBOOK_SOURCE.read_text(encoding="utf-8"))
    source = "".join(notebook["cells"][0]["source"])
    source = source.replace(
        "modelagem com **5 features** (`threads`, `read_ratio`, `access_distribution`, `hot_access_ratio`, `hot_key_ratio`)",
        "modelagem com **6 features** (`threads`, `read_ratio`, `access_distribution`, `hot_access_ratio`, `hot_key_ratio`, `operation_span`)",
    ).replace(
        "comparando **Árvore de Decisão** e **k-NN** contra políticas estáticas",
        "comparando **Rede Neural MLP**, **Árvore de Decisão** e **k-NN** contra políticas estáticas",
    )
    notebook["cells"][0]["source"] = source.splitlines(keepends=True)
    notebook_dir.joinpath("entregavel_3_final_ia.ipynb").write_text(
        json.dumps(notebook, ensure_ascii=False, indent=1) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    dataset = export_dataset()
    model = export_model()
    copy_academic_assets()
    print(
        f"Exportados {len(dataset['scenarios'])} cenários e MLP "
        f"{'-'.join(map(str, model['architecture']))}."
    )
