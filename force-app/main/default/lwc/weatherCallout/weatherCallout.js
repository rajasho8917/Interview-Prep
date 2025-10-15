import { LightningElement, track } from 'lwc';
import weatherCallout from '@salesforce/apex/OpenWeatherCallout.weatherCallout';

export default class WeatherForecast extends LightningElement {
    @track cityName = '';
    @track weather;
    @track error;
    isLoading = false;

    handleCityChange(event) {
        this.cityName = event.target.value;
    }

    async getWeather() {
        if (!this.cityName) {
            this.error = 'Please enter a city name.';
            this.weather = null;
            return;
        }

        this.isLoading = true;
        this.error = null;

        try {
            const data = await weatherCallout({ stateName: this.cityName });
            this.weather = data;
            console.log('Weather Data:', data);
        } catch (err) {
            this.error = err.body ? err.body.message : err.message;
            console.error('Error fetching weather:', err);
        } finally {
            this.isLoading = false;
        }
    }
}
