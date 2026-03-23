export const weatherData = [
  {
    name: 'Hyderabad',
    temp: 34,
    feelsLike: 36,
    description: 'Sunny',
    humidity: 45,
    wind: 12,
    sunrise: '06:15 AM'
  },
  {
    name: 'Mumbai',
    temp: 32,
    feelsLike: 38,
    description: 'Humid',
    humidity: 82,
    wind: 18,
    sunrise: '06:30 AM'
  },
  {
    name: 'Delhi',
    temp: 38,
    feelsLike: 40,
    description: 'Hot',
    humidity: 30,
    wind: 10,
    sunrise: '05:55 AM'
  },
  {
    name: 'Bangalore',
    temp: 28,
    feelsLike: 29,
    description: 'Pleasant',
    humidity: 60,
    wind: 15,
    sunrise: '06:10 AM'
  },
  {
    name: 'Chennai',
    temp: 35,
    feelsLike: 41,
    description: 'Sultry',
    humidity: 78,
    wind: 20,
    sunrise: '06:05 AM'
  }
];

export const chartData = weatherData.map(city => ({
  name: city.name,
  temp: city.temp,
  feelsLike: city.feelsLike,
  humidity: city.humidity
}));
