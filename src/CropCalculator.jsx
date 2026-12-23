import { useState } from 'react'
import { crops } from './crops'

import {
  calculateMutationMultiplier,
  calculateSizeMultiplier,
  calculateCropPrice,
} from './cropCalculations'

// AVAILABLE MUTATIONS
const mutationOptions = [
  'Wet',
  'Chilled',
  'Frozen',
  'Thunderstruck',
  'Thundercharged',
  'Dawnlit',
  'Dawnbound',
  'Amberlit',
  'Amberbound',
  'Gold',
  'Rainbow',
]

function CropCalculator() {
  const [selectedCrop, setSelectedCrop] = useState('')
  const [size, setSize] = useState(50)
  const [selectedMutations, setSelectedMutations] = useState([])

  const crop = crops.find((item) => item.id === selectedCrop)

  // CALCULATIONS
  const mutationResult =
    calculateMutationMultiplier(selectedMutations)

  const sizeResult = crop
    ? calculateSizeMultiplier(crop, size)
    : null

  const priceResult = crop
    ? calculateCropPrice(crop, size, selectedMutations)
    : null

  const harvestQuantity = crop?.cropsPerHarvest

  const totalHarvestValue =
    priceResult?.valid &&
    mutationResult.valid &&
    harvestQuantity?.min != null &&
    harvestQuantity?.max != null
      ? {
          min: priceResult.price * harvestQuantity.min,
          max: priceResult.price * harvestQuantity.max,
        }
      : null

  // TOGGLE MUTATIONS
  function toggleMutation(mutation) {
    setSelectedMutations((current) =>
      current.includes(mutation)
        ? current.filter((item) => item !== mutation)
        : [...current, mutation]
    )
  }

  // FORMAT PRICES
  function formatPrice(value) {
    if (value == null || !Number.isFinite(Number(value))) {
      return 'Unknown'
    }

    return Number(value).toLocaleString('en-US', {
      maximumFractionDigits: 2,
    })
  }

  // FORMAT TIME - NO TEMPLATE LITERALS
  function formatTime(seconds) {
    if (seconds == null || !Number.isFinite(Number(seconds))) {
      return 'Unknown'
    }

    const totalSeconds = Number(seconds)

    if (totalSeconds < 60) {
      return String(totalSeconds) + ' seconds'
    }

    const days = Math.floor(totalSeconds / 86400)
    const hours = Math.floor((totalSeconds % 86400) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)

    const parts = []

    if (days > 0) parts.push(days + 'd')
    if (hours > 0) parts.push(hours + 'h')
    if (minutes > 0) parts.push(minutes + 'm')

    return parts.join(' ')
  }

  // FORMAT HARVEST QUANTITY
  function formatHarvestQuantity(value) {
    if (value?.min == null) {
      return 'Unknown'
    }

    if (value.max != null && value.max !== value.min) {
      return String(value.min) + '–' + String(value.max)
    }

    return value.min
  }

  // SORT CROPS ALPHABETICALLY
  const sortedCrops = [...crops].sort((a, b) =>
    a.name.localeCompare(b.name)
  )

  return (
    <div className="calculator-page">

      {/* PAGE HEADING */}
      <div className="database-heading">
        <p className="eyebrow">
          MAKE EVERY HARVEST COUNT
        </p>

        <h1>💰 Magic Garden Crop Value Calculator</h1>

        <p>
          Calculate your Magic Garden crop values, compare plant
          mutations, and discover how much your harvest is worth.
          Select a crop, enter its size, and choose mutations to
          calculate its selling price in coins.
        </p>
      </div>

      {/* CALCULATOR CARD */}
      <div className="calculator-card">

        <h2>🌱 Choose Your Crop</h2>

        {/* CROP SELECTION */}
        <label htmlFor="crop-select">
          Crop
        </label>

        <select
          id="crop-select"
          value={selectedCrop}
          onChange={(event) => setSelectedCrop(event.target.value)}
        >
          <option value="">
            Select a crop...
          </option>

          {sortedCrops.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        {/* CROP SIZE */}
        <label htmlFor="crop-size">
          Crop Size (50–100)
        </label>

        <input
          id="crop-size"
          type="number"
          min="50"
          max="100"
          value={size}
          onChange={(event) => {
            setSize(event.target.value)
          }}
          onBlur={() => {
            const numericSize = Number(size)

            if (size === '' || !Number.isFinite(numericSize)) {
              setSize(50)
            } else {
              setSize(Math.min(100, Math.max(50, numericSize)))
            }
          }}
        />

        {/* MUTATION SELECTION */}
        <h2>✨ Crop Mutations</h2>

        <div className="mutation-grid">
          {mutationOptions.map((mutation) => (
            <label
              key={mutation}
              className="mutation-option"
            >
              <input
                type="checkbox"
                checked={selectedMutations.includes(mutation)}
                onChange={() => toggleMutation(mutation)}
              />

              {mutation}
            </label>
          ))}
        </div>

        {/* SELECTED MUTATIONS */}
        <div className="selected-mutations">
          <strong>Selected Mutations:</strong>

          <p>
            {selectedMutations.length > 0
              ? selectedMutations.join(' + ')
              : 'No mutations selected'}
          </p>
        </div>

        {/* SELECTED CROP DETAILS */}
        <h2>🌷 Selected Crop</h2>

        {crop ? (
          <div className="selected-crop">
            <h3>{crop.name}</h3>

            <p>
              <strong>Base Sell Price:</strong>{' '}
              {formatPrice(crop.baseSellPrice)}
            </p>

            <p>
              <strong>Seed Price:</strong>{' '}
              {formatPrice(crop.seedPrice)}
            </p>

            <p>
              <strong>Seed Source:</strong>{' '}
              {crop.seedSource || 'Unknown'}
            </p>
          </div>
        ) : (
          <p className="calculator-placeholder">
            Choose a crop to see its details!
          </p>
        )}

        {/* RESULTS PANEL */}
        {crop && (
          <div className="calculator-results">

            <h2>💰 Your Harvest Details</h2>

            {/* FINAL SELLING PRICE */}
            <h3>✨ Selling Price</h3>

            {priceResult?.valid && mutationResult.valid ? (
              <>
                <p className="result-value">
                  {formatPrice(priceResult.price)} Coins
                </p>

                <small>
                  Value of one crop with the selected size and mutations.
                </small>
              </>
            ) : (
              <>
                <p className="result-value">
                  Unable to calculate
                </p>

                {!mutationResult.valid && (
                  <p>
                    ⚠️ {mutationResult.errors.join(' ')}
                  </p>
                )}
              </>
            )}

            <hr />

            {/* CROP DETAILS */}
            <h3>🌷 Crop Details</h3>

            <p>
              <strong>Crop:</strong>{' '}
              {crop.name}
            </p>

            <p>
              <strong>Crop Size:</strong>{' '}
              {size || 'Not entered'}
            </p>

            <p>
              <strong>Mutations:</strong>{' '}
              {selectedMutations.length > 0
                ? selectedMutations.join(' + ')
                : 'None'}
            </p>

            <hr />

            {/* HARVEST DETAILS */}
            <h3>🌾 Harvest Details</h3>

            <p>
              <strong>Crops Per Harvest:</strong>{' '}
              {formatHarvestQuantity(crop.cropsPerHarvest)}
            </p>

            <p>
              <strong>Harvest Type:</strong>{' '}
              {crop.harvestType || 'Unknown'}
            </p>

            <p>
              <strong>Growth Time:</strong>{' '}
              {crop.growthTime != null
                ? formatTime(crop.growthTime)
                : 'Unknown'}
            </p>

            <hr />

            {/* TOTAL HARVEST VALUE */}
            <h3>🌸 Total Harvest Value</h3>

            {totalHarvestValue ? (
              <>
                <p className="result-value">
                  {formatPrice(totalHarvestValue.min)}

                  {totalHarvestValue.max !== totalHarvestValue.min
                    ? ' – ' + formatPrice(totalHarvestValue.max)
                    : ''}

                  {' '}Coins
                </p>

                <small>
                  Based on {formatHarvestQuantity(harvestQuantity)}
                  {' '}crops per harvest.
                </small>
              </>
            ) : (
              <p className="result-value">
                Awaiting verified harvest quantities
              </p>
            )}

          </div>
        )}

      </div>

      {/* SEO INFORMATION */}
      <section className="seo-intro">
        <h2>How Does the Magic Garden Crop Calculator Work?</h2>

        <p>
          This free Magic Garden calculator helps you estimate
          the selling value of your crops using their base sell
          price, crop size, and selected mutations.
        </p>

        <h3>Calculate Crop Mutation Values</h3>

        <p>
          Different crop mutations can increase the value of
          your harvest. Select mutations such as Frozen,
          Thunderstruck, Dawnlit, Amberlit, Gold, and Rainbow
          to see how they affect your crop's selling price.
        </p>

        <h3>Compare Crop Sizes and Harvest Values</h3>

        <p>
          Crop size also affects selling value. Enter your
          crop's size to estimate its individual selling price
          and, when harvest quantities are available, the
          potential value of your entire harvest.
        </p>

        <h3>Explore More Magic Garden Tools</h3>

        <p>
          Looking for more ways to improve your garden?
          Explore the crop database to compare plants, check
          seed prices, discover pet foods, and learn about
          pet abilities.
        </p>
      </section>

    </div>
  )
}

export default CropCalculator

