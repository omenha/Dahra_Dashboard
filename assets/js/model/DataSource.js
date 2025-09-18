// assets/js/models/DataSource.js
import { agriculturalData, locationData, weatherQuarterData } from 'assets/js/processed_data/agriculturalData.js';

export const DataSource = {
  getAgri() { return agriculturalData; },
  getLocations() { return locationData; },
  getWeatherQuarters() { return weatherQuarterData; }
};
