import './Results.css'

function Results({ results }) {
  const {
    totalA,
    totalB,
    foundNames,
    notFoundNames,
    foundCount,
    notFoundCount,
    matchRate
  } = results

  return (
    <div className="results-container">
      <h2 className="results-title">📊 Results</h2>

      {/* Statistics Section */}
      <div className="statistics">
        <div className="stat-card stat-info">
          <div className="stat-value">{totalA}</div>
          <div className="stat-label">Total in List A</div>
        </div>
        <div className="stat-card stat-info">
          <div className="stat-value">{totalB}</div>
          <div className="stat-label">Total in List B</div>
        </div>
        <div className="stat-card stat-success">
          <div className="stat-value">{foundCount}</div>
          <div className="stat-label">Found</div>
        </div>
        <div className="stat-card stat-warning">
          <div className="stat-value">{notFoundCount}</div>
          <div className="stat-label">Not Found</div>
        </div>
        <div className="stat-card stat-primary">
          <div className="stat-value">{matchRate}%</div>
          <div className="stat-label">Match Rate</div>
        </div>
      </div>

      {/* Results Lists */}
      <div className="results-lists">
        {/* Found Names */}
        <div className="result-list found-list">
          <h3 className="list-title">
            ✅ Found in List B ({foundCount})
          </h3>
          <div className="names-container">
            {foundCount > 0 ? (
              <ul className="names-list">
                {foundNames.map((name, index) => (
                  <li key={index} className="name-item found-item">
                    {name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-message">No matching names found</p>
            )}
          </div>
        </div>

        {/* Not Found Names */}
        <div className="result-list not-found-list">
          <h3 className="list-title">
            ❌ Not Found in List B ({notFoundCount})
          </h3>
          <div className="names-container">
            {notFoundCount > 0 ? (
              <ul className="names-list">
                {notFoundNames.map((name, index) => (
                  <li key={index} className="name-item not-found-item">
                    {name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-message">All names were found!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Results
