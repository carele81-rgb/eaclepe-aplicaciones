function nav10EscapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function nav10SafeCsvCell(value) {
    const str = String(value ?? '');
    const neutralized = /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
    return `"${neutralized.replace(/"/g, '""')}"`;
}

function nav10SafeColor(value, fallback = '#00f2fe') {
    return /^#[0-9a-fA-F]{3,8}$/.test(String(value || '').trim()) ? String(value).trim() : fallback;
}

﻿function showDependencyError(message) {
    document.body.insertAdjacentHTML('beforeend', `<div class="dependency-error">${nav10EscapeHtml(message)}</div>`);
}

if (!window.L || !window.Chart) {
    showDependencyError('No se pudieron cargar Leaflet o Chart.js. Revise la conexión a internet y recargue la página.');
    throw new Error('Missing required map/chart dependencies.');
}
// --- DATASET ACADÉMICO SIMULADO (2000 - 2024) ---
        const simulatedData = {
            2000: { area: 22.4, pop: 182100, dens: 8129, soil: 45.0 },
            2001: { area: 24.1, pop: 188300, dens: 7813, soil: 62.4 },
            2002: { area: 25.8, pop: 194500, dens: 7538, soil: 78.2 },
            2003: { area: 27.5, pop: 200700, dens: 7298, soil: 95.8 },
            2004: { area: 29.3, pop: 207100, dens: 7068, soil: 115.4 },
            2005: { area: 31.2, pop: 213700, dens: 6849, soil: 138.6 },
            2006: { area: 33.4, pop: 220500, dens: 6601, soil: 164.2 },
            2007: { area: 35.8, pop: 227500, dens: 6354, soil: 192.8 },
            2008: { area: 38.3, pop: 234700, dens: 6127, soil: 224.6 },
            2009: { area: 41.0, pop: 242100, dens: 5904, soil: 258.4 },
            2010: { area: 43.8, pop: 249800, dens: 5703, soil: 292.0 },
            2011: { area: 46.5, pop: 257700, dens: 5541, soil: 318.5 },
            2012: { area: 49.3, pop: 265800, dens: 5391, soil: 345.2 },
            2013: { area: 52.2, pop: 274100, dens: 5250, soil: 372.4 },
            2014: { area: 55.0, pop: 282600, dens: 5138, soil: 398.8 },
            2015: { area: 57.8, pop: 291300, dens: 5040, soil: 422.6 },
            2016: { area: 60.5, pop: 300200, dens: 4962, soil: 445.8 },
            2017: { area: 63.1, pop: 309300, dens: 4901, soil: 466.4 },
            2018: { area: 65.6, pop: 318600, dens: 4846, soil: 484.2 },
            2019: { area: 68.0, pop: 328100, dens: 4825, soil: 498.6 },
            2020: { area: 70.3, pop: 335200, dens: 4768, soil: 510.4 },
            2021: { area: 72.1, pop: 338500, dens: 4694, soil: 516.2 },
            2022: { area: 73.8, pop: 341800, dens: 4631, soil: 520.4 },
            2023: { area: 75.3, pop: 345200, dens: 4584, soil: 522.6 },
            2024: { area: 76.8, pop: 348600, dens: 4539, soil: 523.8 },
            2025: { area: 78.4, pop: 352100, dens: 4491, soil: 524.8 }
        };

        // --- MAP INITIALIZATION ---
        const map = L.map('map', { zoomControl: false, maxZoom: 22, zoomSnap: 0.25, zoomDelta: 0.5 }).setView([14.8550, -91.5050], 12);
        
        // Base Maps Configuration
        const mapTiles = {
            dark: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxNativeZoom: 19,
                maxZoom: 22,
                className: 'nav10-dark-tiles',
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }),
            sat: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community'
            }),
            osm: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxNativeZoom: 19,
                maxZoom: 22,
                attribution: '&copy; OpenStreetMap contributors'
            }),
            streets: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxNativeZoom: 19,
                maxZoom: 22,
                detectRetina: true,
                attribution: '&copy; OpenStreetMap contributors'
            })
        };

        // Add Dark Map style by default
        mapTiles.dark.addTo(map);
        let activeMapStyle = 'dark';

        function switchMapStyle(style) {
            // Remove active styles from buttons
            document.getElementById('btn-map-dark').classList.remove('active');
            document.getElementById('btn-map-sat').classList.remove('active');
            document.getElementById('btn-map-osm').classList.remove('active');
            document.getElementById('btn-map-streets')?.classList.remove('active');
            
            // Remove previous active map layer
            map.removeLayer(mapTiles[activeMapStyle]);
            
            // Set new active map style
            activeMapStyle = style;
            mapTiles[style].addTo(map);
            document.getElementById(`btn-map-${style}`).classList.add('active');
        }

        // --- SPATIAL DATA LAYERS ---
        const METROPOLITAN_LIMIT_STORAGE_KEY = 'nav10_metropolitan_limit_2030';
        const defaultMetropolitanLimitCoords = [
            [14.910, -91.580],
            [14.910, -91.430],
            [14.795, -91.430],
            [14.795, -91.580]
        ];
        let metropolitanLimitEditing = false;

        const urbanGrowthGroup = L.layerGroup().addTo(map);
        const flowGroup = L.layerGroup().addTo(map);
        const editableGroup = new L.FeatureGroup().addTo(map);

        // Core Area (Fixed Red Research Zone)
        const coreZonePolygon = L.polygon([
            [14.875, -91.545], 
            [14.875, -91.490], 
            [14.815, -91.490], 
            [14.815, -91.545]
        ], {
            color: '#ff4d4d', 
            weight: 2, 
            fillColor: '#ff4d4d',
            fillOpacity: 0.08,
            dashArray: '4, 4'
        }).addTo(map).bindPopup("<b>Núcleo Xela:</b> Densidad crítica y saturación de suelo central.");

        // Conurbation Outer Bound (Editable Purple Geofence)
        const conurbationPolygon = L.polygon(loadMetropolitanLimitFromLocalStorage(), {
            color: '#a55eea', 
            weight: 2, 
            fillColor: '#a55eea',
            fillOpacity: 0.03, 
            dashArray: '8, 12'
        }).addTo(map).bindPopup("<b>Límite Metropolitano:</b> Área de conurbación proyectada 2030.");

        conurbationPolygon.on('edit', saveMetropolitanLimitToLocalStorage);

        function loadMetropolitanLimitFromLocalStorage() {
            try {
                const stored = localStorage.getItem(METROPOLITAN_LIMIT_STORAGE_KEY);
                if (!stored) return defaultMetropolitanLimitCoords;

                const parsed = JSON.parse(stored);
                const isValidPolygon = Array.isArray(parsed) && parsed.length >= 3 && parsed.every(point => (
                    Array.isArray(point) &&
                    point.length === 2 &&
                    Number.isFinite(point[0]) &&
                    Number.isFinite(point[1])
                ));

                return isValidPolygon ? parsed : defaultMetropolitanLimitCoords;
            } catch (err) {
                console.error('Error al cargar el límite metropolitano 2030', err);
                return defaultMetropolitanLimitCoords;
            }
        }

        function getMetropolitanLimitCoordinates() {
            return conurbationPolygon.getLatLngs()[0].map(latlng => [
                Number(latlng.lat.toFixed(6)),
                Number(latlng.lng.toFixed(6))
            ]);
        }

        function saveMetropolitanLimitToLocalStorage() {
            localStorage.setItem(METROPOLITAN_LIMIT_STORAGE_KEY, JSON.stringify(getMetropolitanLimitCoordinates()));
        }

        function updateMetropolitanLimitEditState() {
            const editButton = document.getElementById('btn-edit-metropolitan-limit');
            const status = document.getElementById('metropolitan-limit-status');
            const card = document.getElementById('pre-zone-conurb');

            if (!editButton || !status || !card) return;

            editButton.classList.toggle('active', metropolitanLimitEditing);
            card.classList.toggle('editing', metropolitanLimitEditing);
            editButton.textContent = metropolitanLimitEditing ? 'Guardar' : 'Editar';
            editButton.setAttribute('aria-pressed', String(metropolitanLimitEditing));
            status.textContent = metropolitanLimitEditing ? 'Editando vértices' : 'Perímetro Geográfico';
        }

        function toggleMetropolitanLimitEditing() {
            if (!conurbationPolygon.editing) {
                alert('La edición del límite no está disponible. Verifique que Leaflet Draw se haya cargado correctamente.');
                return;
            }

            if (metropolitanLimitEditing) {
                conurbationPolygon.editing.disable();
                saveMetropolitanLimitToLocalStorage();
                metropolitanLimitEditing = false;
                conurbationPolygon.bindPopup('<b>Límite Metropolitano:</b> Cambios guardados para la proyección 2030.');
            } else {
                conurbationPolygon.editing.enable();
                metropolitanLimitEditing = true;
                map.fitBounds(conurbationPolygon.getBounds(), { padding: [40, 40] });
                conurbationPolygon.bindPopup('<b>Editar límite 2030:</b> Arrastre los vértices morados y pulse Guardar al terminar.').openPopup();
            }

            updateMetropolitanLimitEditState();
        }

        // --- INTERACTIVE SIMULATION PLAYER (PLAY/PAUSE & SLIDER) ---
        let currentYear = 2025;
        let isPlaying = false;
        let playInterval = null;
        let playbackSpeed = 1; // 1 means 1 year per second (1000ms)

        function handleSliderChange(val) {
            currentYear = parseInt(val);
            document.getElementById('currentYearDisplay').innerText = currentYear;
            updateSimulationDisplay();
        }

        function togglePlay() {
            const playBtn = document.getElementById('btnPlay');
            const playIcon = document.getElementById('playIcon');
            const pauseIcon = document.getElementById('pauseIcon');
            
            if (isPlaying) {
                // Pause
                clearInterval(playInterval);
                isPlaying = false;
                playIcon.style.display = 'block';
                pauseIcon.style.display = 'none';
                playBtn.style.background = 'var(--color-cyan)';
                playBtn.style.boxShadow = '0 0 12px rgba(0, 242, 254, 0.3)';
            } else {
                // Play
                isPlaying = true;
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
                playBtn.style.background = 'var(--color-red)';
                playBtn.style.boxShadow = '0 0 12px rgba(255, 77, 77, 0.3)';
                
                // If at the end, reset to start
                if (currentYear >= 2025) {
                    currentYear = 2000;
                    document.getElementById('yearSlider').value = currentYear;
                    document.getElementById('currentYearDisplay').innerText = currentYear;
                }
                
                runPlayback();
            }
        }

        function runPlayback() {
            const intervalTime = 1000 / playbackSpeed;
            clearInterval(playInterval);
            
            playInterval = setInterval(() => {
                if (currentYear < 2025) {
                    currentYear++;
                    document.getElementById('yearSlider').value = currentYear;
                    document.getElementById('currentYearDisplay').innerText = currentYear;
                    updateSimulationDisplay();
                } else {
                    // Reached the end
                    togglePlay();
                }
            }, intervalTime);
        }

        function setSpeed(speedMultiplier) {
            playbackSpeed = speedMultiplier;
            
            // Remove active style from speed buttons
            document.getElementById('speed-1x').classList.remove('active');
            document.getElementById('speed-2x').classList.remove('active');
            document.getElementById('speed-5x').classList.remove('active');
            
            // Set active class
            document.getElementById(`speed-${speedMultiplier}x`).classList.add('active');
            
            // Re-trigger interval if currently playing
            if (isPlaying) {
                runPlayback();
            }
        }

        // --- UPDATE MAP SHAPES & DASHBOARD METRICS ---
        function updateSimulationDisplay() {
            // 1. Update Map Urban Growth representation
            urbanGrowthGroup.clearLayers();
            
            const elapsed = currentYear - 2000;
            
            // Xela Core Growth Circle
            const coreRadius = 1800 + (elapsed * 125); // grows from 1800m to 4800m
            L.circle([14.8550, -91.5050], {
                radius: coreRadius,
                color: '#ff4d4d',
                fillColor: '#ff4d4d',
                fillOpacity: 0.15 + (elapsed * 0.002),
                weight: 1.5
            }).addTo(urbanGrowthGroup).bindPopup(`<b>Expansión Núcleo Central:</b> ${coreRadius}m de radio en el año ${currentYear}.`);
            
            // Salcajá Cluster (appears from 2006)
            if (currentYear >= 2006) {
                const salcajaElapsed = currentYear - 2006;
                const salcajaRadius = 250 + (salcajaElapsed * 90); // grows from 250m to ~1900m
                L.circle([14.8810, -91.4550], {
                    radius: salcajaRadius,
                    color: '#ff9f43',
                    fillColor: '#ff9f43',
                    fillOpacity: 0.18 + (salcajaElapsed * 0.003),
                    weight: 1.5
                }).addTo(urbanGrowthGroup).bindPopup(`<b>Nodo Comercial Salcajá:</b> Expansión acelerada. Radio: ${salcajaRadius}m (${currentYear}).`);
            }

            // La Esperanza Cluster (appears from 2010)
            if (currentYear >= 2010) {
                const esperanzaElapsed = currentYear - 2010;
                const esperanzaRadius = 300 + (esperanzaElapsed * 130); // grows from 300m to ~2200m
                L.circle([14.8720, -91.5620], {
                    radius: esperanzaRadius,
                    color: '#a55eea',
                    fillColor: '#a55eea',
                    fillOpacity: 0.14 + (esperanzaElapsed * 0.004),
                    weight: 1.5
                }).addTo(urbanGrowthGroup).bindPopup(`<b>Residencial La Esperanza:</b> Crecimiento conurbado. Radio: ${esperanzaRadius}m (${currentYear}).`);
            }

            // 2. Update Dashboard Numeric Metrics
            const data = simulatedData[currentYear];
            if (data) {
                // Smooth increment counters with animation (simple visual update)
                document.getElementById('metric-area').innerText = `${data.area.toFixed(1)} km²`;
                document.getElementById('metric-pop').innerText = `${data.pop.toLocaleString('es-GT')} hab`;
                document.getElementById('metric-dens').innerText = `${data.dens.toLocaleString('es-GT')} hab/km²`;
                document.getElementById('metric-soil').innerText = `${data.soil.toFixed(1)} ha`;
            }

            // 3. Update Commute cost calculator
            updateCommuteCost();

            // 4. Update Chart horizontal sync line
            updateChartHighlight();
        }

        // --- DYNAMIC COMMERCIAL FLOWS VISUALIZATION ---
        let flowsActive = false;
        function toggleCommercialFlux() {
            flowGroup.clearLayers();
            
            if (flowsActive) {
                flowsActive = false;
                return;
            }
            
            flowsActive = true;
            
            // Commercial active nodes and curved flows
            const centralHub = [14.8550, -91.5050];
            const flowTargets = [
                {
                    coords: [14.8810, -91.4550], 
                    name: "Salcajá: Flujo Mayorista y Remesas", 
                    color: 'var(--color-orange)',
                    offset: [0.015, -0.015]
                },
                {
                    coords: [14.8720, -91.5620], 
                    name: "La Esperanza: Flujo Residencial Pendular", 
                    color: 'var(--color-purple)',
                    offset: [0.01, 0.01]
                },
                {
                    coords: [14.8600, -91.5150], 
                    name: "Zona 3: Flujo Mercantil Local", 
                    color: 'var(--color-cyan)',
                    offset: [-0.005, 0.005]
                }
            ];

            flowTargets.forEach(target => {
                // Draw nodes markers as pulsing circles
                L.circleMarker(target.coords, {
                    radius: 8,
                    color: target.color,
                    fillColor: target.color,
                    fillOpacity: 0.8,
                    weight: 2
                }).addTo(flowGroup).bindPopup(`<b>Nodo:</b> ${target.name}`).openPopup();

                // Calculate bezier control point for curved path
                const lat1 = centralHub[0];
                const lng1 = centralHub[1];
                const lat2 = target.coords[0];
                const lng2 = target.coords[1];
                
                // Curved offset calculation
                const midLat = (lat1 + lat2) / 2 + target.offset[0];
                const midLng = (lng1 + lng2) / 2 + target.offset[1];
                
                // Draw curved polyline by plotting mid-points
                const curvePoints = [];
                for (let t = 0; t <= 1; t += 0.05) {
                    // Quadratic Bezier curve equation
                    const lat = (1 - t) * (1 - t) * lat1 + 2 * (1 - t) * t * midLat + t * t * lat2;
                    const lng = (1 - t) * (1 - t) * lng1 + 2 * (1 - t) * t * midLng + t * t * lng2;
                    curvePoints.push([lat, lng]);
                }

                // Render animated neon curve flow path
                const poly = L.polyline(curvePoints, {
                    color: target.color,
                    weight: 3.5,
                    opacity: 0.8,
                    className: 'flow-path-animated'
                }).addTo(flowGroup);
                
                // Add flow line style using modern SVG selectors
                poly.on('add', function() {
                    const el = poly.getElement();
                    if (el) {
                        el.style.strokeDasharray = "10, 10";
                        el.style.animation = "dashflow 2s linear infinite";
                        el.style.filter = "drop-shadow(0 0 6px " + target.color + ")";
                    }
                });
            });
        }

        // --- INTERACTIVE CHART.JS INTEGRATION ---
        let expansionChart = null;
        const yearsArray = Object.keys(simulatedData);
        const areaArray = yearsArray.map(y => simulatedData[y].area);

        function initChart() {
            const ctx = document.getElementById('expansionChart').getContext('2d');
            
            // Create nice neon gradient fill
            const gradient = ctx.createLinearGradient(0, 0, 0, 150);
            gradient.addColorStop(0, 'rgba(0, 242, 254, 0.4)');
            gradient.addColorStop(1, 'rgba(0, 242, 254, 0)');

            expansionChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: yearsArray,
                    datasets: [{
                        label: 'Área ($km^2$)',
                        data: areaArray,
                        borderColor: '#00f2fe',
                        borderWidth: 3,
                        pointBackgroundColor: '#070311',
                        pointBorderColor: '#00f2fe',
                        pointRadius: 0, // hide points by default for clean look
                        pointHoverRadius: 6,
                        fill: true,
                        backgroundColor: gradient,
                        tension: 0.3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(15, 10, 32, 0.95)',
                            titleColor: '#00f2fe',
                            bodyColor: '#fff',
                            borderColor: 'rgba(255, 255, 255, 0.08)',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: {
                                color: '#a7a2ba',
                                font: { size: 9, family: 'Inter' }
                            }
                        },
                        y: {
                            grid: { color: 'rgba(255, 255, 255, 0.04)' },
                            ticks: {
                                color: '#a7a2ba',
                                font: { size: 9, family: 'Inter' }
                            }
                        }
                    }
                }
            });
        }

        function updateChartHighlight() {
            if (!expansionChart) return;
            
            // Set custom active point radii to highlight selected year
            const activeYearIndex = yearsArray.indexOf(currentYear.toString());
            const radiusArray = new Array(yearsArray.length).fill(0);
            
            if (activeYearIndex !== -1) {
                radiusArray[activeYearIndex] = 6;
            }
            
            expansionChart.data.datasets[0].pointRadius = radiusArray;
            expansionChart.data.datasets[0].pointHitRadius = 10;
            expansionChart.update('none');
        }

        // --- ADVANCED GIS & CUSTOM DRAWING CONTROL ---
        let customZoneCounter = 1;
        const drawnZonesList = {};

        // Setup Leaflet Draw control bar
        const drawControl = new L.Control.Draw({
            edit: {
                featureGroup: editableGroup
            },
            draw: {
                polygon: {
                    allowIntersection: false,
                    showArea: true,
                    shapeOptions: {
                        color: 'var(--color-cyan)',
                        fillColor: 'var(--color-cyan)',
                        fillOpacity: 0.15,
                        weight: 2.5
                    }
                },
                circle: false,
                rect: false,
                circlemarker: false,
                marker: {
                    icon: L.divIcon({
                        className: 'custom-pin-node',
                        html: '<div style="background: var(--color-cyan); width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px var(--color-cyan);"></div>',
                        iconSize: [12, 12]
                    })
                },
                polyline: false
            }
        });
        
        // Add Draw panel on top right corner
        map.addControl(drawControl);

        // Geodesic Area Flat Projection Math
        function calculatePolygonArea(latlngs) {
            if (latlngs.length < 3) return 0;
            
            const avgLat = 14.8550;
            const latScale = 111132; // meters per degree lat
            const lngScale = 111132 * Math.cos(avgLat * Math.PI / 180); // meters per degree lng
            
            let area = 0;
            const n = latlngs.length;
            
            for (let i = 0; i < n; i++) {
                const curr = latlngs[i];
                const next = latlngs[(i + 1) % n];
                
                const x1 = curr.lng * lngScale;
                const y1 = curr.lat * latScale;
                const x2 = next.lng * lngScale;
                const y2 = next.lat * latScale;
                
                area += (x1 * y2) - (x2 * y1);
            }
            
            area = Math.abs(area) * 0.5;
            
            // Convert to Hectares (1 ha = 10,000 m2)
            return area / 10000;
        }

        // Draw created handler
        map.on(L.Draw.Event.CREATED, function (e) {
            const layer = e.layer;
            const type = e.layerType;
            
            const zoneId = 'custom-zone-' + Date.now();
            let name = "";
            let areaInfo = "";
            
            if (type === 'polygon') {
                const areaHectares = calculatePolygonArea(layer.getLatLngs()[0]);
                name = `Zona Trazada ${customZoneCounter++}`;
                areaInfo = `${areaHectares.toFixed(2)} Hectáreas (ha)`;
                layer.bindPopup(`<b>${name}</b><br>Área: ${areaInfo}`);
                
                // Save zone details
                drawnZonesList[zoneId] = { layer: layer, name: name, area: areaInfo, isPoint: false };
                addZoneToRightSidebar(zoneId, name, areaInfo);
                saveCustomZonesToLocalStorage();
            } else if (type === 'marker') {
                name = `Hito de Interés ${customZoneCounter++}`;
                areaInfo = "Ubicación Puntual Georreferenciada";
                layer.bindPopup(`<b>${name}</b><br>${layer.getLatLng().lat.toFixed(4)}, ${layer.getLatLng().lng.toFixed(4)}`);
                
                drawnZonesList[zoneId] = { layer: layer, name: name, area: areaInfo, isPoint: true };
                addZoneToRightSidebar(zoneId, name, areaInfo);
                saveCustomZonesToLocalStorage();
            }
            
            editableGroup.addLayer(layer);
            updateActiveZoneCount();
        });

        // Delete Drawn item
        map.on(L.Draw.Event.DELETED, function(e) {
            const layers = e.layers;
            layers.eachLayer(function(layer) {
                // Find matching layer in our list
                for (const zoneId in drawnZonesList) {
                    if (drawnZonesList[zoneId].layer === layer) {
                        removeZoneFromSidebar(zoneId);
                        break;
                    }
                }
            });
            updateActiveZoneCount();
            saveCustomZonesToLocalStorage();
        });

        // Add dynamically into Right panel
        function addZoneToRightSidebar(id, name, areaText) {
            const container = document.getElementById('zonesScrollContainer');
            
            // Remove 'no-zones' placeholder if exists
            const noZonesPlaceholder = document.getElementById('no-zones-msg-el');
            if (noZonesPlaceholder) {
                noZonesPlaceholder.remove();
            }

            const card = document.createElement('div');
            card.className = 'zone-card';
            card.id = `sidebar-zone-${id}`;

            const zoneInfo = document.createElement('div');
            zoneInfo.className = 'zone-info';
            zoneInfo.style.cursor = 'pointer';
            zoneInfo.tabIndex = 0;
            zoneInfo.setAttribute('role', 'button');
            zoneInfo.setAttribute('aria-label', `Acercar a ${name}`);
            zoneInfo.addEventListener('click', () => zoomToLayer(id));
            zoneInfo.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    zoomToLayer(id);
                }
            });

            const nameEl = document.createElement('span');
            nameEl.className = 'zone-name';
            nameEl.textContent = name;

            const areaEl = document.createElement('span');
            areaEl.className = 'zone-area';
            areaEl.style.color = 'var(--color-cyan)';
            areaEl.textContent = areaText;

            zoneInfo.append(nameEl, areaEl);

            const deleteButton = document.createElement('button');
            deleteButton.className = 'btn-delete-zone';
            deleteButton.type = 'button';
            deleteButton.title = 'Eliminar Zona';
            deleteButton.setAttribute('aria-label', `Eliminar ${name}`);
            deleteButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';
            deleteButton.addEventListener('click', () => deleteCustomZone(id));

            card.append(zoneInfo, deleteButton);
            container.appendChild(card);
        }
        function removeZoneFromSidebar(id) {
            const element = document.getElementById(`sidebar-zone-${id}`);
            if (element) {
                element.remove();
            }
            delete drawnZonesList[id];
            
            // Show placeholder if empty
            const container = document.getElementById('zonesScrollContainer');
            if (container.children.length === 2) { // only base pre-zones remain
                const placeholder = document.createElement('div');
                placeholder.className = 'no-zones-msg';
                placeholder.id = 'no-zones-msg-el';
                placeholder.innerText = 'No se han digitalizado zonas personalizadas.';
                container.appendChild(placeholder);
            }
        }

        function deleteCustomZone(id) {
            const item = drawnZonesList[id];
            if (item) {
                map.removeLayer(item.layer);
                editableGroup.removeLayer(item.layer);
                removeZoneFromSidebar(id);
                updateActiveZoneCount();
                            saveCustomZonesToLocalStorage();
            }
        }

        function zoomToLayer(id) {
            const item = drawnZonesList[id];
            if (item) {
                if (item.isPoint) {
                    map.setView(item.layer.getLatLng(), 15);
                } else {
                    map.fitBounds(item.layer.getBounds());
                }
                item.layer.openPopup();
            }
        }

        function updateActiveZoneCount() {
            const baseCount = 2; // Fixed red and purple zones
            const customCount = Object.keys(drawnZonesList).length;
            document.getElementById('zone-counter').innerText = baseCount + customCount;
        }

        // --- MAP FOCUS TRIGGERED BY LEGEND ---
        function focusOnMapArea(area) {
            if (area === 'core') {
                map.setView([14.8450, -91.5150], 13);
                coreZonePolygon.openPopup();
            } else if (area === 'salcaja') {
                map.setView([14.8810, -91.4550], 14);
                if (currentYear < 2006) {
                    // Fast forward to show the cluster
                    currentYear = 2008;
                    document.getElementById('yearSlider').value = currentYear;
                    document.getElementById('currentYearDisplay').innerText = currentYear;
                    updateSimulationDisplay();
                }
            } else if (area === 'laesperanza') {
                map.setView([14.8720, -91.5620], 14);
                if (currentYear < 2010) {
                    currentYear = 2012;
                    document.getElementById('yearSlider').value = currentYear;
                    document.getElementById('currentYearDisplay').innerText = currentYear;
                    updateSimulationDisplay();
                }
            }
        }

        // --- MOBILITY & COMMUTE SPATIAL ECONOMICS CALCULATOR ---
        const commuteConfig = {
            esperanza: { dist: 6.2, timeBase: 12, costBase: 12 },
            salcaja: { dist: 9.8, timeBase: 15, costBase: 18 },
            sanmateo: { dist: 7.5, timeBase: 14, costBase: 15 },
            olintepeque: { dist: 5.4, timeBase: 11, costBase: 10 }
        };

        function updateCommuteCost() {
            const origin = document.getElementById('commuteOrigin').value;
            const config = commuteConfig[origin];
            if (!config) return;

            const elapsed = currentYear - 2000;
            
            // Congestion factor (exponential as city saturates)
            const congestionFactor = 1 + (elapsed * 0.08) + (Math.pow(elapsed, 2) * 0.001);
            
            // Fuel and economic cost multiplier (inflation + distance penalty)
            const costMultiplier = 1 + (elapsed * 0.15) + (Math.pow(elapsed, 2) * 0.005);
            
            const commuteTime = config.timeBase * congestionFactor;
            const commuteCost = config.costBase * costMultiplier * (1 + (congestionFactor - 1) * 0.6) * 4.4; // 22 commuting days (roundtrip factor)

            // Render on UI
            document.getElementById('commute-dist').innerText = `${config.dist.toFixed(1)} km`;
            document.getElementById('commute-time').innerText = `${Math.round(commuteTime)} min`;
            document.getElementById('commute-cost').innerText = `Q ${commuteCost.toLocaleString('es-GT', {maximumFractionDigits:2})}`;
        }

        // --- LAND VALUE GRADIENT LAYER ($USD/m2) ---
        let landValueActive = false;
        const landValueOverlayGroup = L.layerGroup();

        function toggleLandValueLayer() {
            const btn = document.getElementById('btn-map-value');
            
            if (landValueActive) {
                map.removeLayer(landValueOverlayGroup);
                btn.classList.remove('active');
                btn.style.background = 'transparent';
                btn.style.boxShadow = 'none';
                landValueActive = false;
            } else {
                landValueOverlayGroup.clearLayers();
                
                // Add analysis gradient bounds (circles representing rent gradients)
                const rentZones = [
                    {
                        c: [14.8550, -91.5050],
                        r: 1200,
                        color: '#ff4d4d',
                        title: "Casco Central (Xela): Renta Máxima",
                        desc: "Suelo de alta competencia mercantil y saturación. Valor: <b>$280 - $480 / m²</b>."
                    },
                    {
                        c: [14.8550, -91.5050],
                        r: 3200,
                        color: '#ff9f43',
                        title: "Transición Metropolitana: Densidad Media",
                        desc: "Desarrollo de oficinas y comercial periférico. Valor: <b>$130 - $250 / m²</b>."
                    },
                    {
                        c: [14.8810, -91.4550],
                        r: 900,
                        color: '#ff9f43',
                        title: "Salcajá: Burbuja de Inversión y Remesas",
                        desc: "Fuerte especulación de suelo por capital migrante. Valor: <b>$190 - $320 / m²</b>."
                    },
                    {
                        c: [14.8720, -91.5620],
                        r: 1200,
                        color: '#f1c40f',
                        title: "La Esperanza: Demanda Residencial",
                        desc: "Válvula de escape habitacional y proyectos horizontales. Valor: <b>$80 - $170 / m²</b>."
                    },
                    {
                        c: [14.8550, -91.5050],
                        r: 6500,
                        color: '#2ecc71',
                        title: "Periferia Agrícola y Reserva Natural",
                        desc: "Zonas rurales con potencial de urbanización especulativa. Valor: <b>$15 - $45 / m²</b>."
                    }
                ];

                rentZones.forEach(zone => {
                    L.circle(zone.c, {
                        radius: zone.r,
                        color: zone.color,
                        fillColor: zone.color,
                        fillOpacity: 0.12,
                        weight: 2,
                        dashArray: '3, 6'
                    }).addTo(landValueOverlayGroup).bindPopup(`<b>${zone.title}</b><br>${zone.desc}`);
                });

                landValueOverlayGroup.addTo(map);
                btn.classList.add('active');
                btn.style.background = 'rgba(241, 196, 15, 0.15)';
                btn.style.boxShadow = '0 0 10px rgba(241, 196, 15, 0.3)';
                landValueActive = true;
                
                // Alert popup on first load
                L.popup()
                    .setLatLng([14.880, -91.5050])
                    .setContent("<b>Capa de Rentas de Suelo Activada:</b> Haga clic sobre los contadores punteados para inspeccionar los valores del suelo en $USD/m².")
                    .openOn(map);
            }
        }

        // --- LOCAL STORAGE PERSISTENCE HANDLERS ---
        function saveCustomZonesToLocalStorage() {
            const serializedZones = [];
            for (const zoneId in drawnZonesList) {
                const item = drawnZonesList[zoneId];
                let geometry = null;
                
                if (item.isPoint) {
                    const latlng = item.layer.getLatLng();
                    geometry = { lat: latlng.lat, lng: latlng.lng };
                } else {
                    geometry = item.layer.getLatLngs()[0].map(ll => ({ lat: ll.lat, lng: ll.lng }));
                }
                
                serializedZones.push({
                    id: zoneId,
                    name: item.name,
                    area: item.area,
                    isPoint: item.isPoint,
                    geometry: geometry
                });
            }
            localStorage.setItem('nav10_custom_zones', JSON.stringify(serializedZones));
        }

        function loadCustomZonesFromLocalStorage() {
            const stored = localStorage.getItem('nav10_custom_zones');
            if (!stored) {
                // Add a default placeholder if empty
                const container = document.getElementById('zonesScrollContainer');
                if (container.children.length === 2) {
                    const placeholder = document.createElement('div');
                    placeholder.className = 'no-zones-msg';
                    placeholder.id = 'no-zones-msg-el';
                    placeholder.innerText = 'No se han digitalizado zonas personalizadas.';
                    container.appendChild(placeholder);
                }
                return;
            }
            
            try {
                const zones = JSON.parse(stored);
                zones.forEach(zone => {
                    let layer = null;
                    if (zone.isPoint) {
                        layer = L.marker([zone.geometry.lat, zone.geometry.lng], {
                            icon: L.divIcon({
                                className: 'custom-pin-node',
                                html: '<div style="background: var(--color-cyan); width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px var(--color-cyan);"></div>',
                                iconSize: [12, 12]
                            })
                        });
                        layer.bindPopup(`<b>${zone.name}</b><br>${zone.geometry.lat.toFixed(4)}, ${zone.geometry.lng.toFixed(4)}`);
                    } else {
                        const latlngs = zone.geometry.map(p => [p.lat, p.lng]);
                        layer = L.polygon(latlngs, {
                            color: 'var(--color-cyan)',
                            fillColor: 'var(--color-cyan)',
                            fillOpacity: 0.15,
                            weight: 2.5
                        });
                        layer.bindPopup(`<b>${zone.name}</b><br>Área: ${zone.area}`);
                    }
                    
                    // Register layer
                    drawnZonesList[zone.id] = { layer: layer, name: zone.name, area: zone.area, isPoint: zone.isPoint };
                    editableGroup.addLayer(layer);
                    
                    // Render on UI
                    addZoneToRightSidebar(zone.id, zone.name, zone.area);
                });
                
                // Increment counter
                if (zones.length > 0) {
                    const maxNum = zones.reduce((max, z) => {
                        const num = parseInt(z.name.replace(/\D/g, ''));
                        return isNaN(num) ? max : Math.max(max, num);
                    }, 0);
                    customZoneCounter = maxNum + 1;
                }
                
                updateActiveZoneCount();
            } catch (err) {
                console.error("Error al cargar zonas de localStorage", err);
            }
        }

        // --- REPORT ACADÉMICO MODAL LOGIC ---
        function openReportModal() {
            // Populate dynamic parameters in modal report sheet
            document.getElementById('report-year').innerText = currentYear;
            document.getElementById('report-td-year').innerText = `${currentYear} (Seleccionado)`;
            
            const data = simulatedData[currentYear];
            if (data) {
                document.getElementById('report-td-area').innerText = data.area.toFixed(1);
                document.getElementById('report-td-pop').innerText = data.pop.toLocaleString('es-GT');
                document.getElementById('report-td-dens').innerText = data.dens.toLocaleString('es-GT');
            }
            
            // Set current date formatted cleanly
            const now = new Date();
            const dateStr = `${now.getDate().toString().padStart(2,'0')}/${(now.getMonth()+1).toString().padStart(2,'0')}/${now.getFullYear()}`;
            document.getElementById('report-date').innerText = dateStr;

            // Show Modal Overlay
            const reportModal = document.getElementById('reportModal');
            reportModal.classList.add('active');
            reportModal.querySelector('[data-action="close-report"]')?.focus();
        }

        function closeReportModal() {
            document.getElementById('reportModal').classList.remove('active');
        }

        function printReport() {
            window.print();
        }
        function activateWithKeyboard(event, callback) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                callback();
            }
        }

        function initEventListeners() {
            document.querySelectorAll('[data-map-style]').forEach(button => {
                button.addEventListener('click', () => switchMapStyle(button.dataset.mapStyle));
            });

            document.getElementById('btn-map-value')?.addEventListener('click', toggleLandValueLayer);
            document.getElementById('yearSlider')?.addEventListener('input', event => handleSliderChange(event.target.value));
            document.getElementById('btnPlay')?.addEventListener('click', togglePlay);

            document.querySelectorAll('[data-speed]').forEach(button => {
                button.addEventListener('click', () => setSpeed(Number(button.dataset.speed)));
            });

            document.querySelectorAll('[data-focus-area]').forEach(item => {
                const focusArea = () => focusOnMapArea(item.dataset.focusArea);
                item.addEventListener('click', focusArea);
                item.addEventListener('keydown', event => activateWithKeyboard(event, focusArea));
            });

            document.getElementById('commuteOrigin')?.addEventListener('change', updateCommuteCost);
            document.querySelector('[data-action="toggle-commercial-flux"]')?.addEventListener('click', toggleCommercialFlux);
            document.querySelector('[data-action="toggle-metropolitan-limit-edit"]')?.addEventListener('click', toggleMetropolitanLimitEditing);
            document.querySelector('[data-action="open-report"]')?.addEventListener('click', openReportModal);
            document.querySelectorAll('[data-action="close-report"]').forEach(button => button.addEventListener('click', closeReportModal));
            document.querySelector('[data-action="print-report"]')?.addEventListener('click', printReport);

            document.getElementById('reportModal')?.addEventListener('click', event => {
                if (event.target.id === 'reportModal') {
                    closeReportModal();
                }
            });

            document.addEventListener('keydown', event => {
                if (event.key === 'Escape' && document.getElementById('reportModal')?.classList.contains('active')) {
                    closeReportModal();
                }
            });
        }

        // Initial setup calls
        initEventListeners();
        updateMetropolitanLimitEditState();
        initChart();
        updateSimulationDisplay();
        loadCustomZonesFromLocalStorage();
        L.control.zoom({ position: 'bottomright' }).addTo(map);
