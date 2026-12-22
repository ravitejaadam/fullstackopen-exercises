import { useState, useEffect } from 'react'
import axios from 'axios'

const Weather = ({ capital }) => {
  const [weather, setWeather] = useState(null)
  const apiKey = import.meta.env.VITE_OPENWEATHER_KEY

  useEffect(() => {
    if (!capital || !apiKey) {
      return
    }

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          capital,
        )}&units=metric&appid=${apiKey}`,
      )
      .then((response) => {
        setWeather(response.data)
      })
      .catch(() => {
        setWeather(null)
      })
  }, [capital, apiKey])

  if (!capital) {
    return null
  }

  if (!apiKey) {
    return (
      <div>
        <h2>Weather in {capital}</h2>
        <div>Set VITE_OPENWEATHER_KEY to view live weather.</div>
      </div>
    )
  }

  if (!weather) {
    return (
      <div>
        <h2>Weather in {capital}</h2>
        <div>Loading weather...</div>
      </div>
    )
  }

  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`

  return (
    <div>
      <h2>Weather in {capital}</h2>
      <div>temperature {weather.main.temp} Celsius</div>
      <img src={iconUrl} alt={weather.weather[0].description} />
      <div>wind {weather.wind.speed} m/s</div>
    </div>
  )
}

const CountryDetails = ({ country }) => {
  const languages = Object.values(country.languages || {})
  const capital = country.capital?.[0]

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>capital {country.capital ? country.capital.join(', ') : 'N/A'}</div>
      <div>area {country.area}</div>
      <h3>languages:</h3>
      <ul>
        {languages.map((lang) => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>
      <img
        src={country.flags.png}
        alt={country.flags.alt || `Flag of ${country.name.common}`}
        width="150"
      />
      <Weather capital={capital} />
    </div>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then((response) => {
        setCountries(response.data)
      })
  }, [])

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    setSelectedCountry(null)
  }

  const matches = query
    ? countries.filter((country) =>
        country.name.common.toLowerCase().includes(query.toLowerCase()),
      )
    : []

  const renderContent = () => {
    if (selectedCountry) {
      return <CountryDetails country={selectedCountry} />
    }
    if (!query) {
      return null
    }
    if (matches.length > 10) {
      return <div>Too many matches, specify another filter</div>
    }
    if (matches.length > 1) {
      return (
        <div>
          {matches.map((country) => (
            <div key={country.cca3}>
              {country.name.common}{' '}
              <button onClick={() => setSelectedCountry(country)}>show</button>
            </div>
          ))}
        </div>
      )
    }
    if (matches.length === 1) {
      return <CountryDetails country={matches[0]} />
    }
    return <div>No matches found</div>
  }

  return (
    <div>
      <div>
        find countries <input value={query} onChange={handleQueryChange} />
      </div>
      {renderContent()}
    </div>
  )
}

export default App
