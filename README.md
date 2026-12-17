# NMSU_SERVIR_PROJECTS

Code for the Rangeland Mapping and Monitoring applications developed by the SERVIR Applied Sciences Team (AST) at New Mexico State University (Savanna Lab).

**Project:** Supporting Index-Based Livestock Insurance Initiatives (IBLI) in East and Southern Africa through Earth Observation for Forage Biomass and Associated Risk Factors
**Award:** NASA SERVIR Applied Sciences Team, 80NSSC23K0179 (2023–2026)
**PI:** Julius Y. Anchang. **Co-Is:** M. Njoki Kahiu, Niall P. Hanan. **Graduate student:** Simon Maina.

## What is here

| Folder | Contents |
| --- | --- |
| [`earth_engine/EPOCHAL_WC`](earth_engine/EPOCHAL_WC) | Annual (epochal) woody canopy cover for Africa at 500 m from MODIS NBAR, trained on high-resolution reference cover maps |
| [`earth_engine/LAI`](earth_engine/LAI) | Partitioning of satellite leaf area index (LAI) into woody and herbaceous (forage) LAI, plus a ward-level IBLI dashboard for Kenya |
| [`earth_engine/DEGRAD`](earth_engine/DEGRAD) | Maps of long-term vegetation trends and RESTREND land degradation analysis |
| [`train_epochal_model.ipynb`](train_epochal_model.ipynb) | Colab notebook setup for training the epochal woody cover model outside Earth Engine |

The `earth_engine` scripts are a copy of the Google Earth Engine repository `users/savannalabnmsu/ANCHANG_SERVIR_AST4` (snapshot of September 2025). File names match the Earth Engine repository, so the `require()` paths inside the scripts still work when run in the Earth Engine Code Editor.

## Running the Earth Engine scripts

1. Open the [Earth Engine Code Editor](https://code.earthengine.google.com/) and paste in a script, or open it from the shared repository `users/savannalabnmsu/ANCHANG_SERVIR_AST4`.
2. Many scripts read assets under `projects/nmsu-savannalab-main/assets/...`. Make sure you have read access to them, or swap in your own assets with the same band names.
3. Some scripts load helper modules from other Savanna Lab repositories (`users/savannalabnmsu/misc` and `users/savannalabnmsu/collectPlotData_woodyCC`). These helpers aren't included here.

See the README in each folder for what each script does.

## Related publications

- Kahiu, N., Anchang, J., Maina, S. and Hanan, N. (2026). Land degradation compromise drought risk financing across Africa, impacting pastoralist welfare. *Humanities and Social Sciences Communications*. https://doi.org/10.1057/s41599-026-09322-1
- Maina, S., Miller, M., Torell, G.L., Hanan, N.P., Anchang, J. and Kahiu, N. (2026). Welfare effects of behavioral responses to basis risk in remote-sensing livestock insurance in northern Kenya. *Frontiers in Environmental Economics*, 5, 1750935.
- Kahiu, N., Anchang, J., Alulu, V., Fava, F.P., Jensen, N. and Hanan, N.P. (2024). Leveraging browse and grazing forage estimates to optimize index-based livestock insurance. *Scientific Reports*, 14, 14834.
- Kahiu, N., Anchang, J., Prihodko, L., Yu, Q. and Hanan, N. (2024). Satellite-based woody canopy cover for Africa: Uncovering bias and recovering best estimates across years. *Science of Remote Sensing*, 9, 100124.
- Maina, S., Miller, M., Torell, G.L., Hanan, N., Anchang, J. and Kahiu, N. (2024). Index Insurance for Forage, Pasture, and Rangeland: A Review of Developed (USA and Canada) and Developing (Kenya and Ethiopia) Countries. *Sustainability*, 16(9), 3571.
- Dataset: MODIS-derived Aggregate, Woody and Herbaceous Leaf Area Index for Africa, 2002–2022. ORNL DAAC. https://doi.org/10.3334/ORNLDAAC/2325

## License

MIT. See [LICENSE](LICENSE).
