# DEGRAD: land degradation and vegetation trends

| Script | What it does |
| --- | --- |
| `compile_trends_maps` | Combines precomputed trend layers (Sen's slope of productivity, and linear, quadratic and log rainfall–productivity residual trends, RESTREND) into maps of significant greening and browning in global drylands (aridity index 0.03–0.65). It also groups pixels into categories by the direction of their woody and herbaceous trends |

The trend layers are read from `projects/nmsu-savannalab-main/assets/trends/`. This analysis supports Kahiu et al. (2026), *Humanities and Social Sciences Communications*, https://doi.org/10.1057/s41599-026-09322-1.
