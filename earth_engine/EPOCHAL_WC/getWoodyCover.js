/**** Start of imports. If edited, may not auto-convert in the playground. ****/
var data = ee.FeatureCollection("projects/nmsu-savannalab-main/assets/epochal_woodycover/arid_data");
/***** End of imports. If edited, may not auto-convert in the playground. *****/

exports.getCover = function(calendarYear,region){


/**** USER INPUTS *************************************************************/
var start = calendarYear+'-01-01';
var end = calendarYear+'-12-31';

//date filter for calendar
var year = ee.Filter.date(start,end);


// AOI 
var aoi = region;  // geometry of the humid cover image


// Prepare MODIS indices composite 

var getIndices = require('users/savannalabnmsu/ANCHANG_SERVIR_AST4:EPOCHAL_WC/getModisIndices');
/*
function: derive_modis_indices(dateFilter, aoi, window ) 
*/
var modisIndices = getIndices.derive_modis_indices(year, aoi, 14 ); //14 = composite window 
// Build or load your predictor stack (bands must features properties from data)
var predictors = modisIndices.toFloat();

// (Optional) quick band check:
var required = ee.List(predictors.bandNames());
print('Predictor bands:', required);


//  samples as a FeatureCollection with predictors + response

var samples =data;




// 2) Predictor column names (must all be numeric)
//remove non required variables
var xvarlist = data.first().propertyNames()
                  .remove('woody_cover')
                  .remove('system:index')
                  .remove('cover_class')
                  .remove('random')
                  .remove('arid');
                 
  print(xvarlist)  ;

// 3) Response column name (numeric, e.g., percent woody canopy cover)
var yvar = 'woody_cover';

// 4) model hyperparameters (previously crossvalidated)
var gbtParams = {
  numberOfTrees: 1000,   // try 400–1000
  shrinkage: 0.03,      // learning rate; try 0.03–0.1
  samplingRate: 0.8,    // row subsampling per tree
  maxNodes: 6,
  seed:42// seed 
};

// train classifier 
var classifier =  ee.Classifier.smileGradientTreeBoost(gbtParams)
                 .setOutputMode('REGRESSION');

var trainedModel = classifier.train({
        features: data,
        inputProperties: xvarlist,
        classProperty: yvar
      });

 // apply prediction and return ouput     
var pred = predictors.classify(trainedModel) ;
pred = pred.clamp(0,100).rename('cover').set('system:time_start',ee.Date(start).millis());
return pred;
};