// --- NAV10 LAB ENHANCEMENTS: themes, base maps, Cantel, data provenance, GeoJSON ---
(function initNav10LabEnhancements() {
    const STORAGE = {
        theme: 'nav10_ui_theme',
        baseMap: 'nav10_base_map'
    };

    const DATA_STATUS = {
        OBSERVADO: { label: 'Observado', className: 'observado' },
        OFICIAL: { label: 'Oficial', className: 'oficial' },
        ESTIMADO: { label: 'Estimado', className: 'estimado' },
        SIMULADO: { label: 'Simulado', className: 'simulado' },
        CAMPO: { label: 'Campo', className: 'campo' }
    };

    const TERRITORIAL_TYPOLOGY = {
        consolidatedCore: { label: 'Núcleo urbano consolidado', color: '#ff4d4d', sourceType: 'SIMULADO' },
        residentialExpansion: { label: 'Expansión residencial', color: '#a55eea', sourceType: 'SIMULADO' },
        economicExpansion: { label: 'Expansión comercial/económica', color: '#ff9f43', sourceType: 'SIMULADO' },
        physicalConurbation: { label: 'Conurbación física', color: '#f1c40f', sourceType: 'SIMULADO' },
        functionalIntegration: { label: 'Integración funcional metropolitana', color: '#00f2fe', sourceType: 'CAMPO' },
        emergingCorridor: { label: 'Corredor emergente', color: '#2ecc71', sourceType: 'CAMPO' },
        ruralArea: { label: 'Área rural', color: '#7bed9f', sourceType: 'ESTIMADO' },
        protectedArea: { label: 'Área de protección o restricción', color: '#70a1ff', sourceType: 'OFICIAL' },
        researcherArea: { label: 'Área definida por investigador', color: '#00f2fe', sourceType: 'CAMPO' }
    };

    const CANTEL_COMMUNITIES = [
        { id: 'cantel-cabecera', name: 'Cabecera municipal de Cantel', coords: [14.8125, -91.4562], type: 'functionalIntegration' },
        { id: 'urbina', name: 'Urbina', coords: [14.8337, -91.4765], type: 'emergingCorridor' },
        { id: 'chirijquiac', name: 'Chirijquiac', coords: [14.8235, -91.4838], type: 'emergingCorridor' },
        { id: 'xecam', name: 'Xecam', coords: [14.7976, -91.4684], type: 'emergingCorridor' },
        { id: 'la-estancia', name: 'La Estancia', coords: [14.8044, -91.4892], type: 'emergingCorridor' },
        { id: 'pasac-i', name: 'Pasac I', coords: [14.7888, -91.4495], type: 'ruralArea' }
    ];

    const CANTEL_CORRIDORS = [
        { id: 'xela-urbina-chirijquiac', name: 'Quetzaltenango -> Urbina -> Chirijquiac', points: [[14.8550, -91.5050], [14.8337, -91.4765], [14.8235, -91.4838]], type: 'emergingCorridor', note: 'Corredor territorial en estudio; no equivale por sí solo a conurbación física demostrada.' },
        { id: 'cantel-cito-zarco', name: 'Cantel -> conexión CITO/Zarco', points: [[14.8125, -91.4562], [14.8030, -91.4380], [14.7940, -91.4250]], type: 'functionalIntegration', note: 'Integración funcional hipotética para investigación de movilidad.' },
        { id: 'estancia-xecam-regional', name: 'La Estancia -> Xecam -> conexión regional', points: [[14.8044, -91.4892], [14.7976, -91.4684], [14.7900, -91.4380]], type: 'emergingCorridor', note: 'Corredor emergente sujeto a verificación de campo.' },
        { id: 'cabecera-cantel-xela', name: 'Cabecera Cantel -> Quetzaltenango', points: [[14.8125, -91.4562], [14.8350, -91.4750], [14.8550, -91.5050]], type: 'functionalIntegration', note: 'Movilidad cotidiana en estudio; no implica continuidad urbana física automática.' }
    ];

    Object.assign(mapTiles, {
        light: L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            maxNativeZoom: 20,
            maxZoom: 22,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        }),
        satelliteLabels: L.layerGroup([
            L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                maxNativeZoom: 19,
                maxZoom: 22,
                attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community'
            }),
            L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
                maxNativeZoom: 19,
                maxZoom: 22,
                attribution: 'Labels &copy; Esri'
            })
        ]),
        terrain: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
            maxNativeZoom: 17,
            maxZoom: 22,
            attribution: 'Map data &copy; OpenStreetMap contributors, SRTM | Map style &copy; OpenTopoMap'
        })
    });

    const BASE_MAP_OPTIONS = [
        { id: 'light', label: 'Claro' },
        { id: 'dark', label: 'Oscuro' },
        { id: 'osm', label: 'OSM' },
        { id: 'streets', label: 'Calles detalladas' },
        { id: 'sat', label: 'Satelital' },
        { id: 'satelliteLabels', label: 'Sat. + etiquetas' },
        { id: 'terrain', label: 'Terreno' }
    ];

    function showUserNotice(message) {
        const notice = document.createElement('div');
        notice.className = 'dependency-error';
        notice.textContent = message;
        document.body.appendChild(notice);
        setTimeout(() => notice.remove(), 4200);
    }

    function updateBaseMapButtons(style) {
        document.querySelectorAll('[data-map-style], [data-base-map]').forEach(btn => {
            const value = btn.dataset.baseMap || btn.dataset.mapStyle;
            btn.classList.toggle('active', value === style);
            btn.setAttribute('aria-pressed', String(value === style));
        });
    }

    window.switchMapStyle = function enhancedSwitchMapStyle(style) {
        if (!mapTiles[style]) {
            showUserNotice('Mapa base no disponible. Se mantiene el mapa anterior.');
            return;
        }
        try {
            if (mapTiles[activeMapStyle] && map.hasLayer(mapTiles[activeMapStyle])) {
                map.removeLayer(mapTiles[activeMapStyle]);
            }
            activeMapStyle = style;
            mapTiles[style].addTo(map);
            localStorage.setItem(STORAGE.baseMap, style);
            updateBaseMapButtons(style);
        } catch (err) {
            console.error('No fue posible cambiar el mapa base', err);
            showUserNotice('No fue posible cargar el mapa seleccionado. Se mantiene el mapa anterior.');
        }
    };

    function setTheme(mode) {
        const resolved = mode === 'system'
            ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
            : mode;
        document.documentElement.dataset.theme = resolved;
        document.body.dataset.theme = resolved;
        document.documentElement.dataset.themePreference = mode;
        localStorage.setItem(STORAGE.theme, mode);
        document.querySelectorAll('[data-theme-choice]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.themeChoice === mode);
            btn.setAttribute('aria-pressed', String(btn.dataset.themeChoice === mode));
        });
        if (expansionChart) {
            const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim() || '#a7a2ba';
            expansionChart.options.scales.x.ticks.color = textColor;
            expansionChart.options.scales.y.ticks.color = textColor;
            expansionChart.update('none');
        }
    }

    function statusBadge(status) {
        const meta = DATA_STATUS[status] || DATA_STATUS.SIMULADO;
        return `<span class="data-badge ${meta.className}">${meta.label}</span>`;
    }

    function buildLabControls() {
        const sidebar = document.querySelector('.sidebar-left');
        if (!sidebar || document.getElementById('nav10-lab-controls')) return;

        const section = document.createElement('div');
        section.id = 'nav10-lab-controls';
        section.className = 'lab-control-section';
        section.innerHTML = `
            <div class="lab-control-title"><span>Apariencia</span>${statusBadge('SIMULADO')}</div>
            <div class="lab-segmented" role="group" aria-label="Apariencia de interfaz">
                <button type="button" data-theme-choice="light">Claro</button>
                <button type="button" data-theme-choice="dark">Oscuro</button>
                <button type="button" data-theme-choice="system">Sistema</button>
            </div>
            <div class="lab-control-title" style="margin-top:12px;"><span>Mapa base</span></div>
            <div class="lab-segmented wrap" role="group" aria-label="Mapa base">
                ${BASE_MAP_OPTIONS.map(item => `<button type="button" data-base-map="${item.id}">${item.label}</button>`).join('')}
            </div>
            <div class="nav10-panel-actions">
                <button type="button" class="lab-tool-btn" data-action="toggle-layer-panel">Panel de capas</button>
                <button type="button" class="lab-tool-btn" data-action="presentation-mode">Presentación</button>
            </div>
            <div class="method-note">Indicadores de crecimiento, suelo, costos y escenarios actuales: <strong>SIMULADOS</strong> hasta documentar fuente oficial o levantamiento de campo.</div>
        `;
        const firstDivider = sidebar.querySelector('.divider');
        sidebar.insertBefore(section, firstDivider ? firstDivider.nextSibling : sidebar.firstChild);
        section.querySelectorAll('[data-theme-choice]').forEach(btn => btn.addEventListener('click', () => setTheme(btn.dataset.themeChoice)));
        section.querySelectorAll('[data-base-map]').forEach(btn => btn.addEventListener('click', () => window.switchMapStyle(btn.dataset.baseMap)));
        section.querySelector('[data-action="toggle-layer-panel"]').addEventListener('click', () => document.getElementById('nav10-layer-panel')?.classList.toggle('active'));
        section.querySelector('[data-action="presentation-mode"]').addEventListener('click', togglePresentationMode);
    }

    function buildFloatingLayerPanel() {
        if (document.getElementById('nav10-layer-panel')) return;
        const panel = document.createElement('section');
        panel.id = 'nav10-layer-panel';
        panel.className = 'nav10-floating-panel';
        panel.setAttribute('aria-label', 'Panel de capas NAV10');
        panel.innerHTML = `
            <div class="lab-control-title"><span>Panel de capas</span><button type="button" class="lab-tool-btn" data-action="close-layer-panel" style="max-width:90px;">Cerrar</button></div>
            <div class="layer-grid">
                <label class="layer-toggle">Cantel y comunidades <input type="checkbox" data-layer-toggle="cantel" checked></label>
                <label class="layer-toggle">Corredores Cantel <input type="checkbox" data-layer-toggle="cantelCorridors" checked></label>
                <label class="layer-toggle">Crecimiento simulado <input type="checkbox" data-layer-toggle="growth" checked></label>
                <label class="layer-toggle">Flujos económicos <input type="checkbox" data-layer-toggle="flows"></label>
                <label class="layer-toggle">Zonas editables <input type="checkbox" data-layer-toggle="editable" checked></label>
                <label class="layer-toggle">Valor del suelo <input type="checkbox" data-layer-toggle="landValue"></label>
                <label class="layer-toggle">Equipos de campo <input type="checkbox" data-layer-toggle="fieldTeams" checked></label>
            </div>
            <div class="nav10-panel-actions">
                <button type="button" class="lab-tool-btn" data-action="export-geojson">Exportar GeoJSON</button>
                <button type="button" class="lab-tool-btn" data-action="import-geojson">Importar GeoJSON</button>
                <button type="button" class="lab-tool-btn" data-action="export-csv">Exportar CSV áreas</button>
            </div>
            <input type="file" id="nav10-geojson-file" accept=".geojson,.json,application/geo+json,application/json" hidden>
            <div class="method-note">Se separa conurbación física, integración funcional y corredores en estudio. La movilidad no es continuidad urbana automática.</div>
        `;
        document.body.appendChild(panel);
        panel.querySelector('[data-action="close-layer-panel"]').addEventListener('click', () => panel.classList.remove('active'));
        panel.querySelector('[data-action="export-geojson"]').addEventListener('click', exportResearchGeoJSON);
        panel.querySelector('[data-action="import-geojson"]').addEventListener('click', () => document.getElementById('nav10-geojson-file').click());
        panel.querySelector('[data-action="export-csv"]').addEventListener('click', exportAreasCSV);
        panel.querySelector('#nav10-geojson-file').addEventListener('change', importGeoJSONFile);
        panel.querySelectorAll('[data-layer-toggle]').forEach(input => input.addEventListener('change', handleLayerToggle));
    }

    const cantelGroup = L.layerGroup().addTo(map);
    const cantelCorridorGroup = L.layerGroup().addTo(map);

    function addCantelLayers() {
        CANTEL_COMMUNITIES.forEach(place => {
            const t = TERRITORIAL_TYPOLOGY[place.type];
            L.circleMarker(place.coords, {
                radius: 7,
                color: t.color,
                fillColor: t.color,
                fillOpacity: 0.72,
                weight: 2
            }).addTo(cantelGroup).bindPopup(`<b>${place.name}</b><br>${t.label}<br>${statusBadge(t.sourceType)}<br><small>Ubicación de referencia para análisis NAV10; validar con fuente oficial o campo.</small>`);
        });

        CANTEL_CORRIDORS.forEach(corridor => {
            const t = TERRITORIAL_TYPOLOGY[corridor.type];
            L.polyline(corridor.points, {
                color: t.color,
                weight: 4,
                opacity: 0.78,
                dashArray: corridor.type === 'functionalIntegration' ? '10, 8' : '4, 10'
            }).addTo(cantelCorridorGroup).bindPopup(`<b>${corridor.name}</b><br>${t.label}<br>${statusBadge(t.sourceType)}<br><small>${corridor.note}</small>`);
        });
    }

    function handleLayerToggle(event) {
        const layer = event.target.dataset.layerToggle;
        const checked = event.target.checked;
        const mapLayer = {
            cantel: cantelGroup,
            cantelCorridors: cantelCorridorGroup,
            growth: urbanGrowthGroup,
            flows: flowGroup,
            editable: editableGroup,
            landValue: landValueOverlayGroup,
            fieldTeams: window.nav10FieldTeamsGroup
        }[layer];
        if (!mapLayer) return;
        if (checked) {
            map.addLayer(mapLayer);
            if (layer === 'flows' && !flowsActive) toggleCommercialFlux();
            if (layer === 'landValue' && !landValueActive) toggleLandValueLayer();
        } else {
            map.removeLayer(mapLayer);
            if (layer === 'flows') flowsActive = false;
            if (layer === 'landValue') landValueActive = false;
        }
    }

    function enhanceLegendAndMetadata() {
        const subtitle = document.querySelector('.sidebar-right .panel-subtitle');
        if (subtitle && !document.querySelector('.nav10-badge-row')) {
            subtitle.insertAdjacentHTML('afterend', `<div class="nav10-badge-row">${statusBadge('SIMULADO')}${statusBadge('ESTIMADO')}${statusBadge('CAMPO')}</div>`);
        }
        const legend = document.querySelector('.legend-list');
        if (legend && !legend.querySelector('[data-focus-area="cantel"]')) {
            legend.insertAdjacentHTML('beforeend', `
                <li class="legend-item" data-focus-area="cantel" role="button" tabindex="0">
                    <div class="legend-color" style="color:#2ecc71; background:#2ecc71;"></div>
                    <div style="flex:1;">
                        <div style="font-weight:600;">Cantel: integración funcional</div>
                        <div style="font-size:0.7rem; color:var(--text-muted);">Corredores territoriales en estudio</div>
                    </div>
                </li>
            `);
            const item = legend.querySelector('[data-focus-area="cantel"]');
            const focus = () => map.fitBounds([[14.7888, -91.5050], [14.8550, -91.4250]], { padding: [34, 34] });
            item.addEventListener('click', focus);
            item.addEventListener('keydown', event => activateWithKeyboard(event, focus));
        }
        const zones = document.querySelector('.zones-list-container');
        if (zones && !document.getElementById('nav10-typology-key')) {
            zones.insertAdjacentHTML('afterend', `
                <div class="lab-control-section" id="nav10-typology-key">
                    <div class="lab-control-title"><span>Tipología territorial</span></div>
                    <div class="typology-key">
                        ${Object.values(TERRITORIAL_TYPOLOGY).map(t => `<div class="typology-item" style="color:${t.color}"><span class="typology-symbol"></span><span>${t.label}</span>${statusBadge(t.sourceType)}</div>`).join('')}
                    </div>
                </div>
            `);
        }
    }

    function enhanceMobilityCalculator() {
        const select = document.getElementById('commuteOrigin');
        if (select && !select.querySelector('option[value="cantel"]')) {
            select.insertAdjacentHTML('beforeend', '<option value="cantel">Cantel (Integración funcional)</option>');
            commuteConfig.cantel = { dist: 11.4, timeBase: 24, costBase: 19, status: 'SIMULADO', methodology: 'Parámetro preliminar; reemplazar con observación de campo.' };
        }
        const box = select?.closest('.legend-section');
        if (box && !box.querySelector('.method-note')) {
            box.insertAdjacentHTML('beforeend', '<div class="method-note"><strong>CGM preliminar:</strong> combustible/tarifa + valor del tiempo + otros costos. Coeficientes actuales simulados.</div>');
        }
    }

    function exportResearchGeoJSON() {
        const features = [];
        function polygonFeature(id, name, layer, sourceType, extra = {}) {
            const coords = layer.getLatLngs()[0].map(ll => [Number(ll.lng.toFixed(6)), Number(ll.lat.toFixed(6))]);
            if (coords.length && (coords[0][0] !== coords[coords.length - 1][0] || coords[0][1] !== coords[coords.length - 1][1])) coords.push(coords[0]);
            return { type: 'Feature', properties: { id, name, sourceType, ...extra }, geometry: { type: 'Polygon', coordinates: [coords] } };
        }
        features.push(polygonFeature('xela-core', 'Núcleo Xela: saturación urbana', coreZonePolygon, 'SIMULADO', { category: 'Núcleo urbano consolidado' }));
        features.push(polygonFeature('metropolitan-limit-2030', 'Límite metropolitano 2030', conurbationPolygon, 'SIMULADO', { category: 'Conurbación física proyectada' }));
        Object.entries(drawnZonesList).forEach(([id, item]) => {
            if (item.isPoint) {
                const ll = item.layer.getLatLng();
                features.push({ type: 'Feature', properties: { id, name: item.name, sourceType: 'CAMPO', category: 'Punto de campo' }, geometry: { type: 'Point', coordinates: [ll.lng, ll.lat] } });
            } else {
                features.push(polygonFeature(id, item.name, item.layer, 'CAMPO', { category: 'Área definida por investigador', area: item.area }));
            }
        });
        CANTEL_COMMUNITIES.forEach(place => features.push({ type: 'Feature', properties: { id: place.id, name: place.name, sourceType: 'CAMPO', category: TERRITORIAL_TYPOLOGY[place.type].label }, geometry: { type: 'Point', coordinates: [place.coords[1], place.coords[0]] } }));
        CANTEL_CORRIDORS.forEach(c => features.push({ type: 'Feature', properties: { id: c.id, name: c.name, sourceType: 'CAMPO', category: TERRITORIAL_TYPOLOGY[c.type].label, note: c.note }, geometry: { type: 'LineString', coordinates: c.points.map(p => [p[1], p[0]]) } }));
        downloadText('nav10_investigacion.geojson', JSON.stringify({ type: 'FeatureCollection', name: 'NAV10 Laboratorio Territorial', generatedAt: new Date().toISOString(), features }, null, 2), 'application/geo+json;charset=utf-8');
    }

    function importGeoJSONFile(event) {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const geojson = JSON.parse(reader.result);
                const layer = L.geoJSON(geojson, {
                    style: { color: '#00f2fe', weight: 2.5, fillOpacity: 0.14 },
                    pointToLayer: (_, latlng) => L.circleMarker(latlng, { radius: 7, color: '#00f2fe', fillColor: '#00f2fe', fillOpacity: 0.8 }),
                    onEachFeature: (feature, lyr) => {
                        const name = feature.properties?.name || feature.properties?.nombre || 'GeoJSON importado';
                        lyr.bindPopup(`<b>${nav10EscapeHtml(name)}</b><br>${statusBadge(nav10EscapeHtml(feature.properties?.sourceType || 'CAMPO'))}`);
                    }
                }).addTo(editableGroup);
                map.fitBounds(layer.getBounds(), { padding: [30, 30] });
                showUserNotice('GeoJSON importado como capa de investigación.');
            } catch (err) {
                console.error('GeoJSON inválido', err);
                showUserNotice('No fue posible importar el GeoJSON. Revise que sea válido.');
            } finally {
                event.target.value = '';
            }
        };
        reader.readAsText(file, 'utf-8');
    }

    function exportAreasCSV() {
        const rows = [['id','nombre','tipo','condicion_dato','area_o_descripcion']];
        rows.push(['xela-core','Núcleo Xela','Núcleo urbano consolidado','SIMULADO','Zona precargada']);
        rows.push(['metropolitan-limit-2030','Límite metropolitano 2030','Conurbación física proyectada','SIMULADO','Geometría editable']);
        Object.entries(drawnZonesList).forEach(([id, item]) => rows.push([id, item.name, item.isPoint ? 'Punto de campo' : 'Área definida por investigador', 'CAMPO', item.area]));
        CANTEL_COMMUNITIES.forEach(p => rows.push([p.id, p.name, TERRITORIAL_TYPOLOGY[p.type].label, TERRITORIAL_TYPOLOGY[p.type].sourceType, 'Punto de referencia territorial']));
        const csv = rows.map(row => row.map(nav10SafeCsvCell).join(',')).join('\n');
        downloadText('nav10_areas.csv', '\ufeff' + csv, 'text/csv;charset=utf-8');
    }

    function downloadText(filename, content, mime) {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }

    function togglePresentationMode() {
        document.body.classList.toggle('presentation-mode');
        const active = document.body.classList.contains('presentation-mode');
        document.querySelector('.sidebar-left').style.display = active ? 'none' : '';
        document.querySelector('.sidebar-right').style.display = active ? 'none' : '';
        document.querySelector('header').style.opacity = active ? '0.18' : '';
        document.getElementById('nav10-layer-panel')?.classList.remove('active');
        setTimeout(() => map.invalidateSize(), 100);
    }

    function enhanceReportMethodology() {
        const signatures = document.querySelector('.report-signatures');
        if (signatures && !document.getElementById('nav10-report-method-warning')) {
            signatures.insertAdjacentHTML('beforebegin', `
                <div id="nav10-report-method-warning" class="report-section-title">4. Condición de los datos y limitaciones</div>
                <p style="font-size:0.85rem; margin-top:8px;"><strong>Advertencia metodológica:</strong> Los escenarios simulados constituyen ejercicios analíticos y no deben interpretarse automáticamente como predicciones o mediciones observadas. Las capas de Cantel y corredores se presentan como estructura de investigación y deben validarse con fuentes oficiales o levantamiento de campo.</p>
            `);
        }
    }

    window.matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', () => {
        if ((localStorage.getItem(STORAGE.theme) || 'dark') === 'system') setTheme('system');
    });

    buildLabControls();
    buildFloatingLayerPanel();
    addCantelLayers();
    enhanceLegendAndMetadata();
    enhanceMobilityCalculator();
    enhanceReportMethodology();
    setTheme(localStorage.getItem(STORAGE.theme) || 'dark');
    window.switchMapStyle(localStorage.getItem(STORAGE.baseMap) || activeMapStyle || 'dark');
    updateBaseMapButtons(activeMapStyle);
})();

