import { useState, useEffect } from 'react'
import axios from 'axios'

const CountryDetails = ({ country }) => {
  const languages = Object.values(country.languages || {})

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
    </div>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then((response) => {
        setCountries(response.data)
      })
  }, [])

  const matches = query
    ? countries.filter((country) =>
        country.name.common.toLowerCase().includes(query.toLowerCase()),
      )
    : []

  const renderContent = () => {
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
            <div key={country.cca3}>{country.name.common}</div>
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
        find countries{' '}
        <input value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {renderContent()}
    </div>
  )
}

export default App
