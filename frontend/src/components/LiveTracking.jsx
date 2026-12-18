
import React, { useState, useEffect, useRef } from 'react';
import { Map, Marker, config, MapStyle } from '@maptiler/sdk';

import '@maptiler/sdk/dist/maptiler-sdk.css';

const center = {
    lat: -3.745,
    lng: -38.523
};

const LiveTracking = () => {

    const mapContainer = useRef(null);
    const mapRef = useRef(null);
    const markerRef = useRef(null);

    const [currentPosition, setCurrentPosition] = useState(center);

    // Initialize MapTiler map
    useEffect(() => {

        config.apiKey = import.meta.env.MAPTILER_API_KEY;

        const map = new Map({
            container: mapContainer.current,
            style: MapStyle.STREETS,
            center: [center.lng, center.lat],
            zoom: 15
        });

        mapRef.current = map;

        // Create marker
        markerRef.current = new Marker({
            color: '#FF0000'
        })
            .setLngLat([center.lng, center.lat])
            .addTo(map);

        return () => {
            map.remove();
            mapRef.current = null;
            markerRef.current = null;
        };

    }, []);

    // Track user's location
    useEffect(() => {

        if (!navigator.geolocation) {
            console.error('Geolocation is not supported');
            return;
        }

        const watchId = navigator.geolocation.watchPosition(
            (position) => {

                const { latitude, longitude } = position.coords;

                const newPosition = {
                    lat: latitude,
                    lng: longitude
                };

                setCurrentPosition(newPosition);

                // Update marker location
                if (markerRef.current) {
                    markerRef.current.setLngLat([
                        longitude,
                        latitude
                    ]);
                }

                // Move map to user's location
                if (mapRef.current) {
                    mapRef.current.flyTo({
                        center: [longitude, latitude],
                        zoom: 15
                    });
                }

            },
            (error) => {
                console.error('Geolocation error:', error.message);
            },
            {
                enableHighAccuracy: true,
                maximumAge: 0,
                timeout: 10000
            }
        );

        return () => {
            navigator.geolocation.clearWatch(watchId);
        };

    }, []);

    return (
        <div
            ref={mapContainer}
            style={{
                width: '100%',
                height: '100%'
            }}
        />
    );
};

export default LiveTracking;
