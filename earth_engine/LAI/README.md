# LAI: woody and herbaceous leaf area index

These scripts split total leaf area index (LAI) into woody and herbaceous parts. Herbaceous LAI is a proxy for grazing forage, the main input to index-based livestock insurance. Woody LAI can be at most canopy LAI times the annual woody cover fraction from `../EPOCHAL_WC`. Any LAI above that is assigned to the herbaceous layer.

LAI sources: the harmonized MODIS/VIIRS LAI record (Pu et al. 2024, `projects/sat-io/open-datasets/BU_LAI_FPAR`) up to 2022, and VIIRS VNP15A2H after that.

| Script | What it does |
| --- | --- |
| `partition_lai` | Core algorithm: smooths the LAI time series, partitions it into `LAI_woody` and `LAI_herbaceous` using annual woody cover, and exports the results |
| `longterm` | Builds quarterly woody and herbaceous LAI over East Africa for a span of years (default 2015–2024) and exports them to Drive or an asset |
| `demo` | Dashboard for Kenyan wards: quarterly woody and herbaceous LAI, with each quarter ranked as a percentile against a 10-year distribution (2016–2025) |
| `newLAI` | Compares the original MODIS MCD15A3H LAI with the harmonized product at a Marsabit forest site and a Turkana rangeland site |

Reference: Pu, J. et al. (2024). Sensor-independent LAI/FPAR CDR. *Earth System Science Data*, 16, 15–34. https://doi.org/10.5194/essd-16-15-2024