// --- NAV10 TERRITORIAL GEOMETRY EDITOR: move, duplicate, lock, restore, version ---
(function initNav10TerritorialGeometryEditor() {
    if (window.__nav10GeometryEditorReady || !window.L || typeof map === 'undefined') return;
    window.__nav10GeometryEditorReady = true;

    const STORAGE_KEY = 'nav10_geometry_editor_state_v1';
    let editorMode = 'select';
    let selectedLayer = null;
    let dragState = null;
    const registry = new Map();

    function loadState() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
        catch (err) { console.error('No se pudo leer estado de geometrías NAV10', err); return {}; }
    }

    function saveState(state) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function getLayerId(layer) {
        if (!layer.__nav10EditorId) layer.__nav10EditorId = `nav10-layer-${L.stamp(layer)}`;
        return layer.__nav10EditorId;
    }

    function cloneLatLngs(latlngs) {
        if (!Array.isArray(latlngs)) return latlngs;
        return latlngs.map(item => Array.isArray(item) ? cloneLatLngs(item) : { lat: item.lat, lng: item.lng });
    }

    function toLeafletLatLngs(serialized) {
        if (!Array.isArray(serialized)) return serialized;
        return serialized.map(item => Array.isArray(item) ? toLeafletLatLngs(item) : L.latLng(item.lat, item.lng));
    }

    function offsetLatLngs(latlngs, dLat, dLng) {
        if (!Array.isArray(latlngs)) return latlngs;
        return latlngs.map(item => Array.isArray(item) ? offsetLatLngs(item, dLat, dLng) : L.latLng(item.lat + dLat, item.lng + dLng));
    }

    function isEditableVector(layer) {
        return layer instanceof L.Polyline || layer instanceof L.Polygon || layer instanceof L.Rectangle;
    }

    function layerName(layer) {
        const content = layer.getPopup?.()?.getContent?.();
        if (typeof content === 'string') {
            const match = content.match(/<b>(.*?)<\/b>/i);
            if (match) return match[1].replace(/<[^>]+>/g, '').trim();
        }
        return layer.__nav10EditorName || `Geometría ${getLayerId(layer).replace('nav10-layer-', '')}`;
    }

    function ensureRegistered(layer) {
        if (!isEditableVector(layer)) return null;
        const id = getLayerId(layer);
        if (!registry.has(id)) {
            const original = cloneLatLngs(layer.getLatLngs());
            registry.set(id, { id, layer, original, locked: false, versions: [] });
            layer.__nav10EditorOriginal = original;
            layer.on('click', event => {
                if (editorMode === 'move' || editorMode === 'select') {
                    L.DomEvent.stopPropagation(event);
                    selectLayer(layer);
                }
            });
            layer.on('mousedown', event => startLayerDrag(layer, event));
        }
        return registry.get(id);
    }

    function scanLayers() {
        map.eachLayer(layer => ensureRegistered(layer));
    }

    const originalAddLayer = map.addLayer.bind(map);
    map.addLayer = function patchedAddLayer(layer) {
        const result = originalAddLayer(layer);
        ensureRegistered(layer);
        return result;
    };

    function selectLayer(layer) {
        if (!isEditableVector(layer)) return;
        ensureRegistered(layer);
        if (selectedLayer?.setStyle) selectedLayer.setStyle({ className: selectedLayer.__nav10PreviousClassName || '' });
        selectedLayer = layer;
        selectedLayer.__nav10PreviousClassName = selectedLayer.options?.className || '';
        if (selectedLayer.setStyle) selectedLayer.setStyle({ className: `${selectedLayer.__nav10PreviousClassName} nav10-selected-geometry`.trim() });
        updateEditorStatus(`Seleccionado: ${layerName(layer)}`);
    }

    function setMode(mode) {
        editorMode = mode;
        document.body.classList.toggle('nav10-move-cursor', mode === 'move');
        document.querySelectorAll('[data-geometry-tool]').forEach(btn => btn.classList.toggle('active', btn.dataset.geometryTool === mode));
        updateEditorStatus(mode === 'move' ? 'Modo mover activo: seleccione una línea o polígono y arrástrelo completo.' : 'Modo selección activo.');
    }

    function startLayerDrag(layer, event) {
        if (editorMode !== 'move') return;
        const meta = ensureRegistered(layer);
        if (!meta || meta.locked) {
            updateEditorStatus('La geometría está bloqueada. Desbloquéela antes de moverla.');
            return;
        }
        selectLayer(layer);
        map.dragging.disable();
        dragState = { layer, lastLatLng: event.latlng };
        L.DomEvent.stopPropagation(event);
        L.DomEvent.preventDefault(event);
    }

    map.on('mousemove', event => {
        if (!dragState) return;
        const dLat = event.latlng.lat - dragState.lastLatLng.lat;
        const dLng = event.latlng.lng - dragState.lastLatLng.lng;
        dragState.layer.setLatLngs(offsetLatLngs(dragState.layer.getLatLngs(), dLat, dLng));
        dragState.lastLatLng = event.latlng;
    });

    map.on('mouseup', () => {
        if (!dragState) return;
        const layer = dragState.layer;
        dragState = null;
        map.dragging.enable();
        saveLayerVersion(layer, 'Movimiento manual de geometría completa');
        persistGeometry(layer);
        updateEditorStatus(`Movimiento guardado: ${layerName(layer)}`);
    });

    function saveLayerVersion(layer, action) {
        const meta = ensureRegistered(layer);
        if (!meta) return;
        meta.versions.push({ version: meta.versions.length + 1, date: new Date().toISOString(), action, geometry: cloneLatLngs(layer.getLatLngs()) });
        persistGeometry(layer);
    }

    function persistGeometry(layer) {
        const state = loadState();
        const id = getLayerId(layer);
        const meta = ensureRegistered(layer);
        state[id] = {
            id,
            name: layerName(layer),
            geometry_original: meta.original,
            geometry_actual: cloneLatLngs(layer.getLatLngs()),
            locked: meta.locked,
            versions: meta.versions,
            fecha: new Date().toISOString(),
            autor_modificacion: 'investigador NAV10',
            estado: 'modificado'
        };
        saveState(state);
        if (typeof saveCustomZonesToLocalStorage === 'function') saveCustomZonesToLocalStorage();
    }

    function restorePersistedGeometries() {
        const state = loadState();
        scanLayers();
        registry.forEach(meta => {
            const saved = state[meta.id];
            if (!saved) return;
            meta.locked = !!saved.locked;
            meta.versions = Array.isArray(saved.versions) ? saved.versions : [];
            if (saved.geometry_actual) meta.layer.setLatLngs(toLeafletLatLngs(saved.geometry_actual));
            if (meta.locked && meta.layer.setStyle) meta.layer.setStyle({ className: `${meta.layer.options?.className || ''} nav10-locked-geometry`.trim() });
        });
    }

    function duplicateSelected() {
        if (!selectedLayer) return updateEditorStatus('Seleccione una línea o polígono antes de duplicar.');
        const shifted = offsetLatLngs(selectedLayer.getLatLngs(), 0.002, 0.002);
        const options = { ...(selectedLayer.options || {}), color: selectedLayer.options?.color || '#00f2fe', fillOpacity: selectedLayer.options?.fillOpacity ?? 0.12 };
        const copy = selectedLayer instanceof L.Polygon ? L.polygon(shifted, options) : L.polyline(shifted, options);
        copy.__nav10EditorName = `${layerName(selectedLayer)} (copia)`;
        copy.addTo(editableGroup || map).bindPopup(`<b>${copy.__nav10EditorName}</b><br>Duplicado editable de investigación de campo.`);
        ensureRegistered(copy);
        selectLayer(copy);
        saveLayerVersion(copy, 'Duplicación de geometría');
        updateEditorStatus(`Duplicado creado: ${copy.__nav10EditorName}`);
    }

    function deleteSelected() {
        if (!selectedLayer) return updateEditorStatus('Seleccione una geometría antes de eliminar.');
        const id = getLayerId(selectedLayer);
        const name = layerName(selectedLayer);
        map.removeLayer(selectedLayer);
        try { editableGroup?.removeLayer(selectedLayer); } catch (ignored) {}
        const state = loadState();
        state[id] = { ...(state[id] || {}), id, name, estado: 'eliminado', fecha: new Date().toISOString() };
        saveState(state);
        registry.delete(id);
        selectedLayer = null;
        updateEditorStatus('Geometría eliminada del mapa y registrada como eliminada.');
    }

    function toggleLockSelected() {
        if (!selectedLayer) return updateEditorStatus('Seleccione una geometría antes de bloquear.');
        const meta = ensureRegistered(selectedLayer);
        meta.locked = !meta.locked;
        if (selectedLayer.setStyle) selectedLayer.setStyle({ className: `${selectedLayer.options?.className || ''} ${meta.locked ? 'nav10-locked-geometry' : ''}`.trim() });
        persistGeometry(selectedLayer);
        updateEditorStatus(meta.locked ? 'Geometría bloqueada.' : 'Geometría desbloqueada.');
    }

    function restoreSelectedOriginal() {
        if (!selectedLayer) return updateEditorStatus('Seleccione una geometría antes de restaurar.');
        const meta = ensureRegistered(selectedLayer);
        selectedLayer.setLatLngs(toLeafletLatLngs(meta.original));
        saveLayerVersion(selectedLayer, 'Restauración de geometría original');
        persistGeometry(selectedLayer);
        updateEditorStatus(`Geometría original restaurada: ${layerName(selectedLayer)}`);
    }

    function editVerticesSelected() {
        if (!selectedLayer) return updateEditorStatus('Seleccione una geometría antes de editar vértices.');
        if (!selectedLayer.editing) return updateEditorStatus('Esta geometría no expone edición de vértices con Leaflet Draw.');
        const enabled = selectedLayer.editing.enabled?.();
        if (enabled) {
            selectedLayer.editing.disable();
            saveLayerVersion(selectedLayer, 'Edición de vértices guardada');
            persistGeometry(selectedLayer);
            updateEditorStatus('Edición de vértices guardada.');
        } else {
            selectedLayer.editing.enable();
            updateEditorStatus('Edición de vértices activa. Pulse nuevamente para guardar.');
        }
    }

    function updateEditorStatus(message) {
        const status = document.getElementById('nav10-geometry-editor-status');
        if (status) status.textContent = message;
    }

    function buildEditorUi() {
        const sidebar = document.querySelector('.sidebar-left');
        if (!sidebar || document.getElementById('nav10-geometry-editor')) return;
        const section = document.createElement('div');
        section.id = 'nav10-geometry-editor';
        section.className = 'nav10-editor-section';
        section.innerHTML = `
            <div class="lab-control-title"><span>Editor territorial</span><span class="data-badge campo">Campo</span></div>
            <div class="nav10-editor-grid">
                <button type="button" class="lab-tool-btn active" data-geometry-tool="select">Seleccionar</button>
                <button type="button" class="lab-tool-btn" data-geometry-tool="move">Mover área/línea</button>
                <button type="button" class="lab-tool-btn" data-geometry-action="vertices">Editar vértices</button>
                <button type="button" class="lab-tool-btn" data-geometry-action="duplicate">Duplicar</button>
                <button type="button" class="lab-tool-btn" data-geometry-action="lock">Bloquear</button>
                <button type="button" class="lab-tool-btn" data-geometry-action="restore">Restaurar original</button>
                <button type="button" class="lab-tool-btn" data-geometry-action="version">Guardar versión</button>
                <button type="button" class="lab-tool-btn" data-geometry-action="delete">Eliminar</button>
            </div>
            <div class="nav10-editor-status" id="nav10-geometry-editor-status">Seleccione una línea o polígono para editarlo.</div>
        `;
        const anchor = document.getElementById('nav10-lab-controls') || sidebar.querySelector('.player-container');
        if (anchor?.nextSibling) sidebar.insertBefore(section, anchor.nextSibling); else sidebar.appendChild(section);
        section.querySelectorAll('[data-geometry-tool]').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.geometryTool)));
        section.querySelector('[data-geometry-action="vertices"]').addEventListener('click', editVerticesSelected);
        section.querySelector('[data-geometry-action="duplicate"]').addEventListener('click', duplicateSelected);
        section.querySelector('[data-geometry-action="delete"]').addEventListener('click', deleteSelected);
        section.querySelector('[data-geometry-action="lock"]').addEventListener('click', toggleLockSelected);
        section.querySelector('[data-geometry-action="restore"]').addEventListener('click', restoreSelectedOriginal);
        section.querySelector('[data-geometry-action="version"]').addEventListener('click', () => {
            if (!selectedLayer) return updateEditorStatus('Seleccione una geometría antes de guardar versión.');
            saveLayerVersion(selectedLayer, 'Versión guardada manualmente');
            updateEditorStatus(`Versión guardada: ${layerName(selectedLayer)}`);
        });
    }

    map.on('layeradd', event => ensureRegistered(event.layer));
    buildEditorUi();
    setTimeout(() => { scanLayers(); restorePersistedGeometries(); }, 800);
})();

