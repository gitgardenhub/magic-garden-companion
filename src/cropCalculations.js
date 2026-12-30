export const MUTATION_MULTIPLIERS = {
  Wet: 2,
  Chilled: 2,
  Frozen: 6,
  Thunderstruck: 5,
  Thundercharged: 7,
  Dawnlit: 4,
  Dawnbound: 7,
  Amberlit: 6,
  Amberbound: 10,
  Gold: 25,
  Rainbow: 50,
}

export const MUTATION_GROUPS = {
  weather: ['Wet', 'Chilled', 'Frozen', 'Thunderstruck', 'Thundercharged'],
  lunar: ['Dawnlit', 'Dawnbound', 'Amberlit', 'Amberbound'],
  color: ['Gold', 'Rainbow'],
}

export const FRIEND_BOOST_OPTIONS = [0, 10, 20, 30, 40, 50]

function cleanFloat(value) {
  return Number(value.toPrecision(12))
}

export function calculateMutationMultiplier(selectedMutations = []) {
  const selected = Array.from(new Set(selectedMutations.filter(Boolean)))
  const errors = []

  const unknown = selected.filter((m) => MUTATION_MULTIPLIERS[m] == null)
  if (unknown.length > 0) {
    errors.push(`Unknown mutation: ${unknown.join(', ')}`)
  }

  const weather = selected.filter((m) => MUTATION_GROUPS.weather.includes(m))
  const lunar = selected.filter((m) => MUTATION_GROUPS.lunar.includes(m))
  const color = selected.filter((m) => MUTATION_GROUPS.color.includes(m))

  if (weather.length > 1) errors.push('Only one weather mutation is allowed.')
  if (lunar.length > 1) errors.push('Only one Dawn/Amber mutation is allowed.')
  if (color.length > 1) errors.push('Gold and Rainbow cannot be combined.')

  if (errors.length > 0) {
    return { valid: false, multiplier: null, errors }
  }

  const weatherMultiplier = weather.length ? MUTATION_MULTIPLIERS[weather[0]] : 1
  const lunarMultiplier = lunar.length ? MUTATION_MULTIPLIERS[lunar[0]] : 1
  const colorMultiplier = color.length ? MUTATION_MULTIPLIERS[color[0]] : 1

  const conditionMultiplier = weatherMultiplier + lunarMultiplier - 1
  const multiplier = conditionMultiplier * colorMultiplier

  return {
    valid: true,
    multiplier,
    weatherMultiplier,
    lunarMultiplier,
    colorMultiplier,
    errors: [],
  }
}

export function calculateSizeMultiplier(crop, size) {
  const cropSize = Number(size)

  if (!crop || size === '' || !Number.isFinite(cropSize) || cropSize < 50 || cropSize > 100) {
    return {
      valid: false,
      multiplier: null,
      errors: ['Crop size must be between 50 and 100.'],
    }
  }

  const sizeProgress = (cropSize - 50) / 50

  if (crop.baseWeightKg != null && crop.maxWeightKg != null) {
    const baseWeight = Number(crop.baseWeightKg)
    const maxWeight = Number(crop.maxWeightKg)

    if (Number.isFinite(baseWeight) && Number.isFinite(maxWeight) && baseWeight > 0 && maxWeight >= baseWeight) {
      const weightKg = cleanFloat(baseWeight + (maxWeight - baseWeight) * sizeProgress)
      const multiplier = cleanFloat(weightKg / baseWeight)

      return {
        valid: true,
        multiplier,
        weightKg,
        baseWeightKg: baseWeight,
        maxWeightKg: maxWeight,
        method: 'weight',
        errors: [],
      }
    }
  }

  if (crop.maxSizeMultiplier != null) {
    const maxMultiplier = Number(crop.maxSizeMultiplier)

    if (Number.isFinite(maxMultiplier) && maxMultiplier >= 1) {
      const multiplier = cleanFloat(1 + (maxMultiplier - 1) * sizeProgress)

      return {
        valid: true,
        multiplier,
        method: 'scale',
        errors: [],
      }
    }
  }

  return {
    valid: false,
    multiplier: null,
    errors: ['Crop size data is unavailable.'],
  }
}

export function calculateCropPrice(
  crop,
  size,
  selectedMutations = [],
  { friendBoostPercent = 0 } = {}
) {
  const basePrice = crop?.baseSellPrice != null ? Number(crop.baseSellPrice) : NaN

  if (!crop || !Number.isFinite(basePrice)) {
    return {
      valid: false,
      price: null,
      errors: ['Crop selling price is unavailable.'],
    }
  }

  const sizeResult = calculateSizeMultiplier(crop, size)
  const mutationResult = calculateMutationMultiplier(selectedMutations)
  const friendBoost = Number(friendBoostPercent) || 0

  const errors = [...sizeResult.errors, ...mutationResult.errors]
  if (friendBoost < 0 || friendBoost > 50) {
    errors.push('Friend boost must be between 0% and 50%.')
  }

  if (!sizeResult.valid || !mutationResult.valid || errors.length > 0) {
    return {
      valid: false,
      price: null,
      sizeResult,
      mutationResult,
      errors,
    }
  }

  const friendMultiplier = cleanFloat(1 + friendBoost / 100)
  const price = cleanFloat(
    basePrice *
      sizeResult.multiplier *
      mutationResult.multiplier *
      friendMultiplier
  )

  return {
    valid: true,
    basePrice,
    sizeMultiplier: sizeResult.multiplier,
    mutationMultiplier: mutationResult.multiplier,
    friendBoostPercent: friendBoost,
    friendMultiplier,
    price,
    sizeResult,
    mutationResult,
    errors: [],
  }
}