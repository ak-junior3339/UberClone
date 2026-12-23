const axios = require('axios');
const { listIndexes } = require('../models/user.model');
const captainModel = require('../models/captain.model')

module.exports.getAddressCoordinate = async (address) => {
    const apiKey = process.env.MAPTILER_API_KEY;
    const url = `https://api.maptiler.com/geocoding/${encodeURIComponent(address)}.json?key=${apiKey}&limit=1`;

    try {
        const response = await axios.get(url);
        if (response.data.features && response.data.features.length > 0) {
            const [lng, lat] = response.data.features[0].center;
            return {
                lat: lat,
                lng: lng
            };
        } else {
            throw new Error('Unable to fetch coordinates');
        }
    } catch (error) {
        console.error('MapTiler Error:', error.response?.data || error.message);
        throw error;
    }
};

module.exports.getDistanceTime = async (origin,destination) =>{
    if (!origin || !destination) {
        throw new Error('Origin and destination are required');
    }

    try {
        const originCoords = await module.exports.getAddressCoordinate(origin);
        const destCoords = await module.exports.getAddressCoordinate(destination);

        const url = `https://router.project-osrm.org/route/v1/driving/${originCoords.lng},${originCoords.lat};${destCoords.lng},${destCoords.lat}?overview=false`;

        const response = await axios.get(url);
        if (response.data.code === 'Ok' && response.data.routes.length > 0) {
            const route = response.data.routes[0];
            return {
                distance: {
                    text: `${(route.distance / 1000).toFixed(1)} km`,
                    value: Math.round(route.distance)
                },
                duration: {
                    text: `${Math.round(route.duration / 60)} mins`,
                    value: Math.round(route.duration)
                }
            };
        } else {
            throw new Error('No routes found');
        }
    } catch (error) {
        console.error('Routing Error:', error.response?.data || error.message);
        throw error;
    }
};

module.exports.getAutoCompleteSuggestions = async (input) => {
    if (!input) {
        throw new Error('Query is required');
    }

    const apiKey = process.env.MAPTILER_API_KEY;
    const url = `https://api.maptiler.com/geocoding/${encodeURIComponent(input)}.json?key=${apiKey}&autocomplete=true&country=in&limit=5`;

    try {
        const response = await axios.get(url);
        if (response.data.features) {
            return response.data.features.map(feature => feature.place_name);
        } else {
            throw new Error('Unable to fetch suggestions');
        }
    } catch (error) {
        console.error('Autocomplete Error :', error.response?.data || error.message);
        throw error;
    }
};

module.exports.getCaptainsInRadius = async (ltd, lng, radius) => {
  // radius in km -> radians using Earth's radius (6371 km)
  const captains = await captainModel.find({
    location: {
      $geoWithin: {
        $centerSphere: [[lng, ltd], radius / 6371],
      },
    },
  });

  return captains;
};