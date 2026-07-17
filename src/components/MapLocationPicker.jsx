import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';

export default function MapLocationPicker({ open, onClose, onSelect, initialLocation }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [address, setAddress] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const geocodeAddress = async (query) => {
    if (!mapRef.current) return;
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&q=${encodeURIComponent(query)}`,
      );
      const results = await response.json();
      if (!Array.isArray(results) || results.length === 0) {
        setErrorMessage('No matching India location found. Please refine the address.');
        return;
      }

      const best = results[0];
      const lat = Number(best.lat);
      const lng = Number(best.lon);
      const displayName = best.display_name || query;

      if (!markerRef.current) {
        markerRef.current = L.marker([lat, lng]).addTo(mapRef.current);
      } else {
        markerRef.current.setLatLng([lat, lng]);
      }

      mapRef.current.setView([lat, lng], 12);
      setSelected({ lat, lng, address: displayName });
      setAddress(displayName);
      setErrorMessage('');
    } catch (error) {
      console.warn('Geocoding failed:', error);
      setErrorMessage('Unable to find that location right now. Please try again.');
    }
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    if (!mapRef.current && mapContainerRef.current) {
      mapRef.current = L.map(mapContainerRef.current, {
        center: [20.5937, 78.9629],
        zoom: 5,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapRef.current);

      mapRef.current.on('click', async (event) => {
        const { lat, lng } = event.latlng;
        if (!markerRef.current) {
          markerRef.current = L.marker(event.latlng).addTo(mapRef.current);
        } else {
          markerRef.current.setLatLng(event.latlng);
        }

        mapRef.current.setView(event.latlng, 12);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
          );
          const data = await response.json();
          const countryCode = data?.address?.country_code?.toLowerCase();

          if (countryCode !== 'in') {
            setSelected(null);
            setAddress('Selected location must be within India.');
            setErrorMessage('Please choose a location inside India.');
            return;
          }

          const resolvedAddress = data?.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
          setSelected({ lat, lng, address: resolvedAddress });
          setAddress(resolvedAddress);
          setErrorMessage('');
        } catch (error) {
          console.warn('Reverse geocoding failed:', error);
          setSelected({ lat, lng, address: `${lat.toFixed(5)}, ${lng.toFixed(5)}` });
          setAddress(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
          setErrorMessage('Unable to verify country. Please choose a point inside India.');
        }
      });
    }

    if (initialLocation?.lat && initialLocation?.lng) {
      const lat = Number(initialLocation.lat);
      const lng = Number(initialLocation.lng);
      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        if (!markerRef.current) {
          markerRef.current = L.marker([lat, lng]).addTo(mapRef.current);
        } else {
          markerRef.current.setLatLng([lat, lng]);
        }
        mapRef.current.setView([lat, lng], 12);
        setSelected({ lat, lng, address: initialLocation.address || `${lat.toFixed(5)}, ${lng.toFixed(5)}` });
        setAddress(initialLocation.address || `${lat.toFixed(5)}, ${lng.toFixed(5)}`);
      }
    } else if (initialLocation?.address) {
      setSearchQuery(initialLocation.address);
      geocodeAddress(initialLocation.address);
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.off();
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setSelected(null);
      setAddress('');
      setSearchQuery('');
      setErrorMessage('');
    }
  }, [open]);

  const handleConfirm = () => {
    if (selected) {
      onSelect(selected);
    }
    onClose();
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex h-full flex-col">
          <div className="border-b border-gray-200 p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-black">Choose location on map</h2>
                <p className="text-sm text-gray-500">Click on the map to pin your delivery location inside India.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-2xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirm}
                    disabled={!selected}
                    className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Confirm location
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Close
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto">
            <div className="border-b border-gray-200 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">Search location in India</label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Type a city, area, or address in India"
                    className="w-full rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => geocodeAddress(searchQuery)}
                  className="inline-flex h-12 items-center justify-center rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-900 transition"
                >
                  Search
                </button>
              </div>
              {errorMessage && (
                <p className="mt-3 text-sm text-rose-600">{errorMessage}</p>
              )}
            </div>

            <div className="overflow-hidden px-4 py-4">
              <div className="h-[260px] sm:h-[300px] rounded-3xl overflow-hidden" ref={mapContainerRef} id="checkout-map" />
            </div>

            {/* <div className="space-y-3 border-t border-gray-200 p-4">
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                <p className="font-semibold">Selected location</p>
                <p className="mt-2 text-sm text-gray-500">
                  {address || 'Click on the map to select a location.'}
                </p>
              </div>
            </div> */}
          </div>

          <div className="sticky bottom-0 z-10 border-t border-gray-200 bg-white p-4 sm:hidden">
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={!selected}
                className="rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Confirm location
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
