import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { crops } from './crops'
import { animalsByFood } from './pets'
import { formatCoins, formatTime } from './formatters'
import { AnimatedSprout, ArrowRightIcon, PawIcon } from './Icons'

const VIEW_STORAGE_KEY = 'mg-crop-view-mode'

const DEFAULT_SORT_DIR = {
  name: 'asc',
  sell: 'desc',
  profit: 'desc',
  grow: 'asc',
  size: 'desc',
  seed: 'asc',
}

const lastVerified = crops.find((c) => c.verification?.lastVerified)
  ?.verification?.lastVerified

function getGrowthTime(crop) {
  const value = crop.growthTime ?? crop.cropGrowTime
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function getFirstProfit(crop) {
  if (
    typeof crop.baseSellPrice === 'number' &&
    Number.isFinite(crop.baseSellPrice) &&
    typeof crop.seedPrice === 'number' &&
    Number.isFinite(crop.seedPrice)
  ) {
    return crop.baseSellPrice - crop.seedPrice
  }
  return null
}

function formatProfit(profit) {
  if (profit == null) return '—'
  if (profit > 0) return `+${formatCoins(profit)}`
  if (profit < 0) return `-${formatCoins(Math.abs(profit))}`
  return formatCoins(0)
}

function CropDatabase() {
  const [search, setSearch] = useState('')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [harvestFilter, setHarvestFilter] = useState('all')
  const [sortField, setSortField] = useState('name')
  const [sortDir, setSortDir] = useState('asc')
  const [viewMode, setViewMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(VIEW_STORAGE_KEY)
      return saved === 'table' ? 'table' : 'cards'
    } catch {
      return 'cards'
    }
  })

  const searchContainerRef = useRef(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(VIEW_STORAGE_KEY, viewMode)
    } catch {
      // Ignore storage restrictions in private browsing
    }
  }, [viewMode])

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  const cropNames = useMemo(
    () => [...crops].sort((a, b) => a.name.localeCompare(b.name)),
    []
  )

  const dropdownOptions = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return cropNames
    const isExactMatch = cropNames.some(
      (crop) => crop.name.toLowerCase() === query
    )
    if (isExactMatch) return cropNames
    return cropNames.filter((crop) =>
      crop.name.toLowerCase().includes(query)
    )
  }, [cropNames, search])

  function handleSortDropdown(field) {
    setSortField(field)
    setSortDir(DEFAULT_SORT_DIR[field] || 'asc')
  }

  function handleColumnSort(field) {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir(DEFAULT_SORT_DIR[field] || 'asc')
    }
  }

  function sortIndicator(field) {
    if (sortField !== field) return ''
    return sortDir === 'asc' ? ' ↑' : ' ↓'
  }

  const filteredCrops = useMemo(() => {
    const query = search.trim().toLowerCase()

    const matching = crops.filter((crop) => {
      if (query && !crop.name.toLowerCase().includes(query)) {
        return false
      }
      if (
        harvestFilter !== 'all' &&
        crop.harvestType?.toLowerCase() !== harvestFilter
      ) {
        return false
      }
      return true
    })

    const getNumericValue = (crop) => {
      switch (sortField) {
        case 'sell':
          return typeof crop.baseSellPrice === 'number'
            ? crop.baseSellPrice
            : null
        case 'seed':
          return typeof crop.seedPrice === 'number' ? crop.seedPrice : null
        case 'profit':
          return getFirstProfit(crop)
        case 'grow':
          return getGrowthTime(crop)
        case 'size':
          return typeof crop.maxSizeMultiplier === 'number'
            ? crop.maxSizeMultiplier
            : null
        default:
          return null
      }
    }

    return [...matching].sort((a, b) => {
      if (sortField === 'name') {
        const cmp = a.name.localeCompare(b.name)
        return sortDir === 'asc' ? cmp : -cmp
      }

      const valA = getNumericValue(a)
      const valB = getNumericValue(b)

      if (valA == null && valB == null) return a.name.localeCompare(b.name)
      if (valA == null) return 1
      if (valB == null) return -1

      const diff = valA - valB
      if (diff === 0) return a.name.localeCompare(b.name)
      return sortDir === 'asc' ? diff : -diff
    })
  }, [search, harvestFilter, sortField, sortDir])

  return (
    <main className="database-page">
      <section className="page-heading">
        <AnimatedSprout />
        <h1>Crop Database</h1>
        <p>
          Compare prices, first-harvest profit, growth times, and pet diets—or
          jump straight into the calculator.
        </p>
      </section>

      <div className="database-controls">
        <div className="database-search crop-combobox" ref={searchContainerRef}>
          <div className="crop-combobox-field">
            <input
              type="text"
              className={`crop-combobox-input ${search ? 'has-value' : ''}`}
              placeholder="Search or select a crop..."
              value={search}
              onFocus={() => setIsDropdownOpen(true)}
              onChange={(e) => {
                setSearch(e.target.value)
                setIsDropdownOpen(true)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setIsDropdownOpen(false)
              }}
              aria-label="Search or select a Magic Garden crop"
              aria-expanded={isDropdownOpen}
              aria-autocomplete="list"
              role="combobox"
            />

            <div className="crop-combobox-actions">
              {search && (
                <button
                  type="button"
                  className="crop-combobox-clear"
                  onClick={() => {
                    setSearch('')
                    setIsDropdownOpen(false)
                  }}
                  aria-label="Clear crop search"
                >
                  ×
                </button>
              )}
              <button
                type="button"
                className={`crop-combobox-toggle ${isDropdownOpen ? 'open' : ''}`}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                aria-label="Toggle crop list"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>
          </div>

          {isDropdownOpen && (
            <div className="crop-combobox-menu" role="listbox">
              <button
                type="button"
                role="option"
                aria-selected={search === ''}
                className={`crop-combobox-option crop-combobox-all ${
                  search === '' ? 'active' : ''
                }`}
                onClick={() => {
                  setSearch('')
                  setIsDropdownOpen(false)
                }}
              >
                All Crops ({crops.length})
              </button>

              {dropdownOptions.length > 0 ? (
                dropdownOptions.map((crop) => {
                  const isSelected =
                    search.trim().toLowerCase() === crop.name.toLowerCase()
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`crop-combobox-option ${
                        isSelected ? 'active' : ''
                      }`}
                      onClick={() => {
                        setSearch(crop.name)
                        setIsDropdownOpen(false)
                      }}
                    >
                      <span>{crop.name}</span>
                      {crop.harvestType && (
                        <small>{crop.harvestType}</small>
                      )}
                    </button>
                  )
                })
              ) : (
                <div className="crop-combobox-empty">No matching crops</div>
              )}
            </div>
          )}
        </div>

        <select
          value={harvestFilter}
          onChange={(e) => setHarvestFilter(e.target.value)}
          aria-label="Filter crops by harvest type"
        >
          <option value="all">All Harvest Types</option>
          <option value="single">Single Harvest</option>
          <option value="multiple">Multiple Harvest</option>
          <option value="patch">Patch Harvest</option>
        </select>

        <select
          value={sortField}
          onChange={(e) => handleSortDropdown(e.target.value)}
          aria-label="Sort crops"
        >
          <option value="name">Sort: Name (A–Z)</option>
          <option value="sell">Sort: Highest Base Sell</option>
          <option value="profit">Sort: Best 1st Profit</option>
          <option value="grow">Sort: Fastest Growth</option>
          <option value="size">Sort: Biggest Max Size</option>
          <option value="seed">Sort: Lowest Seed Price</option>
        </select>

        <div className="view-toggle" role="group" aria-label="Database view mode">
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
            aria-pressed={viewMode === 'cards'}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            Cards
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
            aria-pressed={viewMode === 'table'}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
            Table
          </button>
        </div>
      </div>

      <div className="database-meta-row">
        <div className="database-count">
          Showing {filteredCrops.length} of {crops.length} crops
        </div>
        {viewMode === 'table' && (
          <span className="database-tip">Click any column header to sort</span>
        )}
      </div>

      {filteredCrops.length > 0 ? (
        viewMode === 'cards' ? (
          <div className="crop-grid">
            {filteredCrops.map((crop) => {
              const animals = animalsByFood[crop.name] || []
              const growthTime = getGrowthTime(crop)
              const profit = getFirstProfit(crop)
              const harvestClass = crop.harvestType
                ? `status-${crop.harvestType.toLowerCase()}`
                : ''

              return (
                <article className="glass-card crop-card" key={crop.id}>
                  <div className="crop-card-top">
                    <h2>{crop.name}</h2>
                    <span className={`status ${harvestClass}`}>
                      {crop.harvestType || 'Unknown'}
                    </span>
                  </div>

                  <div className="crop-details">
                    <p>
                      <span>Seed Price</span>
                      <strong>{formatCoins(crop.seedPrice)}</strong>
                    </p>
                    <p>
                      <span>Base Sell</span>
                      <strong>{formatCoins(crop.baseSellPrice)}</strong>
                    </p>
                    <p>
                      <span>1st Harvest Profit</span>
                      <strong
                        className={
                          profit == null
                            ? ''
                            : profit >= 0
                              ? 'profit-pos'
                              : 'profit-neg'
                        }
                      >
                        {formatProfit(profit)}
                      </strong>
                    </p>
                    <p>
                      <span>Seed Source</span>
                      <strong>{crop.seedSource || 'Unknown'}</strong>
                    </p>
                    <p>
                      <span>Growth Time</span>
                      <strong>{formatTime(growthTime)}</strong>
                    </p>
                    <p>
                      <span>Max Size</span>
                      <strong>
                        {crop.maxSizeMultiplier != null
                          ? `${crop.maxSizeMultiplier}×`
                          : 'Unknown'}
                      </strong>
                    </p>
                  </div>

                  {crop.notes && <p className="crop-notes">{crop.notes}</p>}

                  {animals.length > 0 && (
                    <div className="crop-animals">
                      <span className="crop-animals-label">
                        <PawIcon size={14} /> Eaten by:
                      </span>{' '}
                      <span className="animal-tags">{animals.join(', ')}</span>
                    </div>
                  )}

                  <div className="crop-card-footer">
                    <Link
                      to={`/value-calculator?crop=${encodeURIComponent(crop.id)}`}
                      className="card-calc-link"
                    >
                      Calculate Value <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="glass-card table-shell">
            <div className="table-scroll">
              <table className="strategy-table">
                <thead>
                  <tr>
                    <th>
                      <button
                        type="button"
                        className={`sort-header ${sortField === 'name' ? 'active' : ''}`}
                        onClick={() => handleColumnSort('name')}
                      >
                        Crop{sortIndicator('name')}
                      </button>
                    </th>
                    <th>Harvest</th>
                    <th className="num-col">
                      <button
                        type="button"
                        className={`sort-header ${sortField === 'seed' ? 'active' : ''}`}
                        onClick={() => handleColumnSort('seed')}
                      >
                        Seed{sortIndicator('seed')}
                      </button>
                    </th>
                    <th className="num-col">
                      <button
                        type="button"
                        className={`sort-header ${sortField === 'sell' ? 'active' : ''}`}
                        onClick={() => handleColumnSort('sell')}
                      >
                        Base Sell{sortIndicator('sell')}
                      </button>
                    </th>
                    <th className="num-col">
                      <button
                        type="button"
                        className={`sort-header ${sortField === 'profit' ? 'active' : ''}`}
                        onClick={() => handleColumnSort('profit')}
                      >
                        1st Profit{sortIndicator('profit')}
                      </button>
                    </th>
                    <th className="num-col">
                      <button
                        type="button"
                        className={`sort-header ${sortField === 'grow' ? 'active' : ''}`}
                        onClick={() => handleColumnSort('grow')}
                      >
                        Grow Time{sortIndicator('grow')}
                      </button>
                    </th>
                    <th className="num-col">
                      <button
                        type="button"
                        className={`sort-header ${sortField === 'size' ? 'active' : ''}`}
                        onClick={() => handleColumnSort('size')}
                      >
                        Max Size{sortIndicator('size')}
                      </button>
                    </th>
                    <th>Pets</th>
                    <th className="action-col">Calculator</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCrops.map((crop) => {
                    const animals = animalsByFood[crop.name] || []
                    const growthTime = getGrowthTime(crop)
                    const profit = getFirstProfit(crop)
                    const harvestClass = crop.harvestType
                      ? `status-${crop.harvestType.toLowerCase()}`
                      : ''

                    return (
                      <tr key={crop.id}>
                        <td className="table-crop-cell">
                          <strong>{crop.name}</strong>
                          <small>{crop.seedSource || 'Unknown'}</small>
                        </td>
                        <td>
                          <span className={`status ${harvestClass}`}>
                            {crop.harvestType || 'Unknown'}
                          </span>
                        </td>
                        <td className="num-col">{formatCoins(crop.seedPrice)}</td>
                        <td className="num-col table-sell">
                          {formatCoins(crop.baseSellPrice)}
                        </td>
                        <td
                          className={`num-col ${
                            profit == null
                              ? ''
                              : profit >= 0
                                ? 'profit-pos'
                                : 'profit-neg'
                          }`}
                        >
                          {formatProfit(profit)}
                        </td>
                        <td className="num-col">{formatTime(growthTime)}</td>
                        <td className="num-col">
                          {crop.maxSizeMultiplier != null
                            ? `${crop.maxSizeMultiplier}×`
                            : '—'}
                        </td>
                        <td className="table-pets">
                          {animals.length > 0 ? animals.join(', ') : '—'}
                        </td>
                        <td className="action-col">
                          <Link
                            to={`/value-calculator?crop=${encodeURIComponent(crop.id)}`}
                            className="table-calc-link"
                          >
                            Calculate <ArrowRightIcon size={14} />
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        <div className="empty-state">
          <p>No crops found. Try another search.</p>
        </div>
      )}

      <details className="info-details">
        <summary>Harvest types &amp; data notes</summary>
        <p>
          <strong>Single:</strong> Produces one crop and does not regrow.{' '}
          <strong>Multiple:</strong> Regrows additional crops after maturing
          (1st Profit compares your very first harvest against seed cost).{' '}
          <strong>Patch:</strong> Grows in a patch with multiple harvestable
          spots.
        </p>
        <p>
          Values are compiled from the Magic Garden Wiki
          {lastVerified ? ` (last checked ${lastVerified})` : ''}.
        </p>
      </details>
    </main>
  )
}

export default CropDatabase