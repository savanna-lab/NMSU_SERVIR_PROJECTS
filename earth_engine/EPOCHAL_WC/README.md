# EPOCHAL_WC: annual woody canopy cover for Africa

These scripts build an annual time series of percent woody canopy cover for sub-Saharan Africa at about 500 m. A gradient-boosted tree model is trained on high-resolution reference cover maps and then applied to MODIS NBAR indices for each year. The result (`projects/nmsu-savannalab-main/assets/epochal_woodycover/modiscover_pt2`) is the woody cover input used to partition LAI in `../LAI`.

| Script | What it does |
| --- | --- |
| `collect_sample_data_highres` | Code Editor app for reviewing very-high-resolution imagery with its object- and pixel-classified woody cover in East Africa, used to collect and check reference plots |
| `dataprep` | Builds training samples by combining reference woody cover maps: Planet 2019 (humid areas), Horn of Africa 2020 (Kahiu et al. 2024) and sub-Saharan 2022 at 40 m (arid areas), split by an aridity threshold, and exports them as an asset |
| `getModisIndices.js` | Module. `derive_modis_indices(dateFilter, aoi, window)` builds quality-masked MODIS MCD43A4 NBAR composites (blue, green, NDVI, NDWI, SWIR ratio) every `window` days through the year |
| `model` | Cross-validates (k = 5) gradient tree boosting and random forest regressors for woody cover on the arid training samples, then exports the trained model as an asset |
| `getWoodyCover.js` | Module. `getCover(calendarYear, region)` trains the chosen gradient tree boosting model and predicts woody cover for one year |
| `applyModel` | Trains the gradient tree boosting model on the arid and humid samples, predicts woody cover from one year's MODIS predictors and aridity, and exports the map |
| `visualize` | Code Editor app for browsing the annual woody cover maps, with a time-series chart at any clicked point |
| `visualize_smooth` | Same viewer, but also shows a Savitzky–Golay smoothed series (window 7) next to the raw annual values |

**Dependencies:** `users/savannalabnmsu/misc` (`SG_filter`, `makeGrid.js`, `classAreaLegend.js`) and `users/savannalabnmsu/collectPlotData_woodyCC` (`stretch_img_function.js`). These aren't included in this repository.
