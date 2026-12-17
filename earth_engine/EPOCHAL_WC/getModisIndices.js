// Import MODIS MCD43A4 NBAR collection
var nbar = ee.ImageCollection("MODIS/061/MCD43A4");

// Function to derive MODIS indices with quality filtering
exports.derive_modis_indices = function(year,aoi, window) {
  
  
  
  // Define band name mapping for MODIS bands of interest
  var oldBands = [
    'Nadir_Reflectance_Band1',  // red
    'Nadir_Reflectance_Band2',  // nir
    'Nadir_Reflectance_Band3',  // blue
    'Nadir_Reflectance_Band4',  // green
    'Nadir_Reflectance_Band6',  // swir2
    'Nadir_Reflectance_Band7'   // swir3
  ];
  var newBands = ['red', 'nir', 'blue', 'green', 'swir2', 'swir3'];

  // Helper: mask out pixels that are not good quality in all needed bands
  function applyQualityMask(img) {
    // Select the mandatory QA bit for each relevant band (0 = good quality)
    var qa1 = img.select('BRDF_Albedo_Band_Mandatory_Quality_Band1').bitwiseAnd(1).not();
    var qa2 = img.select('BRDF_Albedo_Band_Mandatory_Quality_Band2').bitwiseAnd(1).not();
    var qa3 = img.select('BRDF_Albedo_Band_Mandatory_Quality_Band3').bitwiseAnd(1).not();
    var qa4 = img.select('BRDF_Albedo_Band_Mandatory_Quality_Band4').bitwiseAnd(1).not();
    var qa6 = img.select('BRDF_Albedo_Band_Mandatory_Quality_Band6').bitwiseAnd(1).not();
    var qa7 = img.select('BRDF_Albedo_Band_Mandatory_Quality_Band7').bitwiseAnd(1).not();
    // Combine all QA masks: pixel is kept only if all bands are good quality (bit0 = 0)
    var allGood = qa1.and(qa2).and(qa3).and(qa4).and(qa6).and(qa7);
    return img.updateMask(allGood);
  }

  // Helper: add vegetation indices to a reflectance image
  function addVegIndices(img) {
    var image = ee.Image(img).divide(10000);  // scale reflectance by 10000 (MODIS scale factor)
    // Compute indices:
    var ndvi = image.normalizedDifference(['nir', 'red']).rename('ndvi');
    var ndwi = image.normalizedDifference(['nir', 'swir2']).rename('ndwi');
    var swir32 = image.select('swir3').divide(image.select('swir2')).rename('swir32');
    // (Optional) other indices like MSAVI, EVI2, NDRE could be added here if needed
    return image.select(['blue', 'green'])  // keep selected bands
                .addBands(ndvi)
                .addBands(ndwi)
                .addBands(swir32)
                .copyProperties(img, ['system:time_start']);
  }
      //doylist
   var w = ee.Number(window)
   var doylist = ee.List.sequence(4,ee.Number(360),w) 
  //iterate through 15 day periods and create semi monthly indices for all data for selected years
   var masterColl = ee.ImageCollection.fromImages(doylist.map(function(d){
     var zone = aoi
     d = ee.Number(d)
     //general filter criteria
     var criteria = ee.Filter.and(
        year,
        ee.Filter.dayOfYear(d.subtract(3), d.add(4)))
  
  
  

    // Apply filters and map the processing
    var collection = nbar.filter(criteria)               // filter by date/AOI as provided
                       .map(applyQualityMask)          // mask out low-quality pixels
                       .select(oldBands, newBands)     // select and rename reflectance bands
                       .map(addVegIndices);            // compute indices
  

    
    // create modis indices using imported script module
    ///create maximum greeness composite for all indices 
    //function(filter_criteria,cloudProbabilityThreshold)
    var optical = collection.qualityMosaic('ndvi')
            
 
   // return data clipped to aoi
    return optical.clip(zone)
    .toFloat()
   }))
   
   //create statistical composite for certain monthly composites. these will be used as predictors 
   var coll = masterColl  
   var bandNames = coll.first().bandNames()

 
  var array = coll.toArray();

  // Label of the axes.
  var imageAxis = 0;
  var bandAxis = 1;

  // Get the ndvi slice and the bands of interest.
  var index = ee.Number(bandNames.indexOf('ndvi'))
  var bands = array.arraySlice(bandAxis, 0, bandNames.length());
  var ndvi = array.arraySlice(bandAxis, index,index.add(1));

  // Sort by ascending order of  ndvi
  var sorted = bands.arraySort(ndvi);

  // Get the lowest 50% ndvi observations per pixel.This will correspoding to the dry period for most drylands
  var numImages = sorted.arrayLength(imageAxis).multiply(0.5).int();
  var lowestNDVI = sorted.arraySlice(imageAxis, 0, numImages);

  // Get the mean of the lowest 50% ndvi observations by                                     reducing
  // along the image axis.
   var lowestMean = lowestNDVI.arrayReduce({
    reducer: ee.Reducer.mean(),
    axes: [imageAxis]
    });
 var lowestMin = lowestNDVI.arrayReduce({
    reducer: ee.Reducer.min(),
    axes: [imageAxis]
    });
 var lowestMax = lowestNDVI.arrayReduce({
    reducer: ee.Reducer.max(),
    axes: [imageAxis]
    });
    
   // Turn the reduced array image into a multi-band image for display.
   var dryMean = lowestMean.arrayProject([bandAxis]).arrayFlatten([bandNames])
                .rename(bandNames.map(function(name){return ee.String(name).cat('_dryMean')}))  
  var dryMin = lowestMin.arrayProject([bandAxis]).arrayFlatten([bandNames])
                .rename(bandNames.map(function(name){return ee.String(name).cat('_dryMin')})) 
  var dryMax = lowestMax.arrayProject([bandAxis]).arrayFlatten([bandNames])
                .rename(bandNames.map(function(name){return ee.String(name).cat('_dryMax')}))   
   var dryAmp = dryMax.subtract(dryMin)
                .rename(bandNames.map(function(name){return ee.String(name).cat('_dryAmp')})) 
       
  //return all images as single multiband image
  return dryMean//mean.addBands(min).addBands(max)
    .addBands(dryMax)
    .addBands(dryMin)
    .addBands(dryAmp)
};
