document.addEventListener("DOMContentLoaded", () => {
  // Map
  const map = L.map("map").setView([28.6139, 77.2090], 6);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors"
  }).addTo(map);

  // Elements
  const fromInput = document.getElementById("fromInput");
  const toInput = document.getElementById("toInput");
  const swapBtn = document.getElementById("swapBtn");
  const routeBtn = document.getElementById("routeBtn");
  const startNameEl = document.getElementById("startName");
  const endNameEl = document.getElementById("endName");
  const distEl = document.getElementById("dist");
  const timeEl = document.getElementById("time");
  const trafficEl = document.getElementById("trafficLevel");
  const directionsEl = document.getElementById("directions");

  const iconStart = new L.Icon({ iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png", iconSize: [32, 32] });
  const iconEnd = new L.Icon({ iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png", iconSize: [32, 32] });

  // State
  let start = null, end = null;
  let startMarker = null, endMarker = null, routeLine = null;

  // Reverse geocode for map clicks
  async function reverseGeocode(lat, lng) {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      return data && data.display_name ? data.display_name : `(${lat.toFixed(3)}, ${lng.toFixed(3)})`;
    } catch (e) {
      return `(${lat.toFixed(3)}, ${lng.toFixed(3)})`;
    }
  }

  // Map click: 1st = start, 2nd = end
  map.on("click", async (e) => {
    const { lat, lng } = e.latlng;
    const name = await reverseGeocode(lat, lng);
    if (!start) {
      setStart({ lat, lng, name });
    } else if (!end) {
      setEnd({ lat, lng, name });
      computeRoute();
    } else {
      // If both already set, reset start with this click
      setStart({ lat, lng, name });
      end = null;
      if (endMarker) { map.removeLayer(endMarker); endMarker = null; }
      updateSummary();
    }
  });

  // Geocode names (no suggestions; just best match)
  async function geocodeName(name) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(name)}&addressdetails=1&limit=1`;
    const res = await fetch(url);
    const data = await res.json();
    if (!data.length) return null;
    const p = data[0];
    return { lat: +p.lat, lng: +p.lon, name: p.display_name };
  }

  // Buttons
  swapBtn.onclick = () => {
    [fromInput.value, toInput.value] = [toInput.value, fromInput.value];
    [start, end] = [end, start];
    [startNameEl.textContent, endNameEl.textContent] = [endNameEl.textContent, startNameEl.textContent];
    if (startMarker && endMarker) {
      const s = startMarker.getLatLng(), e = endMarker.getLatLng();
      startMarker.setLatLng(e); endMarker.setLatLng(s);
    }
    computeRoute();
  };

  routeBtn.onclick = async () => {
    const a = fromInput.value.trim();
    const b = toInput.value.trim();
    if (!a || !b) { alert("Enter both From and To (place names) or click on the map."); return; }
    const gs = await geocodeName(a);
    const ge = await geocodeName(b);
    if (!gs || !ge) { alert("Could not find one or both places. Try a more specific name."); return; }
    setStart(gs);
    setEnd(ge);
    computeRoute();
  };

  // Setters
  function setStart(p) {
    start = p;
    if (startMarker) map.removeLayer(startMarker);
    startMarker = L.marker([p.lat, p.lng], { icon: iconStart, draggable: true }).addTo(map);
    startMarker.on("dragend", async () => {
      const ll = startMarker.getLatLng();
      start.lat = ll.lat; start.lng = ll.lng; start.name = await reverseGeocode(ll.lat, ll.lng);
      updateSummary(); computeRoute();
    });
    updateSummary();
  }
  function setEnd(p) {
    end = p;
    if (endMarker) map.removeLayer(endMarker);
    endMarker = L.marker([p.lat, p.lng], { icon: iconEnd, draggable: true }).addTo(map);
    endMarker.on("dragend", async () => {
      const ll = endMarker.getLatLng();
      end.lat = ll.lat; end.lng = ll.lng; end.name = await reverseGeocode(ll.lat, ll.lng);
      updateSummary(); computeRoute();
    });
    updateSummary();
  }

  function updateSummary() {
    startNameEl.textContent = start ? start.name : "—";
    endNameEl.textContent = end ? end.name : "—";
  }

  // Human-friendly instruction text
  function formatInstruction(step) {
    const m = step.maneuver || {};
    const distKm = (step.distance / 1000).toFixed(2);
    const road = step.name && step.name.trim() ? ` via ${step.name}` : "";
    const after = ` after ${distKm} km`;
    const forStr = ` for ${distKm} km`;

    switch (m.type) {
      case "depart":   return `Start your journey${forStr}`;
      case "arrive":   return `You have arrived at your destination`;
      case "turn":
        if (m.modifier === "right") return `Turn right${after}${road}`;
        if (m.modifier === "left")  return `Turn left${after}${road}`;
        if (m.modifier === "slight right") return `Bear slightly right${after}${road}`;
        if (m.modifier === "slight left")  return `Bear slightly left${after}${road}`;
        if (m.modifier === "uturn") return `Make a U-turn${after}${road}`;
        return `Continue straight${forStr}${road}`;
      case "continue": return `Continue straight${forStr}${road}`;
      case "new name": return `Continue${forStr}${road}`;
      case "merge":    return `Merge${after}${road}`;
      case "ramp":     return `Take the ramp${after}${road}`;
      case "on ramp":  return `Take the ramp${after}${road}`;
      case "off ramp": return `Exit the ramp${after}${road}`;
      case "fork":     return `Keep to the fork${after}${road}`;
      case "roundabout":
      case "rotary":
        const exit = m.exit ? ` and take the ${m.exit}${ordinalSuffix(m.exit)} exit` : "";
        return `Enter the roundabout${exit}${after}`;
      case "end of road": return `End of road, continue${forStr}${road}`;
      default: return `Continue${forStr}${road}`;
    }
  }

  function ordinalSuffix(n) {
    const s = ["th","st","nd","rd"], v = n % 100;
    return (s[(v - 20) % 10] || s[v] || s[0]);
  }

  // Route compute
  async function computeRoute() {
    if (!start || !end) return;
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?steps=true&overview=full&geometries=geojson`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (!data.routes?.length) { directionsEl.innerHTML = "No route found."; return; }

      const route = data.routes[0];
      const coords = route.geometry.coordinates.map(([x, y]) => [y, x]);

      if (routeLine) map.removeLayer(routeLine);
      routeLine = L.polyline(coords, { color: "#4ade80", weight: 5 }).addTo(map);
      map.fitBounds(routeLine.getBounds(), { padding: [28, 28] });

      const km = route.distance / 1000, min = route.duration / 60;
      distEl.textContent = `${km.toFixed(2)} km`;
      timeEl.textContent = `${min.toFixed(1)} min`;
      const avg = km / (min / 60);
      const traffic = avg >= 50 ? { label: "Low", cls: "low" } : avg >= 30 ? { label: "Medium", cls: "medium" } : { label: "High", cls: "high" };
      trafficEl.innerHTML = `<span class="badge ${traffic.cls}">${traffic.label}</span> <span class="small" style="color:#a8b3cf;">(avg ${avg.toFixed(0)} km/h)</span>`;

      // Directions
      directionsEl.innerHTML = "";
      route.legs[0].steps.forEach((s, i) => {
        const el = document.createElement("div");
        el.className = "step";
        el.innerHTML = `${i + 1}. ${formatInstruction(s)}`;
        directionsEl.appendChild(el);
      });
    } catch (e) {
      console.error("Route error:", e);
      directionsEl.innerHTML = "Error calculating route.";
    }
  }
});
