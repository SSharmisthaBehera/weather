class WeatherApp {
    constructor() {
        this.apiKey = 'e36f541787664f561c41e6d9ae477761';
        this.baseUrl = 'https://api.openweathermap.org/data/2.5/weather';
        this.recent = JSON.parse(localStorage.getItem('recentSearches')) || [];
        
        this.bindEvents();
        this.renderRecent();
        this.getWeather('London');
    }

    bindEvents() {
        const input = document.getElementById('cityInput');

        document.getElementById('searchBtn').onclick = () => this.search();
        input.addEventListener('keypress', e => e.key === 'Enter' && this.search());
    }

    search() {
        const input = document.getElementById('cityInput');
        const city = input.value.trim();
        if (!city) return;
        this.getWeather(city);
        input.value = '';
    }

    async getWeather(city) {
        this.showLoading();
        this.hideError();
        this.hideWeather();

        try {
            // Mock API delay
            await new Promise(r => setTimeout(r, 800));

            // Mock weather data
            const mock = {
                name: city,
                main: {
                    temp: Math.round(Math.random() * 30 + 5),
                    feels_like: Math.round(Math.random() * 30 + 5),
                    humidity: Math.round(Math.random() * 50 + 30)
                },
                weather: [{
                    main: ['Clear', 'Clouds', 'Rain', 'Snow'][Math.floor(Math.random() * 4)],
                    description: 'Partly cloudy',
                    icon: '01d'
                }],
                wind: { speed: Math.round(Math.random() * 20 + 1) }
            };

            this.showWeather(mock);
            this.updateRecent(city);

        } catch (e) {
            console.error(e);
            this.showError();
        }
    }

    showWeather(data) {
        this.hideLoading();
        this.showWeatherBox();

        document.getElementById('cityName').textContent = data.name;
        document.getElementById('currentTemp').textContent = data.main.temp;
        document.getElementById('weatherDescription').textContent = data.weather[0].description;
        document.getElementById('feelsLike').textContent = `${data.main.feels_like}°C`;
        document.getElementById('humidity').textContent = `${data.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;

        document.getElementById('weatherIcon').src =
            'https://via.placeholder.com/100x100/74b9ff/ffffff?text=☀️';
    }

    updateRecent(city) {
        this.recent = [city, ...this.recent.filter(c => c !== city)].slice(0, 5);
        localStorage.setItem('recentSearches', JSON.stringify(this.recent));
        this.renderRecent();
    }

    renderRecent() {
        const list = document.getElementById('recentList');
        list.innerHTML = this.recent
            .map(c => `<div class="recent-item" onclick="weatherApp.getWeather('${c}')">${c}</div>`)
            .join('');
    }

    showLoading() { document.getElementById('loading').classList.remove('hidden'); }
    hideLoading() { document.getElementById('loading').classList.add('hidden'); }
    showWeatherBox() { document.getElementById('weatherInfo').classList.remove('hidden'); }
    hideWeather() { document.getElementById('weatherInfo').classList.add('hidden'); }
    showError() { document.getElementById('errorMessage').classList.remove('hidden'); }
    hideError() { document.getElementById('errorMessage').classList.add('hidden'); }
}

const weatherApp = new WeatherApp();
