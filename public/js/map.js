mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
container: 'map',
style: 'mapbox://styles/mapbox/streets-v12', // Use the standard style for the map
center:listing.geometry.coordinates,
zoom: 9, // initial zoom level
});



const marker1 = new mapboxgl.Marker({color:'red'})
.setLngLat(listing.geometry.coordinates )
.setPopup (new mapboxgl.Popup({offset:25})
.setHTML(`<h3>${listing.location}</h3><p>Exact location will be provided after booking</p>`))
.addTo(map);
