import { useState } from 'react'
import Results from './Results'
import './NameListChecker.css'

function NameListChecker() {
  const [listA, setListA] = useState('')
  const [listB, setListB] = useState('')
  const [results, setResults] = useState(null)

  const handleCheck = () => {
    // Parse lists - split by newlines and filter out empty lines
    const namesA = listA
      .split('\n')
      .map(name => name.trim())
      .filter(name => name.length > 0)

    const namesB = listB
      .split('\n')
      .map(name => name.trim())
      .filter(name => name.length > 0)

    if (namesA.length === 0) {
      alert('Please enter at least one name in List A')
      return
    }

    if (namesB.length === 0) {
      alert('Please enter at least one name in List B')
      return
    }

    // Create a Set for efficient lookup
    const namesBSet = new Set(namesB.map(name => name.toLowerCase()))

    // Check each name in List A
    const foundNames = []
    const notFoundNames = []

    namesA.forEach(name => {
      if (namesBSet.has(name.toLowerCase())) {
        foundNames.push(name)
      } else {
        notFoundNames.push(name)
      }
    })

    setResults({
      totalA: namesA.length,
      totalB: namesB.length,
      foundNames,
      notFoundNames,
      foundCount: foundNames.length,
      notFoundCount: notFoundNames.length,
      matchRate: ((foundNames.length / namesA.length) * 100).toFixed(2)
    })
  }

  const handleClear = () => {
    setListA('')
    setListB('')
    setResults(null)
  }

  return (
    <div className="checker-container">
      <div className="input-section">
        <div className="input-group">
          <label htmlFor="listA">
            <span className="label-title">List A</span>
            <span className="label-subtitle">Names to check (one per line)</span>
          </label>
          <textarea
            id="listA"
            value={listA}
            onChange={(e) => setListA(e.target.value)}
            placeholder="John Smith&#10;Jane Doe&#10;Bob Johnson"
            rows={15}
          />
        </div>

        <div className="input-group">
          <label htmlFor="listB">
            <span className="label-title">List B</span>
            <span className="label-subtitle">Reference list (one per line)</span>
          </label>
          <textarea
            id="listB"
            value={listB}
            onChange={(e) => setListB(e.target.value)}
            placeholder="Jane Doe&#10;Alice Brown&#10;Charlie Wilson"
            rows={15}
          />
        </div>
      </div>

      <div className="button-group">
        <button className="btn btn-primary" onClick={handleCheck}>
          🔍 Check Names
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          🗑️ Clear All
        </button>
      </div>

      {results && <Results results={results} />}
    </div>
  )
}

export default NameListChecker