// --- NAV10 FIELD TEAMS: survey team planning and progress ---
(function initNav10FieldTeams() {
    if (window.__nav10FieldTeamsReady || !window.L || typeof map === 'undefined') return;
    window.__nav10FieldTeamsReady = true;

    const STORAGE_KEY = 'nav10_field_teams_v1';
    const DEFAULT_COLORS = ['#00f2fe', '#a55eea', '#2ecc71', '#f1c40f', '#ff6b6b', '#3498db'];
    const fieldTeamsGroup = L.layerGroup().addTo(map);
    window.nav10FieldTeamsGroup = fieldTeamsGroup;

    let teams = loadTeams();
    let placingTeamPoint = false;

    function loadTeams() {
        try {
            const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function saveTeams() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    }

    function numberValue(id, fallback = 0) {
        const raw = document.getElementById(id)?.value;
        const value = Number(raw);
        return Number.isFinite(value) ? value : fallback;
    }

    function textValue(id, fallback = '') {
        return document.getElementById(id)?.value?.trim() || fallback;
    }

    function colorForIndex(index) {
        return DEFAULT_COLORS[index % DEFAULT_COLORS.length];
    }

    function teamProgress(team) {
        const target = Number(team.target) || 0;
        const done = Number(team.completed) || 0;
        if (!target) return 0;
        return Math.max(0, Math.min(100, Math.round((done / target) * 100)));
    }

    function updateStatus(message) {
        const status = document.getElementById('nav10-field-team-status');
        if (status) status.textContent = message;
    }

    function buildFieldTeamUi() {
        const sidebar = document.querySelector('.sidebar-left');
        if (!sidebar || document.getElementById('nav10-field-teams')) return;

        const section = document.createElement('div');
        section.id = 'nav10-field-teams';
        section.className = 'nav10-field-section';
        section.innerHTML = `
            <div class="lab-control-title"><span>Equipos de campo</span><span class="data-badge campo">Campo</span></div>
            <div class="nav10-field-form">
                <input id="field-team-name" type="text" placeholder="Nombre del equipo">
                <input id="field-team-lead" type="text" placeholder="Responsable">
                <div class="nav10-field-row">
                    <input id="field-team-members" type="number" min="1" value="4" title="Encuestadores">
                    <input id="field-team-target" type="number" min="0" value="25" title="Meta">
                    <input id="field-team-completed" type="number" min="0" value="0" title="Completadas">
                </div>
                <div class="nav10-field-row">
                    <select id="field-team-status">
                        <option value="Planificado">Planificado</option>
                        <option value="En campo">En campo</option>
                        <option value="Completo">Completo</option>
                        <option value="Incidencia">Incidencia</option>
                    </select>
                    <input id="field-team-radius" type="number" min="50" step="50" value="450" title="Radio zona m">
                </div>
                <textarea id="field-team-notes" rows="2" placeholder="Observaciones"></textarea>
                <div class="nav10-panel-actions">
                    <button type="button" class="lab-tool-btn" data-field-team-action="place">Ubicar en mapa</button>
                    <button type="button" class="lab-tool-btn" data-field-team-action="add">Crear equipo</button>
                    <button type="button" class="lab-tool-btn" data-field-team-action="export-csv">CSV</button>
                    <button type="button" class="lab-tool-btn" data-field-team-action="export-geojson">GeoJSON</button>
                </div>
            </div>
            <div class="nav10-editor-status" id="nav10-field-team-status">Datos guardados solo localmente en este navegador (localStorage). Pulse "Ubicar en mapa" y haga clic sobre el territorio.</div>
            <div class="nav10-field-list" id="nav10-field-team-list"></div>
        `;

        const anchor = document.getElementById('nav10-geometry-editor') || document.getElementById('nav10-lab-controls') || sidebar.querySelector('.player-container');
        if (anchor?.nextSibling) sidebar.insertBefore(section, anchor.nextSibling); else sidebar.appendChild(section);

        section.querySelector('[data-field-team-action="place"]').addEventListener('click', startPlacingTeamPoint);
        section.querySelector('[data-field-team-action="add"]').addEventListener('click', addTeamFromForm);
        section.querySelector('[data-field-team-action="export-csv"]').addEventListener('click', exportTeamsCSV);
        section.querySelector('[data-field-team-action="export-geojson"]').addEventListener('click', exportTeamsGeoJSON);
        renderTeams();
    }

    function startPlacingTeamPoint() {
        placingTeamPoint = true;
        map.getContainer().classList.add('nav10-field-place-cursor');
        updateStatus('Haga clic en el mapa para ubicar el equipo de campo.');
    }

    map.on('click', event => {
        if (!placingTeamPoint) return;
        placingTeamPoint = false;
        map.getContainer().classList.remove('nav10-field-place-cursor');
        document.getElementById('field-team-name').dataset.lat = event.latlng.lat;
        document.getElementById('field-team-name').dataset.lng = event.latlng.lng;
        updateStatus(`Ubicacion seleccionada: ${event.latlng.lat.toFixed(5)}, ${event.latlng.lng.toFixed(5)}.`);
    });

    function addTeamFromForm() {
        const name = textValue('field-team-name', `Equipo de campo ${teams.length + 1}`);
        const lat = Number(document.getElementById('field-team-name').dataset.lat);
        const lng = Number(document.getElementById('field-team-name').dataset.lng);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            updateStatus('Primero pulse "Ubicar en mapa" y seleccione un punto.');
            return;
        }

        const team = {
            id: `field-team-${Date.now()}`,
            name,
            lead: textValue('field-team-lead', 'Sin responsable'),
            members: Math.max(1, numberValue('field-team-members', 1)),
            target: Math.max(0, numberValue('field-team-target', 0)),
            completed: Math.max(0, numberValue('field-team-completed', 0)),
            status: document.getElementById('field-team-status')?.value || 'Planificado',
            radius: Math.max(50, numberValue('field-team-radius', 450)),
            notes: textValue('field-team-notes', ''),
            color: colorForIndex(teams.length),
            lat,
            lng,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        teams.push(team);
        saveTeams();
        clearFormLocation();
        renderTeams();
        updateStatus(`${team.name} creado y guardado localmente.`);
    }

    function clearFormLocation() {
        const name = document.getElementById('field-team-name');
        if (!name) return;
        delete name.dataset.lat;
        delete name.dataset.lng;
        name.value = '';
        document.getElementById('field-team-lead').value = '';
        document.getElementById('field-team-notes').value = '';
        document.getElementById('field-team-completed').value = '0';
    }

    function renderTeams() {
        fieldTeamsGroup.clearLayers();
        teams.forEach(team => addTeamLayers(team));
        renderTeamList();
    }

    function addTeamLayers(team) {
        const latlng = [team.lat, team.lng];
        const zone = L.circle(latlng, {
            radius: Number(team.radius) || 450,
            color: team.color,
            fillColor: team.color,
            fillOpacity: 0.08,
            weight: 2,
            dashArray: '8, 8'
        }).addTo(fieldTeamsGroup);

        const marker = L.marker(latlng, {
            draggable: true,
            icon: L.divIcon({
                className: 'nav10-field-marker',
                html: `<span style="background:${nav10SafeColor(team.color)}">${escapeHtml(team.name.slice(0, 2).toUpperCase())}</span>`,
                iconSize: [34, 34],
                iconAnchor: [17, 17]
            })
        }).addTo(fieldTeamsGroup);

        marker.on('drag', event => zone.setLatLng(event.target.getLatLng()));
        marker.on('dragend', event => {
            const ll = event.target.getLatLng();
            team.lat = Number(ll.lat.toFixed(6));
            team.lng = Number(ll.lng.toFixed(6));
            team.updatedAt = new Date().toISOString();
            saveTeams();
            renderTeamList();
            updateStatus(`${team.name} movido manualmente en el mapa.`);
        });

        const popup = `
            <b>${escapeHtml(team.name)}</b><br>
            Responsable: ${escapeHtml(team.lead)}<br>
            Encuestadores: ${team.members}<br>
            Avance: ${team.completed}/${team.target} (${teamProgress(team)}%)<br>
            Estado: ${escapeHtml(team.status)}<br>
            <small>${escapeHtml(team.notes || 'Sin observaciones')}</small>
        `;
        marker.bindPopup(popup);
        zone.bindPopup(popup);
    }

    function renderTeamList() {
        const list = document.getElementById('nav10-field-team-list');
        if (!list) return;
        if (!teams.length) {
            list.innerHTML = '<div class="method-note">Aún no hay equipos de campo registrados.</div>';
            return;
        }

        list.innerHTML = teams.map(team => `
            <article class="nav10-field-card" data-team-id="${team.id}">
                <div class="nav10-field-card-head">
                    <span class="nav10-field-color" style="background:${nav10SafeColor(team.color)}"></span>
                    <strong>${escapeHtml(team.name)}</strong>
                    <span>${teamProgress(team)}%</span>
                </div>
                <div class="nav10-field-meta">${escapeHtml(team.lead)} | ${team.members} encuestadores | ${escapeHtml(team.status)}</div>
                <div class="nav10-field-progress"><span style="width:${teamProgress(team)}%; background:${nav10SafeColor(team.color)}"></span></div>
                <div class="nav10-field-actions">
                    <button type="button" data-team-action="focus">Ver</button>
                    <button type="button" data-team-action="plus">+1</button>
                    <button type="button" data-team-action="edit">Editar</button>
                    <button type="button" data-team-action="delete">Eliminar</button>
                </div>
            </article>
        `).join('');

        list.querySelectorAll('[data-team-action]').forEach(btn => {
            btn.addEventListener('click', event => {
                const card = event.target.closest('[data-team-id]');
                const team = teams.find(item => item.id === card?.dataset.teamId);
                if (!team) return;
                handleTeamAction(team, event.target.dataset.teamAction);
            });
        });
    }

    function handleTeamAction(team, action) {
        if (action === 'focus') {
            map.setView([team.lat, team.lng], Math.max(map.getZoom(), 17));
            updateStatus(`Vista centrada en ${team.name}.`);
            return;
        }
        if (action === 'plus') {
            team.completed = Math.min((Number(team.target) || team.completed + 1), (Number(team.completed) || 0) + 1);
            team.updatedAt = new Date().toISOString();
            saveTeams();
            renderTeams();
            updateStatus(`Avance actualizado: ${team.name}.`);
            return;
        }
        if (action === 'edit') {
            const completed = prompt('Encuestas completadas:', team.completed);
            if (completed === null) return;
            const target = prompt('Meta asignada:', team.target);
            if (target === null) return;
            const status = prompt('Estado:', team.status);
            if (status === null) return;
            team.completed = Math.max(0, Number(completed) || 0);
            team.target = Math.max(0, Number(target) || 0);
            team.status = status.trim() || team.status;
            team.updatedAt = new Date().toISOString();
            saveTeams();
            renderTeams();
            updateStatus(`Datos editados: ${team.name}.`);
            return;
        }
        if (action === 'delete') {
            if (!confirm(`Eliminar ${team.name}?`)) return;
            teams = teams.filter(item => item.id !== team.id);
            saveTeams();
            renderTeams();
            updateStatus(`${team.name} eliminado.`);
        }
    }

    function downloadText(filename, content, mime) {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }

    function exportTeamsCSV() {
        const rows = [['id','equipo','responsable','encuestadores','meta','completadas','avance_pct','estado','lat','lng','radio_m','observaciones','actualizado']];
        teams.forEach(team => rows.push([team.id, team.name, team.lead, team.members, team.target, team.completed, teamProgress(team), team.status, team.lat, team.lng, team.radius, team.notes, team.updatedAt]));
        const csv = rows.map(row => row.map(nav10SafeCsvCell).join(',')).join('\n');
        downloadText('nav10_equipos_campo.csv', '\ufeff' + csv, 'text/csv;charset=utf-8');
    }

    function exportTeamsGeoJSON() {
        const features = [];
        teams.forEach(team => {
            features.push({
                type: 'Feature',
                properties: {
                    id: team.id,
                    name: team.name,
                    responsable: team.lead,
                    encuestadores: team.members,
                    meta: team.target,
                    completadas: team.completed,
                    avance_pct: teamProgress(team),
                    estado: team.status,
                    radio_m: team.radius,
                    observaciones: team.notes,
                    sourceType: 'CAMPO'
                },
                geometry: { type: 'Point', coordinates: [team.lng, team.lat] }
            });
        });
        downloadText('nav10_equipos_campo.geojson', JSON.stringify({ type: 'FeatureCollection', name: 'NAV10 Equipos de Campo', generatedAt: new Date().toISOString(), features }, null, 2), 'application/geo+json;charset=utf-8');
    }

    buildFieldTeamUi();
    renderTeams();
})();
