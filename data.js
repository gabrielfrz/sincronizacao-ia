window.PROJECT_DATA = {
  "metadata": {
    "rawMeasurements": 180,
    "scenarios": 30,
    "hardware": "Windows_11_amd64_12cpu_java21.0.9",
    "logicalCpus": 12,
    "jvm": "21.0.9",
    "structure": "TreeMap_preliminary",
    "keySpace": 50000,
    "repeats": 2
  },
  "evaluation": [
    {
      "method": "Monitor estático",
      "type": "baseline",
      "accuracy": 0.8,
      "meanRegret": 0.0236,
      "maxRegret": 0.2005
    },
    {
      "method": "k-NN (k = 3)",
      "type": "ml",
      "accuracy": 0.7667,
      "meanRegret": 0.026,
      "maxRegret": 0.2005
    },
    {
      "method": "Árvore de decisão",
      "type": "ml",
      "accuracy": 0.7333,
      "meanRegret": 0.0319,
      "maxRegret": 0.3698
    },
    {
      "method": "StampedLock estático",
      "type": "baseline",
      "accuracy": 0.1667,
      "meanRegret": 0.2483,
      "maxRegret": 0.6247
    },
    {
      "method": "RW lock estático",
      "type": "baseline",
      "accuracy": 0.0333,
      "meanRegret": 0.4743,
      "maxRegret": 0.7628
    }
  ],
  "scenarios": [
    {
      "threads": 1,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 6103974.234,
        "rw_lock": 5909996.472,
        "stamped_lock": 6141312.793
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.00608
    },
    {
      "threads": 1,
      "readRatio": 0.5,
      "distribution": "uniform",
      "throughput": {
        "monitor": 3384248.606,
        "rw_lock": 2450714.511,
        "stamped_lock": 3888626.637
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.129706
    },
    {
      "threads": 1,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 7148664.959,
        "rw_lock": 6855496.626,
        "stamped_lock": 6158507.178
      },
      "winner": "monitor",
      "winnerMargin": 0.04101
    },
    {
      "threads": 1,
      "readRatio": 0.8,
      "distribution": "uniform",
      "throughput": {
        "monitor": 4028387.268,
        "rw_lock": 4270423.69,
        "stamped_lock": 3991436.589
      },
      "winner": "rw_lock",
      "winnerMargin": 0.056677
    },
    {
      "threads": 1,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 6476542.633,
        "rw_lock": 6361374.562,
        "stamped_lock": 7639464.496
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.152226
    },
    {
      "threads": 1,
      "readRatio": 0.95,
      "distribution": "uniform",
      "throughput": {
        "monitor": 3608265.283,
        "rw_lock": 4041159.768,
        "stamped_lock": 4513060.35
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.104563
    },
    {
      "threads": 2,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 4749190.308,
        "rw_lock": 1982835.821,
        "stamped_lock": 2240816.268
      },
      "winner": "monitor",
      "winnerMargin": 0.528169
    },
    {
      "threads": 2,
      "readRatio": 0.5,
      "distribution": "uniform",
      "throughput": {
        "monitor": 3652586.854,
        "rw_lock": 1372305.668,
        "stamped_lock": 1370754.865
      },
      "winner": "monitor",
      "winnerMargin": 0.624292
    },
    {
      "threads": 2,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 4499561.812,
        "rw_lock": 2141272.411,
        "stamped_lock": 3420144.497
      },
      "winner": "monitor",
      "winnerMargin": 0.239894
    },
    {
      "threads": 2,
      "readRatio": 0.8,
      "distribution": "uniform",
      "throughput": {
        "monitor": 3062464.996,
        "rw_lock": 1611094.107,
        "stamped_lock": 1727579.027
      },
      "winner": "monitor",
      "winnerMargin": 0.435886
    },
    {
      "threads": 2,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 5195699.136,
        "rw_lock": 4180150.359,
        "stamped_lock": 6214745.091
      },
      "winner": "stamped_lock",
      "winnerMargin": 0.163972
    },
    {
      "threads": 2,
      "readRatio": 0.95,
      "distribution": "uniform",
      "throughput": {
        "monitor": 3273393.492,
        "rw_lock": 2040065.147,
        "stamped_lock": 3068008.564
      },
      "winner": "monitor",
      "winnerMargin": 0.062744
    },
    {
      "threads": 4,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 3713692.568,
        "rw_lock": 1305488.527,
        "stamped_lock": 2340297.886
      },
      "winner": "monitor",
      "winnerMargin": 0.369819
    },
    {
      "threads": 4,
      "readRatio": 0.5,
      "distribution": "uniform",
      "throughput": {
        "monitor": 3320592.948,
        "rw_lock": 937092.814,
        "stamped_lock": 1872482.515
      },
      "winner": "monitor",
      "winnerMargin": 0.4361
    },
    {
      "threads": 4,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 3580458.904,
        "rw_lock": 1491512.727,
        "stamped_lock": 2799130.968
      },
      "winner": "monitor",
      "winnerMargin": 0.21822
    },
    {
      "threads": 4,
      "readRatio": 0.8,
      "distribution": "uniform",
      "throughput": {
        "monitor": 2965426.131,
        "rw_lock": 1044737.265,
        "stamped_lock": 1884337.534
      },
      "winner": "monitor",
      "winnerMargin": 0.364564
    },
    {
      "threads": 4,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 3719748.504,
        "rw_lock": 2164909.627,
        "stamped_lock": 3453143.711
      },
      "winner": "monitor",
      "winnerMargin": 0.071673
    },
    {
      "threads": 4,
      "readRatio": 0.95,
      "distribution": "uniform",
      "throughput": {
        "monitor": 2772586.704,
        "rw_lock": 1524243.334,
        "stamped_lock": 2087253.248
      },
      "winner": "monitor",
      "winnerMargin": 0.247182
    },
    {
      "threads": 8,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 3623873.05,
        "rw_lock": 1191454.265,
        "stamped_lock": 2368981.661
      },
      "winner": "monitor",
      "winnerMargin": 0.346285
    },
    {
      "threads": 8,
      "readRatio": 0.5,
      "distribution": "uniform",
      "throughput": {
        "monitor": 3347577.448,
        "rw_lock": 793923.739,
        "stamped_lock": 1680370.399
      },
      "winner": "monitor",
      "winnerMargin": 0.498034
    },
    {
      "threads": 8,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 3395968.354,
        "rw_lock": 1424044.214,
        "stamped_lock": 2645730.555
      },
      "winner": "monitor",
      "winnerMargin": 0.22092
    },
    {
      "threads": 8,
      "readRatio": 0.8,
      "distribution": "uniform",
      "throughput": {
        "monitor": 2918308.374,
        "rw_lock": 938030.223,
        "stamped_lock": 1663420.123
      },
      "winner": "monitor",
      "winnerMargin": 0.430005
    },
    {
      "threads": 8,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 3512809.206,
        "rw_lock": 2088139.57,
        "stamped_lock": 3422685.658
      },
      "winner": "monitor",
      "winnerMargin": 0.025656
    },
    {
      "threads": 8,
      "readRatio": 0.95,
      "distribution": "uniform",
      "throughput": {
        "monitor": 2744271.691,
        "rw_lock": 1577454.985,
        "stamped_lock": 2035571.056
      },
      "winner": "monitor",
      "winnerMargin": 0.258247
    },
    {
      "threads": 12,
      "readRatio": 0.5,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 3403660.97,
        "rw_lock": 1087655.906,
        "stamped_lock": 2235775.043
      },
      "winner": "monitor",
      "winnerMargin": 0.343126
    },
    {
      "threads": 12,
      "readRatio": 0.5,
      "distribution": "uniform",
      "throughput": {
        "monitor": 1948975.19,
        "rw_lock": 667201.053,
        "stamped_lock": 1188372.924
      },
      "winner": "monitor",
      "winnerMargin": 0.390258
    },
    {
      "threads": 12,
      "readRatio": 0.8,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 3303042.968,
        "rw_lock": 1307558.85,
        "stamped_lock": 2634737.992
      },
      "winner": "monitor",
      "winnerMargin": 0.20233
    },
    {
      "threads": 12,
      "readRatio": 0.8,
      "distribution": "uniform",
      "throughput": {
        "monitor": 3023441.339,
        "rw_lock": 764994.355,
        "stamped_lock": 1421961.617
      },
      "winner": "monitor",
      "winnerMargin": 0.529688
    },
    {
      "threads": 12,
      "readRatio": 0.95,
      "distribution": "hotspot",
      "throughput": {
        "monitor": 4000775.587,
        "rw_lock": 2178759.206,
        "stamped_lock": 3237886.877
      },
      "winner": "monitor",
      "winnerMargin": 0.190685
    },
    {
      "threads": 12,
      "readRatio": 0.95,
      "distribution": "uniform",
      "throughput": {
        "monitor": 2993878.407,
        "rw_lock": 1599414.34,
        "stamped_lock": 2366646.44
      },
      "winner": "monitor",
      "winnerMargin": 0.209505
    }
  ]
};
