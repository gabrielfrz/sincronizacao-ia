window.PROJECT_DATA = {
  "metadata": {
    "rawMeasurements": 1080,
    "scenarios": 120,
    "hardware": "Windows 11_amd64_12cpu",
    "logicalCpus": 12,
    "jvm": "21.0.9_OpenJDK 64-Bit Server VM",
    "structure": "StripedIntArray",
    "keySpace": 16384,
    "repeats": 3,
    "features": [
      "threads",
      "read_ratio",
      "hot_access_ratio",
      "hot_key_ratio",
      "operation_span",
      "access_distribution"
    ],
    "modelChampion": "IA: Rede Neural MLP (16, 8)"
  },
  "evaluation": [
    {
      "method": "IA: Rede Neural MLP (16, 8)",
      "type": "ml",
      "accuracy": 0.6833,
      "macroF1": 0.5289,
      "meanRegret": 0.027000000000000003,
      "maxRegret": 0.3884
    },
    {
      "method": "IA: Árvore de Decisão (max_depth=3)",
      "type": "ml",
      "accuracy": 0.6333,
      "macroF1": 0.3763,
      "meanRegret": 0.0286,
      "maxRegret": 0.3884
    },
    {
      "method": "IA: k-NN Estendido (k=3)",
      "type": "ml",
      "accuracy": 0.6167,
      "macroF1": 0.479,
      "meanRegret": 0.0304,
      "maxRegret": 0.2933
    },
    {
      "method": "Baseline Estático (monitor)",
      "type": "estático",
      "accuracy": 0.6417,
      "macroF1": 0.2606,
      "meanRegret": 0.0355,
      "maxRegret": 0.3884
    },
    {
      "method": "Baseline Estático (stamped_lock)",
      "type": "estático",
      "accuracy": 0.275,
      "macroF1": 0.1438,
      "meanRegret": 0.0732,
      "maxRegret": 0.3757
    },
    {
      "method": "Heurística: Limiar de Threads (<=2 monitor)",
      "type": "heurística",
      "accuracy": 0.2667,
      "macroF1": 0.1819,
      "meanRegret": 0.2305,
      "maxRegret": 0.7796
    },
    {
      "method": "Baseline Estático (rw_lock)",
      "type": "estático",
      "accuracy": 0.0833,
      "macroF1": 0.0513,
      "meanRegret": 0.2651,
      "maxRegret": 0.7796
    }
  ],
  "scenarios": [
    {
      "threads": 1,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 24900258.144,
        "rw_lock": 24123305.021,
        "stamped_lock": 24234492.609
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.026737294495094377
    },
    {
      "threads": 1,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 7917200.673,
        "rw_lock": 7808117.201,
        "stamped_lock": 7671899.146
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.013778035508435073
    },
    {
      "threads": 1,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1296122.1,
        "rw_lock": 1293381.923,
        "stamped_lock": 1255690.082
      },
      "p95LatencyUs": {
        "monitor": 0.8,
        "rw_lock": 0.8,
        "stamped_lock": 0.9
      },
      "winner": "monitor",
      "winnerMargin": 0.0021141349260228965
    },
    {
      "threads": 1,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 25537281.291,
        "rw_lock": 25783614.779,
        "stamped_lock": 24539466.169
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "rw_lock",
      "winnerMargin": 0.009553877146839375
    },
    {
      "threads": 1,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 7808422.905,
        "rw_lock": 7756368.663,
        "stamped_lock": 7554617.583
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.006666421969367007
    },
    {
      "threads": 1,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1286866.079,
        "rw_lock": 1291017.583,
        "stamped_lock": 1255876.117
      },
      "p95LatencyUs": {
        "monitor": 0.9,
        "rw_lock": 0.8,
        "stamped_lock": 0.9
      },
      "winner": "rw_lock",
      "winnerMargin": 0.0032156835465812473
    },
    {
      "threads": 1,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 23172131.4,
        "rw_lock": 23872857.614,
        "stamped_lock": 24610254.866
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.02996300753547833
    },
    {
      "threads": 1,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 7711148.286,
        "rw_lock": 7664717.884,
        "stamped_lock": 7379677.607
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.006021204660828215
    },
    {
      "threads": 1,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1295465.079,
        "rw_lock": 1279495.839,
        "stamped_lock": 1201351.189
      },
      "p95LatencyUs": {
        "monitor": 0.8,
        "rw_lock": 0.8,
        "stamped_lock": 0.9
      },
      "winner": "monitor",
      "winnerMargin": 0.012327032398532134
    },
    {
      "threads": 1,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 23616881.981,
        "rw_lock": 23391827.322,
        "stamped_lock": 24493918.058
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.03580627953940384
    },
    {
      "threads": 1,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 7690200.375,
        "rw_lock": 7636448.357,
        "stamped_lock": 7301265.767
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.006989677170798057
    },
    {
      "threads": 1,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1293560.978,
        "rw_lock": 1291498.534,
        "stamped_lock": 1195601.363
      },
      "p95LatencyUs": {
        "monitor": 0.8,
        "rw_lock": 0.8,
        "stamped_lock": 0.9
      },
      "winner": "monitor",
      "winnerMargin": 0.001594392560595548
    },
    {
      "threads": 1,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 24543680.583,
        "rw_lock": 24437198.56,
        "stamped_lock": 27183371.351
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.09710682070724434
    },
    {
      "threads": 1,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 7886978.759,
        "rw_lock": 7850042.134,
        "stamped_lock": 7409348.586
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.004683241343569086
    },
    {
      "threads": 1,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1299810.994,
        "rw_lock": 1301537.265,
        "stamped_lock": 1157678.858
      },
      "p95LatencyUs": {
        "monitor": 0.8,
        "rw_lock": 0.8,
        "stamped_lock": 0.9
      },
      "winner": "rw_lock",
      "winnerMargin": 0.001326332365904214
    },
    {
      "threads": 1,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 24564497.461,
        "rw_lock": 24153294.327,
        "stamped_lock": 26813881.506
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.083888788890809
    },
    {
      "threads": 1,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 7783703.195,
        "rw_lock": 7765806.146,
        "stamped_lock": 7283127.03
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.0022992974618427212
    },
    {
      "threads": 1,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1295432.337,
        "rw_lock": 1300141.739,
        "stamped_lock": 1151024.032
      },
      "p95LatencyUs": {
        "monitor": 0.8,
        "rw_lock": 0.8,
        "stamped_lock": 0.9
      },
      "winner": "rw_lock",
      "winnerMargin": 0.0036222219922131134
    },
    {
      "threads": 1,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 25112211.921,
        "rw_lock": 24290989.295,
        "stamped_lock": 27563345.717
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.08892729573421256
    },
    {
      "threads": 1,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 7854390.882,
        "rw_lock": 7669783.065,
        "stamped_lock": 7273136.339
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.0235037725742766
    },
    {
      "threads": 1,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1287307.118,
        "rw_lock": 1290905.759,
        "stamped_lock": 1116282.186
      },
      "p95LatencyUs": {
        "monitor": 0.9,
        "rw_lock": 0.9,
        "stamped_lock": 1.0
      },
      "winner": "rw_lock",
      "winnerMargin": 0.002787686843064166
    },
    {
      "threads": 1,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 25487616.846,
        "rw_lock": 24400305.164,
        "stamped_lock": 27675049.896
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.07903989543723136
    },
    {
      "threads": 1,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 7872496.425,
        "rw_lock": 7669007.849,
        "stamped_lock": 6937751.187
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.02584803663470694
    },
    {
      "threads": 1,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1278623.521,
        "rw_lock": 1289440.864,
        "stamped_lock": 1118523.561
      },
      "p95LatencyUs": {
        "monitor": 0.9,
        "rw_lock": 0.9,
        "stamped_lock": 1.0
      },
      "winner": "rw_lock",
      "winnerMargin": 0.00838917340221669
    },
    {
      "threads": 2,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 34028641.124,
        "rw_lock": 29293262.157,
        "stamped_lock": 28309783.454
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.13915862669168383
    },
    {
      "threads": 2,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 5276293.837,
        "rw_lock": 3374459.024,
        "stamped_lock": 3842642.486
      },
      "p95LatencyUs": {
        "monitor": 0.5,
        "rw_lock": 3.4,
        "stamped_lock": 3.1
      },
      "winner": "monitor",
      "winnerMargin": 0.2717156010051076
    },
    {
      "threads": 2,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1090003.367,
        "rw_lock": 751460.26,
        "stamped_lock": 680532.727
      },
      "p95LatencyUs": {
        "monitor": 2.3,
        "rw_lock": 15.0,
        "stamped_lock": 16.0
      },
      "winner": "monitor",
      "winnerMargin": 0.3105890470153016
    },
    {
      "threads": 2,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 38207148.05,
        "rw_lock": 32245250.13,
        "stamped_lock": 36198008.407
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.05258543873441502
    },
    {
      "threads": 2,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 9067677.766,
        "rw_lock": 8702755.376,
        "stamped_lock": 8701091.44
      },
      "p95LatencyUs": {
        "monitor": 0.3,
        "rw_lock": 0.3,
        "stamped_lock": 0.3
      },
      "winner": "monitor",
      "winnerMargin": 0.04024430503786834
    },
    {
      "threads": 2,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1316292.727,
        "rw_lock": 1269340.945,
        "stamped_lock": 1246985.127
      },
      "p95LatencyUs": {
        "monitor": 2.0,
        "rw_lock": 2.5,
        "stamped_lock": 2.4
      },
      "winner": "monitor",
      "winnerMargin": 0.03566971163550301
    },
    {
      "threads": 2,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 32870921.487,
        "rw_lock": 27220793.811,
        "stamped_lock": 31630209.275
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.03774497811053718
    },
    {
      "threads": 2,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 4665258.562,
        "rw_lock": 3202514.498,
        "stamped_lock": 4097187.432
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 2.8,
        "stamped_lock": 2.3
      },
      "winner": "monitor",
      "winnerMargin": 0.12176626921112543
    },
    {
      "threads": 2,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1030198.295,
        "rw_lock": 772489.69,
        "stamped_lock": 721195.022
      },
      "p95LatencyUs": {
        "monitor": 2.6,
        "rw_lock": 15.6,
        "stamped_lock": 12.5
      },
      "winner": "monitor",
      "winnerMargin": 0.25015436955270837
    },
    {
      "threads": 2,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 37115265.103,
        "rw_lock": 28516418.245,
        "stamped_lock": 35946667.667
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.031485628157497385
    },
    {
      "threads": 2,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 9136709.423,
        "rw_lock": 8386814.367,
        "stamped_lock": 8631226.623
      },
      "p95LatencyUs": {
        "monitor": 0.3,
        "rw_lock": 0.4,
        "stamped_lock": 0.3
      },
      "winner": "monitor",
      "winnerMargin": 0.055324381743775276
    },
    {
      "threads": 2,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1358368.592,
        "rw_lock": 1261820.308,
        "stamped_lock": 1245981.431
      },
      "p95LatencyUs": {
        "monitor": 3.1,
        "rw_lock": 2.1,
        "stamped_lock": 2.1
      },
      "winner": "monitor",
      "winnerMargin": 0.07107664633046815
    },
    {
      "threads": 2,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 35955905.091,
        "rw_lock": 22852994.461,
        "stamped_lock": 32658688.94
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.2,
        "stamped_lock": 0.2
      },
      "winner": "monitor",
      "winnerMargin": 0.09170165909202246
    },
    {
      "threads": 2,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 5087136.21,
        "rw_lock": 4382284.569,
        "stamped_lock": 5402413.214
      },
      "p95LatencyUs": {
        "monitor": 0.7,
        "rw_lock": 1.9,
        "stamped_lock": 1.8
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.05835855043131096
    },
    {
      "threads": 2,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1065547.747,
        "rw_lock": 834166.224,
        "stamped_lock": 993689.803
      },
      "p95LatencyUs": {
        "monitor": 2.5,
        "rw_lock": 11.7,
        "stamped_lock": 10.8
      },
      "winner": "monitor",
      "winnerMargin": 0.06743756364021482
    },
    {
      "threads": 2,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 39612226.965,
        "rw_lock": 33826703.656,
        "stamped_lock": 40226447.706
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.015269077336609621
    },
    {
      "threads": 2,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 10061812.265,
        "rw_lock": 9007849.001,
        "stamped_lock": 9268110.924
      },
      "p95LatencyUs": {
        "monitor": 0.3,
        "rw_lock": 0.3,
        "stamped_lock": 0.3
      },
      "winner": "monitor",
      "winnerMargin": 0.07888254323337844
    },
    {
      "threads": 2,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1529824.6,
        "rw_lock": 1323135.605,
        "stamped_lock": 1342828.151
      },
      "p95LatencyUs": {
        "monitor": 2.4,
        "rw_lock": 1.9,
        "stamped_lock": 1.9
      },
      "winner": "monitor",
      "winnerMargin": 0.12223391426703428
    },
    {
      "threads": 2,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 33696076.721,
        "rw_lock": 11064934.591,
        "stamped_lock": 50034888.517
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.3,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.3265483801457592
    },
    {
      "threads": 2,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 5903695.93,
        "rw_lock": 5171050.079,
        "stamped_lock": 9652895.516
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 0.9,
        "stamped_lock": 0.7
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.3884015505798831
    },
    {
      "threads": 2,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1193829.634,
        "rw_lock": 1298974.046,
        "stamped_lock": 1535484.003
      },
      "p95LatencyUs": {
        "monitor": 2.4,
        "rw_lock": 6.2,
        "stamped_lock": 5.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.15402958059993538
    },
    {
      "threads": 2,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 42567360.483,
        "rw_lock": 34700896.707,
        "stamped_lock": 50441351.243
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.15610189984933664
    },
    {
      "threads": 2,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 13178186.865,
        "rw_lock": 12057383.733,
        "stamped_lock": 14195233.497
      },
      "p95LatencyUs": {
        "monitor": 0.2,
        "rw_lock": 0.3,
        "stamped_lock": 0.3
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.07164705196395259
    },
    {
      "threads": 2,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 2183356.978,
        "rw_lock": 2115469.036,
        "stamped_lock": 2202477.66
      },
      "p95LatencyUs": {
        "monitor": 1.6,
        "rw_lock": 1.6,
        "stamped_lock": 1.6
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.008681441972037995
    },
    {
      "threads": 4,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 15174745.493,
        "rw_lock": 8805861.126,
        "stamped_lock": 18393504.896
      },
      "p95LatencyUs": {
        "monitor": 0.5,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.17499434834195074
    },
    {
      "threads": 4,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 3887696.214,
        "rw_lock": 2884895.8,
        "stamped_lock": 5080474.608
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 18.2,
        "stamped_lock": 0.7
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.23477696200307432
    },
    {
      "threads": 4,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 972845.43,
        "rw_lock": 733827.761,
        "stamped_lock": 816229.906
      },
      "p95LatencyUs": {
        "monitor": 2.6,
        "rw_lock": 37.6,
        "stamped_lock": 45.0
      },
      "winner": "monitor",
      "winnerMargin": 0.16098705834492133
    },
    {
      "threads": 4,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 68135546.655,
        "rw_lock": 51723518.299,
        "stamped_lock": 59688868.934
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.12396873784207259
    },
    {
      "threads": 4,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 11723724.074,
        "rw_lock": 10173446.906,
        "stamped_lock": 10522971.173
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 0.8,
        "stamped_lock": 0.8
      },
      "winner": "monitor",
      "winnerMargin": 0.1024207746123042
    },
    {
      "threads": 4,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1361855.351,
        "rw_lock": 1306046.023,
        "stamped_lock": 1236391.89
      },
      "p95LatencyUs": {
        "monitor": 7.3,
        "rw_lock": 9.3,
        "stamped_lock": 9.8
      },
      "winner": "monitor",
      "winnerMargin": 0.0409803640004936
    },
    {
      "threads": 4,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 16432829.351,
        "rw_lock": 5625074.213,
        "stamped_lock": 16092534.532
      },
      "p95LatencyUs": {
        "monitor": 0.4,
        "rw_lock": 0.3,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.020708230562821
    },
    {
      "threads": 4,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 3941479.462,
        "rw_lock": 2032658.563,
        "stamped_lock": 3882618.33
      },
      "p95LatencyUs": {
        "monitor": 0.7,
        "rw_lock": 21.2,
        "stamped_lock": 1.0
      },
      "winner": "monitor",
      "winnerMargin": 0.014933766005248247
    },
    {
      "threads": 4,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 908170.775,
        "rw_lock": 600872.134,
        "stamped_lock": 671008.603
      },
      "p95LatencyUs": {
        "monitor": 2.9,
        "rw_lock": 37.3,
        "stamped_lock": 34.8
      },
      "winner": "monitor",
      "winnerMargin": 0.26114270413513363
    },
    {
      "threads": 4,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 62526597.513,
        "rw_lock": 44521563.228,
        "stamped_lock": 56249395.65
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.10039250675194497
    },
    {
      "threads": 4,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 11371084.348,
        "rw_lock": 9203524.669,
        "stamped_lock": 9452488.845
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 0.7,
        "stamped_lock": 0.8
      },
      "winner": "monitor",
      "winnerMargin": 0.1687258175459274
    },
    {
      "threads": 4,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1521966.021,
        "rw_lock": 1427764.674,
        "stamped_lock": 1382761.102
      },
      "p95LatencyUs": {
        "monitor": 5.6,
        "rw_lock": 6.0,
        "stamped_lock": 6.3
      },
      "winner": "monitor",
      "winnerMargin": 0.06189451387233029
    },
    {
      "threads": 4,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 18552025.193,
        "rw_lock": 6478562.274,
        "stamped_lock": 16702398.888
      },
      "p95LatencyUs": {
        "monitor": 0.4,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.09969942827039151
    },
    {
      "threads": 4,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 4551415.279,
        "rw_lock": 2417700.571,
        "stamped_lock": 4041371.78
      },
      "p95LatencyUs": {
        "monitor": 0.7,
        "rw_lock": 19.5,
        "stamped_lock": 0.8
      },
      "winner": "monitor",
      "winnerMargin": 0.11206261519429246
    },
    {
      "threads": 4,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1032343.669,
        "rw_lock": 683540.614,
        "stamped_lock": 757193.68
      },
      "p95LatencyUs": {
        "monitor": 2.7,
        "rw_lock": 35.6,
        "stamped_lock": 29.6
      },
      "winner": "monitor",
      "winnerMargin": 0.2665294487314766
    },
    {
      "threads": 4,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 63710573.182,
        "rw_lock": 47881818.311,
        "stamped_lock": 67274379.711
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.05297420123841414
    },
    {
      "threads": 4,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 14189395.767,
        "rw_lock": 11433229.845,
        "stamped_lock": 12685133.127
      },
      "p95LatencyUs": {
        "monitor": 0.5,
        "rw_lock": 0.6,
        "stamped_lock": 0.6
      },
      "winner": "monitor",
      "winnerMargin": 0.10601315691669089
    },
    {
      "threads": 4,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1948593.545,
        "rw_lock": 1764680.442,
        "stamped_lock": 1774598.572
      },
      "p95LatencyUs": {
        "monitor": 4.7,
        "rw_lock": 5.0,
        "stamped_lock": 5.2
      },
      "winner": "monitor",
      "winnerMargin": 0.08929259436708234
    },
    {
      "threads": 4,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 22688635.286,
        "rw_lock": 9038350.73,
        "stamped_lock": 21806617.703
      },
      "p95LatencyUs": {
        "monitor": 0.3,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.038874862761985735
    },
    {
      "threads": 4,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 5284665.785,
        "rw_lock": 3254916.215,
        "stamped_lock": 5216185.934
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 1.1,
        "stamped_lock": 0.8
      },
      "winner": "monitor",
      "winnerMargin": 0.012958217943388787
    },
    {
      "threads": 4,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1158819.505,
        "rw_lock": 1010482.96,
        "stamped_lock": 1181860.565
      },
      "p95LatencyUs": {
        "monitor": 2.4,
        "rw_lock": 29.3,
        "stamped_lock": 21.7
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.019495582374389534
    },
    {
      "threads": 4,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 67590677.124,
        "rw_lock": 50747950.712,
        "stamped_lock": 82111466.487
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.17684240684337255
    },
    {
      "threads": 4,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 18389255.302,
        "rw_lock": 15010329.675,
        "stamped_lock": 17045612.323
      },
      "p95LatencyUs": {
        "monitor": 0.4,
        "rw_lock": 0.4,
        "stamped_lock": 0.4
      },
      "winner": "monitor",
      "winnerMargin": 0.07306674234132084
    },
    {
      "threads": 4,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 2621794.154,
        "rw_lock": 2331502.596,
        "stamped_lock": 2374953.002
      },
      "p95LatencyUs": {
        "monitor": 3.1,
        "rw_lock": 3.2,
        "stamped_lock": 3.2
      },
      "winner": "monitor",
      "winnerMargin": 0.09414970722373509
    },
    {
      "threads": 8,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 16555853.274,
        "rw_lock": 4753742.592,
        "stamped_lock": 17812219.651
      },
      "p95LatencyUs": {
        "monitor": 0.4,
        "rw_lock": 0.3,
        "stamped_lock": 0.2
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.07053395936140201
    },
    {
      "threads": 8,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 3750929.827,
        "rw_lock": 1975167.768,
        "stamped_lock": 3823259.007
      },
      "p95LatencyUs": {
        "monitor": 0.7,
        "rw_lock": 47.3,
        "stamped_lock": 34.8
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.018918200380244384
    },
    {
      "threads": 8,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 935529.459,
        "rw_lock": 644232.882,
        "stamped_lock": 698758.156
      },
      "p95LatencyUs": {
        "monitor": 3.0,
        "rw_lock": 87.3,
        "stamped_lock": 91.6
      },
      "winner": "monitor",
      "winnerMargin": 0.2530880248849545
    },
    {
      "threads": 8,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 108490460.619,
        "rw_lock": 55440157.834,
        "stamped_lock": 93436175.758
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.13876136920340013
    },
    {
      "threads": 8,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 13850678.242,
        "rw_lock": 11313698.678,
        "stamped_lock": 11695104.653
      },
      "p95LatencyUs": {
        "monitor": 1.0,
        "rw_lock": 1.5,
        "stamped_lock": 1.5
      },
      "winner": "monitor",
      "winnerMargin": 0.1556294609792871
    },
    {
      "threads": 8,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1555411.952,
        "rw_lock": 1557961.685,
        "stamped_lock": 1443533.007
      },
      "p95LatencyUs": {
        "monitor": 10.3,
        "rw_lock": 16.6,
        "stamped_lock": 17.0
      },
      "winner": "rw_lock",
      "winnerMargin": 0.0016365826095395969
    },
    {
      "threads": 8,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 16699507.081,
        "rw_lock": 4542533.383,
        "stamped_lock": 16060146.655
      },
      "p95LatencyUs": {
        "monitor": 0.4,
        "rw_lock": 0.4,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.03828618550827997
    },
    {
      "threads": 8,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 3983504.281,
        "rw_lock": 1777888.037,
        "stamped_lock": 3923857.651
      },
      "p95LatencyUs": {
        "monitor": 0.7,
        "rw_lock": 48.3,
        "stamped_lock": 0.9
      },
      "winner": "monitor",
      "winnerMargin": 0.014973406777669254
    },
    {
      "threads": 8,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 931778.166,
        "rw_lock": 549732.337,
        "stamped_lock": 674474.056
      },
      "p95LatencyUs": {
        "monitor": 2.8,
        "rw_lock": 78.1,
        "stamped_lock": 71.6
      },
      "winner": "monitor",
      "winnerMargin": 0.2761430986353462
    },
    {
      "threads": 8,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 107636838.569,
        "rw_lock": 37090634.887,
        "stamped_lock": 99894764.236
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.07192773808603632
    },
    {
      "threads": 8,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 14981167.196,
        "rw_lock": 11787645.702,
        "stamped_lock": 13125007.031
      },
      "p95LatencyUs": {
        "monitor": 1.0,
        "rw_lock": 1.3,
        "stamped_lock": 1.3
      },
      "winner": "monitor",
      "winnerMargin": 0.1238995694204387
    },
    {
      "threads": 8,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1773466.204,
        "rw_lock": 1651619.754,
        "stamped_lock": 1647462.618
      },
      "p95LatencyUs": {
        "monitor": 10.1,
        "rw_lock": 14.4,
        "stamped_lock": 13.3
      },
      "winner": "monitor",
      "winnerMargin": 0.06870525625195391
    },
    {
      "threads": 8,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 19423390.495,
        "rw_lock": 5195661.292,
        "stamped_lock": 16960006.799
      },
      "p95LatencyUs": {
        "monitor": 0.3,
        "rw_lock": 0.3,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.12682562792701566
    },
    {
      "threads": 8,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 4554272.528,
        "rw_lock": 2109258.183,
        "stamped_lock": 4079335.728
      },
      "p95LatencyUs": {
        "monitor": 0.7,
        "rw_lock": 45.8,
        "stamped_lock": 3.3
      },
      "winner": "monitor",
      "winnerMargin": 0.10428379001916413
    },
    {
      "threads": 8,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1036671.234,
        "rw_lock": 650776.32,
        "stamped_lock": 776868.524
      },
      "p95LatencyUs": {
        "monitor": 2.7,
        "rw_lock": 71.4,
        "stamped_lock": 57.1
      },
      "winner": "monitor",
      "winnerMargin": 0.25061244247855735
    },
    {
      "threads": 8,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 112421224.992,
        "rw_lock": 53135416.589,
        "stamped_lock": 121533700.769
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.07497900351376731
    },
    {
      "threads": 8,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 20614581.617,
        "rw_lock": 15713117.184,
        "stamped_lock": 18271297.945
      },
      "p95LatencyUs": {
        "monitor": 0.8,
        "rw_lock": 0.9,
        "stamped_lock": 0.9
      },
      "winner": "monitor",
      "winnerMargin": 0.1136711729365193
    },
    {
      "threads": 8,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 2371245.923,
        "rw_lock": 2249627.95,
        "stamped_lock": 2196771.637
      },
      "p95LatencyUs": {
        "monitor": 8.4,
        "rw_lock": 10.6,
        "stamped_lock": 10.1
      },
      "winner": "monitor",
      "winnerMargin": 0.051288637682140474
    },
    {
      "threads": 8,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 20272314.531,
        "rw_lock": 8821709.755,
        "stamped_lock": 22707436.833
      },
      "p95LatencyUs": {
        "monitor": 0.3,
        "rw_lock": 0.3,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.10723897725264679
    },
    {
      "threads": 8,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 5909792.201,
        "rw_lock": 3562553.134,
        "stamped_lock": 6150925.521
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 1.6,
        "stamped_lock": 0.6
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.03920277024599651
    },
    {
      "threads": 8,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1165237.869,
        "rw_lock": 1347464.671,
        "stamped_lock": 1446961.245
      },
      "p95LatencyUs": {
        "monitor": 2.5,
        "rw_lock": 48.8,
        "stamped_lock": 33.7
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.0687624318507577
    },
    {
      "threads": 8,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 116193112.93,
        "rw_lock": 81799941.053,
        "stamped_lock": 164409857.815
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.2932716171998351
    },
    {
      "threads": 8,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 32558011.982,
        "rw_lock": 25877403.242,
        "stamped_lock": 32017942.22
      },
      "p95LatencyUs": {
        "monitor": 0.5,
        "rw_lock": 0.5,
        "stamped_lock": 0.5
      },
      "winner": "monitor",
      "winnerMargin": 0.016587921962145126
    },
    {
      "threads": 8,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 3641721.585,
        "rw_lock": 3510737.787,
        "stamped_lock": 3497804.348
      },
      "p95LatencyUs": {
        "monitor": 6.4,
        "rw_lock": 7.1,
        "stamped_lock": 7.8
      },
      "winner": "monitor",
      "winnerMargin": 0.035967548573595846
    },
    {
      "threads": 16,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 14116493.779,
        "rw_lock": 6753203.197,
        "stamped_lock": 18003909.673
      },
      "p95LatencyUs": {
        "monitor": 0.5,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.2159206508256292
    },
    {
      "threads": 16,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 3798976.734,
        "rw_lock": 2536565.383,
        "stamped_lock": 4251025.177
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 87.1,
        "stamped_lock": 0.7
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.10633868871108781
    },
    {
      "threads": 16,
      "readRatio": 0.2,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 971647.04,
        "rw_lock": 654651.858,
        "stamped_lock": 729246.664
      },
      "p95LatencyUs": {
        "monitor": 2.9,
        "rw_lock": 188.8,
        "stamped_lock": 197.3
      },
      "winner": "monitor",
      "winnerMargin": 0.24947369365731822
    },
    {
      "threads": 16,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 147016342.491,
        "rw_lock": 44224952.212,
        "stamped_lock": 127631936.864
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.1318520465041951
    },
    {
      "threads": 16,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 14352660.153,
        "rw_lock": 13636106.614,
        "stamped_lock": 14207053.744
      },
      "p95LatencyUs": {
        "monitor": 1.4,
        "rw_lock": 2.5,
        "stamped_lock": 2.4
      },
      "winner": "monitor",
      "winnerMargin": 0.010144907456027603
    },
    {
      "threads": 16,
      "readRatio": 0.2,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1715956.186,
        "rw_lock": 1680615.971,
        "stamped_lock": 1609471.041
      },
      "p95LatencyUs": {
        "monitor": 15.3,
        "rw_lock": 31.1,
        "stamped_lock": 35.8
      },
      "winner": "monitor",
      "winnerMargin": 0.02059505673182735
    },
    {
      "threads": 16,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 17299168.826,
        "rw_lock": 5108869.802,
        "stamped_lock": 16377019.335
      },
      "p95LatencyUs": {
        "monitor": 0.4,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.05330599985902469
    },
    {
      "threads": 16,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 3981238.567,
        "rw_lock": 1950316.731,
        "stamped_lock": 4204865.313
      },
      "p95LatencyUs": {
        "monitor": 0.7,
        "rw_lock": 115.1,
        "stamped_lock": 0.6
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.0531828558951991
    },
    {
      "threads": 16,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 938827.101,
        "rw_lock": 540198.038,
        "stamped_lock": 697516.779
      },
      "p95LatencyUs": {
        "monitor": 2.9,
        "rw_lock": 162.5,
        "stamped_lock": 156.6
      },
      "winner": "monitor",
      "winnerMargin": 0.257033826295562
    },
    {
      "threads": 16,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 138595464.486,
        "rw_lock": 30548704.02,
        "stamped_lock": 136351816.716
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.1,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.01618846459601605
    },
    {
      "threads": 16,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 15863611.274,
        "rw_lock": 13857591.252,
        "stamped_lock": 15355707.439
      },
      "p95LatencyUs": {
        "monitor": 1.2,
        "rw_lock": 2.2,
        "stamped_lock": 2.2
      },
      "winner": "monitor",
      "winnerMargin": 0.03201691129638562
    },
    {
      "threads": 16,
      "readRatio": 0.5,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 1867348.528,
        "rw_lock": 1886536.105,
        "stamped_lock": 1784357.521
      },
      "p95LatencyUs": {
        "monitor": 13.9,
        "rw_lock": 31.2,
        "stamped_lock": 29.4
      },
      "winner": "rw_lock",
      "winnerMargin": 0.010170797658812921
    },
    {
      "threads": 16,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 19650904.979,
        "rw_lock": 5537404.14,
        "stamped_lock": 16997113.566
      },
      "p95LatencyUs": {
        "monitor": 0.3,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.13504677854968924
    },
    {
      "threads": 16,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 4589577.249,
        "rw_lock": 2207309.088,
        "stamped_lock": 4263805.13
      },
      "p95LatencyUs": {
        "monitor": 0.7,
        "rw_lock": 105.4,
        "stamped_lock": 0.6
      },
      "winner": "monitor",
      "winnerMargin": 0.07098085538727578
    },
    {
      "threads": 16,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1036782.352,
        "rw_lock": 638976.654,
        "stamped_lock": 792607.367
      },
      "p95LatencyUs": {
        "monitor": 2.8,
        "rw_lock": 156.3,
        "stamped_lock": 114.4
      },
      "winner": "monitor",
      "winnerMargin": 0.2355122890826367
    },
    {
      "threads": 16,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 143077120.742,
        "rw_lock": 43448477.775,
        "stamped_lock": 165124380.485
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.13351910649562004
    },
    {
      "threads": 16,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 21912913.67,
        "rw_lock": 18365277.804,
        "stamped_lock": 20561721.917
      },
      "p95LatencyUs": {
        "monitor": 1.0,
        "rw_lock": 1.4,
        "stamped_lock": 1.3
      },
      "winner": "monitor",
      "winnerMargin": 0.06166189368280399
    },
    {
      "threads": 16,
      "readRatio": 0.8,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 2530767.648,
        "rw_lock": 2545630.118,
        "stamped_lock": 2426008.731
      },
      "p95LatencyUs": {
        "monitor": 12.3,
        "rw_lock": 20.8,
        "stamped_lock": 18.2
      },
      "winner": "rw_lock",
      "winnerMargin": 0.005838424795066689
    },
    {
      "threads": 16,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 1,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 24180724.903,
        "rw_lock": 7194329.668,
        "stamped_lock": 19913745.875
      },
      "p95LatencyUs": {
        "monitor": 0.3,
        "rw_lock": 0.3,
        "stamped_lock": 0.1
      },
      "winner": "monitor",
      "winnerMargin": 0.176461997939136
    },
    {
      "threads": 16,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 64,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 5257526.841,
        "rw_lock": 3077989.225,
        "stamped_lock": 5210176.117
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 0.6,
        "stamped_lock": 0.6
      },
      "winner": "monitor",
      "winnerMargin": 0.009006273373773993
    },
    {
      "threads": 16,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "operationSpan": 512,
      "hotAccessRatio": 0.99,
      "hotKeyRatio": 6.1e-05,
      "throughput": {
        "monitor": 1160208.126,
        "rw_lock": 1104231.679,
        "stamped_lock": 1350176.986
      },
      "p95LatencyUs": {
        "monitor": 2.5,
        "rw_lock": 141.9,
        "stamped_lock": 75.0
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.14069922830102224
    },
    {
      "threads": 16,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 1,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 152200942.718,
        "rw_lock": 86654554.58,
        "stamped_lock": 209115312.11
      },
      "p95LatencyUs": {
        "monitor": 0.1,
        "rw_lock": 0.2,
        "stamped_lock": 0.1
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.2721673932804194
    },
    {
      "threads": 16,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 64,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 32698722.873,
        "rw_lock": 29736350.696,
        "stamped_lock": 36905578.458
      },
      "p95LatencyUs": {
        "monitor": 0.6,
        "rw_lock": 0.7,
        "stamped_lock": 0.7
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.11398969372035625
    },
    {
      "threads": 16,
      "readRatio": 0.95,
      "distribution": "uniform",
      "operationSpan": 512,
      "hotAccessRatio": 0.0,
      "hotKeyRatio": 0.0,
      "throughput": {
        "monitor": 4049416.404,
        "rw_lock": 4159326.879,
        "stamped_lock": 4097726.563
      },
      "p95LatencyUs": {
        "monitor": 8.3,
        "rw_lock": 10.6,
        "stamped_lock": 9.5
      },
      "winner": "rw_lock",
      "winnerMargin": 0.0148101646713591
    }
  ]
};
