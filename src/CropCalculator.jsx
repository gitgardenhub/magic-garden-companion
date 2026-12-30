import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { crops } from './crops'
import {
  FRIEND_BOOST_OPTIONS,
  MUTATION_GROUPS,
  MUTATION_MULTIPLIERS,
  calculateCropPrice,
} from './cropCalculations'
import { formatCoins, formatNumber, formatTime } from './formatters'
import { AnimatedCoinCluster, SparkleIcon, UsersIcon } from './Icons'

const sortedCrops = [...crops].sort((a, b) => a.name.localeCompare(b.name))

const MUTATION_STYLES = {
  Wet: 'mut-wet',
  Chilled: 'mut-chilled',
  Frozen: 'mut-frozen',
  Thunderstruck: 'mut-thunder',
  Thundercharged: 'mut-thundercharged',
  Dawnlit: 'mut-dawn',
  Dawnbound: 'mut-dawnbound',
  Amberlit: 'mut-amber',
  Amberbound: 'mut-amberbound',
  Gold: 'mut-gold',
  Rainbow: 'mut-rainbow',
}

function CropCalculator() {
  const [searchParams, setSearchParams] = useSearchParams()
  const cropParam = searchParams.get('crop') || ''
  const validParamCrop = crops.some((item) => item.id === cropParam)
    ? cropParam
    : ''

  const [selectedCrop, setSelectedCrop] = useState(validParamCrop)
  const [sizeInput, setSizeInput] = useState('50')
  const [weatherMutation, setWeatherMutation] = useState('')
  const [lunarMutation, setLunarMutation] = useState('')
  const [colorMutation, setColorMutation] = useState('')
  const [friendBoost, setFriendBoost] = useState(0)

  useEffect(() => {
    if (validParamCrop && validParamCrop !== selectedCrop) {
      setSelectedCrop(validParamCrop)
    }
  }, [validParamCrop])

  const crop = crops.find((item) => item.id === selectedCrop)
  const selectedMutations = [
    weatherMutation,
    lunarMutation,
    colorMutation,
  ].filter(Boolean)

  const numericSize = Number(sizeInput)
  const isSizeValid =
    sizeInput !== '' &&
    Number.isFinite(numericSize) &&
    numericSize >= 50 &&
    numericSize <= 100

  const sliderValue = isSizeValid
    ? numericSize
    : Math.min(100, Math.max(50, Number.isFinite(numericSize) ? numericSize : 50))

  const priceResult = crop
    ? calculateCropPrice(crop, sizeInput, selectedMutations, {
        friendBoostPercent: friendBoost,
      })
    : null

  function handleCropChange(nextId) {
    setSelectedCrop(nextId)
    setSearchParams(nextId ? { crop: nextId } : {}, { replace: true })
  }

  function toggleSingle(current, next, setter) {
    setter(current === next ? '' : next)
  }

  function clearMutations() {
    setWeatherMutation('')
    setLunarMutation('')
    setColorMutation('')
  }

  function handleSizeBlur() {
    if (!Number.isFinite(numericSize) || sizeInput === '') {
      setSizeInput('50')
      return
    }
    setSizeInput(String(Math.min(100, Math.max(50, numericSize))))
  }

  return (
    <main className="calculator-page">
      <div className="page-heading">
        <AnimatedCoinCluster />
        <h1>Crop Value Calculator</h1>
        <p>Pick a crop, set its size, and layer mutations or friend boost.</p>
      </div>

      <div className="glass-card calculator-card">
        <div className="section-row section-row-first">
          <h2>
            <label htmlFor="crop-select" className="heading-label">
              Crop
            </label>
          </h2>
        </div>

        <select
          id="crop-select"
          className={`crop-select-input ${selectedCrop ? 'is-selected' : ''}`}
          value={selectedCrop}
          onChange={(e) => handleCropChange(e.target.value)}
        >
          <option value="">Select a crop...</option>
          {sortedCrops.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <div className="section-row">
          <h2>
            <label htmlFor="crop-size" className="heading-label">
              Crop Size (50–100)
            </label>
          </h2>
        </div>

        <div className="size-control">
          <input
            type="range"
            className="size-slider"
            min="50"
            max="100"
            value={sliderValue}
            onChange={(e) => setSizeInput(e.target.value)}
            aria-label="Crop size slider"
          />
          <input
            id="crop-size"
            type="number"
            min="50"
            max="100"
            value={sizeInput}
            onChange={(e) => setSizeInput(e.target.value)}
            onBlur={handleSizeBlur}
          />
        </div>
        {!isSizeValid && (
          <p className="input-hint">Enter a size between 50 and 100.</p>
        )}

        <div className="section-row">
          <h2>
            <SparkleIcon size={18} /> Mutations
          </h2>
          {selectedMutations.length > 0 && (
            <button
              type="button"
              className="clear-button"
              onClick={clearMutations}
            >
              Clear all
            </button>
          )}
        </div>

        <div className="mutation-group">
          <span className="mutation-group-label">Weather (pick one)</span>
          <div className="mutation-pills">
            {MUTATION_GROUPS.weather.map((mutation) => (
              <button
                key={mutation}
                type="button"
                className={`mutation-pill ${MUTATION_STYLES[mutation]} ${
                  weatherMutation === mutation ? 'active' : ''
                }`}
                onClick={() =>
                  toggleSingle(weatherMutation, mutation, setWeatherMutation)
                }
              >
                {mutation} <span>{MUTATION_MULTIPLIERS[mutation]}×</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mutation-group">
          <span className="mutation-group-label">Dawn / Amber (pick one)</span>
          <div className="mutation-pills">
            {MUTATION_GROUPS.lunar.map((mutation) => (
              <button
                key={mutation}
                type="button"
                className={`mutation-pill ${MUTATION_STYLES[mutation]} ${
                  lunarMutation === mutation ? 'active' : ''
                }`}
                onClick={() =>
                  toggleSingle(lunarMutation, mutation, setLunarMutation)
                }
              >
                {mutation} <span>{MUTATION_MULTIPLIERS[mutation]}×</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mutation-group">
          <span className="mutation-group-label">Color (pick one)</span>
          <div className="mutation-pills">
            {MUTATION_GROUPS.color.map((mutation) => (
              <button
                key={mutation}
                type="button"
                className={`mutation-pill ${MUTATION_STYLES[mutation]} ${
                  colorMutation === mutation ? 'active' : ''
                }`}
                onClick={() =>
                  toggleSingle(colorMutation, mutation, setColorMutation)
                }
              >
                {mutation} <span>{MUTATION_MULTIPLIERS[mutation]}×</span>
              </button>
            ))}
          </div>
        </div>

        <div className="section-row">
          <h2>
            <UsersIcon size={18} /> Friend Boost
          </h2>
        </div>

        <div className="mutation-group">
          <div className="mutation-pills">
            {FRIEND_BOOST_OPTIONS.map((percent) => (
              <button
                key={percent}
                type="button"
                className={`mutation-pill mut-friend ${
                  friendBoost === percent ? 'active' : ''
                }`}
                onClick={() => setFriendBoost(percent)}
              >
                {percent === 0 ? 'None' : `+${percent}%`}
              </button>
            ))}
          </div>
        </div>

        {crop ? (
          <div className="calculator-results">
            <div className="result-main">
              <span className="result-label">{crop.name} — Sell Price</span>
              {priceResult?.valid ? (
                <>
                  <p className="result-value">
                    {formatCoins(priceResult.price)}
                  </p>
                  <p className="result-formula">
                    Base {formatNumber(priceResult.basePrice)} × Size{' '}
                    {formatNumber(priceResult.sizeMultiplier, 3)}× × Mutations{' '}
                    {formatNumber(priceResult.mutationMultiplier)}×
                    {priceResult.friendBoostPercent > 0
                      ? ` × Friend +${priceResult.friendBoostPercent}%`
                      : ''}
                    {priceResult.sizeResult.weightKg != null
                      ? ` · Est. ${formatNumber(priceResult.sizeResult.weightKg, 3)} kg`
                      : ''}
                  </p>
                </>
              ) : (
                <p className="result-value">Unable to calculate</p>
              )}
            </div>

            <hr />

            <div className="result-grid">
              <div className="result-stat">
                <span>Seed Price</span>
                <strong>{formatCoins(crop.seedPrice)}</strong>
              </div>
              <div className="result-stat">
                <span>Seed Source</span>
                <strong>{crop.seedSource || 'Unknown'}</strong>
              </div>
              <div className="result-stat">
                <span>Harvest Type</span>
                <strong>{crop.harvestType || 'Unknown'}</strong>
              </div>
              <div className="result-stat">
                <span>Growth Time</span>
                <strong>{formatTime(crop.growthTime ?? crop.cropGrowTime)}</strong>
              </div>
            </div>
          </div>
        ) : (
          <p className="calculator-placeholder">
            Choose a crop above to calculate its selling price.
          </p>
        )}
      </div>

      <details className="info-details">
        <summary>How crop values are calculated</summary>
        <p>
          Final price equals{' '}
          <strong>
            Base Sell × Size Multiplier × Mutation Multiplier × Friend Boost
          </strong>
          . Size scales linearly from 1× at size 50 up to each crop&apos;s
          maximum multiplier at size 100. Weather and Dawn/Amber bonuses combine
          as <strong>(Weather + Lunar − 1)</strong>, then multiply by Gold (25×)
          or Rainbow (50×).
        </p>
      </details>
    </main>
  )
}

export default CropCalculator