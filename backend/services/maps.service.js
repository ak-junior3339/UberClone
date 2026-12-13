const axios = require('axios')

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