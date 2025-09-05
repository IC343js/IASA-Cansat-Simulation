let missionStartTime = Date.now();
let temperatureData = [];
let pressureData = [];
let timeLabels = [];
        
const tempCtx = document.getElementById('temperatureChart').getContext('2d');
const pressureCtx = document.getElementById('pressureChart').getContext('2d');

const temperatureChart = new Chart(tempCtx, {
    type: 'line',
    data: {
         labels: timeLabels,
        datasets: [{
            label: 'Temperature',
            data: temperatureData,
            borderColor: '#ff6b6b',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 0 
        },
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: '#fff',
                    maxTicksLimit: 8 
                }
            },
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: '#fff'
                }
            }
        },
        elements: {
            point: {
                radius: 0,
                hoverRadius: 6
            }
        }
    }
});

const pressureChart = new Chart(pressureCtx, {
    type: 'line',
    data: {
        labels: timeLabels,
        datasets: [{
            label: 'Pressure',
            data: pressureData,
            borderColor: '#00d4ff',
            backgroundColor: 'rgba(0, 212, 255, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 0 
        },
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: '#fff',
                    maxTicksLimit: 8 
                }
            },
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: '#fff'
                }
            }
        },
        elements: {
            point: {
                radius: 0,
                hoverRadius: 6
            }
        }
    }
});
        
let altitude = 0;
let velocity = 0;
let temperature = 22.5;
let pressure = 1013.25;
let battery = 100;
let gpsLat = 19.4326;
let gpsLon = -99.1332;

function updateMissionTime() {
    const elapsed = Date.now() - missionStartTime;
    const hours = Math.floor(elapsed / 3600000);
    const minutes = Math.floor((elapsed % 3600000) / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
            
    document.getElementById('mission-time').textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function simulateData() {
    const time = (Date.now() - missionStartTime) / 1000;
                  
    altitude = Math.max(0, 1000 * Math.sin(time * 0.01) * Math.exp(-time * 0.0005));
            
    velocity = Math.sin(time * 0.02) * 50 + Math.random() * 10 - 5;
            
    temperature = 22.5 - (altitude * 0.0065) + Math.sin(time * 0.1) * 2 + Math.random() * 1 - 0.5;
            
    pressure = 1013.25 * Math.pow((1 - altitude * 0.0000225577), 5.25588) + Math.random() * 2 - 1;
            
    battery = Math.max(0, 100 - (time * 0.01));
            
    gpsLat = 19.4326 + Math.sin(time * 0.001) * 0.001 + Math.random() * 0.0001 - 0.00005;
    gpsLon = -99.1332 + Math.cos(time * 0.001) * 0.001 + Math.random() * 0.0001 - 0.00005;
}

function updateDisplay() {
    document.getElementById('altitude').innerHTML = `${Math.round(altitude)}<span class="data-unit">m</span>`;
    document.getElementById('velocity').innerHTML = `${Math.round(velocity)}<span class="data-unit">m/s</span>`;
    document.getElementById('gps-lat').textContent = `${gpsLat.toFixed(6)}°`;
    document.getElementById('gps-lon').textContent = `${gpsLon.toFixed(6)}°`;
    document.getElementById('battery').innerHTML = `${Math.round(battery)}<span class="data-unit">%</span>`;
            
    const batteryElement = document.getElementById('battery');
    if (battery > 50) {
        batteryElement.className = 'data-value status-online';
    } else if (battery > 20) {
        batteryElement.className = 'data-value status-warning';
    } else {
        batteryElement.className = 'data-value';
        batteryElement.style.color = '#ff4444';
    }
            
    const signal = -75 + Math.random() * 10 - 5;
    document.getElementById('signal').innerHTML = `${Math.round(signal)}<span class="data-unit">dBm</span>`;
}

function updateCharts() {
    const currentTime = new Date().toLocaleTimeString();
                
    timeLabels.push(currentTime);
    temperatureData.push(temperature.toFixed(1));
    pressureData.push(pressure.toFixed(1));
            
    if (timeLabels.length > 20) {
        timeLabels.shift();
        temperatureData.shift();
        pressureData.shift();
    }
        
    temperatureChart.update('none');
    pressureChart.update('none');
}
   
function update() {
    updateMissionTime();
    simulateData();
    updateDisplay();
    updateCharts();
}
        
setInterval(update, 1000);        
        
update();
        
for (let i = 0; i < 10; i++) {
    setTimeout(() => {
        simulateData();
        updateCharts();
    }, i * 100);
}