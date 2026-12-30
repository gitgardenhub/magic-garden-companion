import { useMemo, useState } from 'react'
import { allFoods, allPets, petsByFood } from './pets'
import { AnimatedPaw, PawIcon, SproutIcon } from './Icons'
import SearchableSelect from './SearchableSelect'

const MAX_PET_SLOTS = 6

const petMap = new Map(allPets.map((pet) => [pet.name, pet]))

function formatEggs(eggs) {
  return Array.isArray(eggs) && eggs.length > 0 ? eggs.join(' · ') : ''
}

function PetFeedingPlanner() {
  const [mode, setMode] = useState('pet')
  const [petSlots, setPetSlots] = useState([''])
  const [selectedFood, setSelectedFood] = useState('')

  const activePets = useMemo(() => {
    const uniqueNames = [...new Set(petSlots.filter(Boolean))]
    return uniqueNames.map((name) => petMap.get(name)).filter(Boolean)
  }, [petSlots])

  const combinedFoods = useMemo(() => {
    if (activePets.length === 0) return []

    const counts = new Map()
    activePets.forEach((pet) => {
      pet.foods.forEach((food) => {
        if (!counts.has(food)) {
          counts.set(food, { food, eatenBy: [] })
        }
        counts.get(food).eatenBy.push(pet.name)
      })
    })

    return [...counts.values()].sort((a, b) => {
      if (b.eatenBy.length !== a.eatenBy.length) {
        return b.eatenBy.length - a.eatenBy.length
      }
      return a.food.localeCompare(b.food)
    })
  }, [activePets])

  const foodOptions = useMemo(
    () =>
      allFoods.map((food) => {
        const count = (petsByFood[food] || []).length
        return {
          value: food,
          label: food,
          meta: `${count} ${count === 1 ? 'pet' : 'pets'}`,
        }
      }),
    []
  )

  const petsForSelectedFood = useMemo(() => {
    if (!selectedFood) return []
    return petsByFood[selectedFood] || []
  }, [selectedFood])

  function handleSlotChange(index, value) {
    setPetSlots((prev) => prev.map((item, i) => (i === index ? value : item)))
  }

  function handleAddSlot() {
    if (petSlots.length < MAX_PET_SLOTS) {
      setPetSlots((prev) => [...prev, ''])
    }
  }

  function handleRemoveSlot(index) {
    setPetSlots((prev) => {
      if (prev.length === 1) return ['']
      return prev.filter((_, i) => i !== index)
    })
  }

  function handleResetPets() {
    setPetSlots([''])
  }

  function jumpToFood(foodName) {
    setSelectedFood(foodName)
    setMode('food')
  }

  function jumpToPet(petName) {
    setPetSlots([petName])
    setMode('pet')
  }

  const isMultiPet = activePets.length > 1
  const sharedCount = combinedFoods.filter(
    (item) => item.eatenBy.length > 1
  ).length

  return (
    <main className="pet-planner-page">
      <section className="page-heading">
        <AnimatedPaw />
        <h1>Pet Food Guide</h1>
        <p>Pick a pet to see its diet, or pick a crop to see who eats it.</p>
      </section>

      <div className="glass-card pet-lookup-card">
        <div className="pet-mode-switch">
          <div className="view-toggle" role="tablist" aria-label="Lookup mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'pet'}
              className={`view-toggle-btn ${mode === 'pet' ? 'active' : ''}`}
              onClick={() => setMode('pet')}
            >
              <PawIcon size={15} /> By Pet
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'food'}
              className={`view-toggle-btn ${mode === 'food' ? 'active' : ''}`}
              onClick={() => setMode('food')}
            >
              <SproutIcon size={15} /> By Food
            </button>
          </div>
        </div>

        {mode === 'pet' ? (
          <>
            <div className="pet-select-stack">
              {petSlots.map((slotValue, index) => {
                const slotOptions = allPets.map((pet) => {
                  const chosenElsewhere =
                    pet.name !== slotValue && petSlots.includes(pet.name)
                  return {
                    value: pet.name,
                    label: pet.name,
                    meta: chosenElsewhere
                      ? 'Already selected'
                      : formatEggs(pet.eggs),
                    disabled: chosenElsewhere,
                  }
                })

                return (
                  <div
                    key={index}
                    className={`pet-select-row ${petSlots.length > 1 ? 'has-remove' : ''}`}
                  >
                    <SearchableSelect
                      options={slotOptions}
                      value={slotValue}
                      onChange={(nextVal) => handleSlotChange(index, nextVal)}
                      placeholder={
                        index === 0
                          ? 'Search or select a pet...'
                          : `Search or select pet ${index + 1}...`
                      }
                      ariaLabel={
                        petSlots.length > 1
                          ? `Select pet ${index + 1}`
                          : 'Select a pet'
                      }
                      emptyText="No matching pets"
                    />

                    {petSlots.length > 1 && (
                      <button
                        type="button"
                        className="remove-pet-button"
                        onClick={() => handleRemoveSlot(index)}
                        aria-label={`Remove pet ${index + 1}`}
                      >
                        ×
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="pet-actions-row">
              {petSlots.length < MAX_PET_SLOTS ? (
                <button
                  type="button"
                  className="pet-text-action"
                  onClick={handleAddSlot}
                >
                  + Add another pet
                </button>
              ) : (
                <span />
              )}

              {(activePets.length > 0 || petSlots.length > 1) && (
                <button
                  type="button"
                  className="clear-button"
                  onClick={handleResetPets}
                >
                  Clear
                </button>
              )}
            </div>

            <div className="pet-results-section">
              {activePets.length > 0 ? (
                <>
                  <div className="pet-results-header">
                    <h2>
                      {activePets.length === 1
                        ? `${activePets[0].name} eats ${combinedFoods.length} ${
                            combinedFoods.length === 1 ? 'crop' : 'crops'
                          }`
                        : `${combinedFoods.length} crops for your ${activePets.length} pets`}
                    </h2>
                    <p>
                      {isMultiPet && sharedCount > 0
                        ? `${sharedCount} shared ${
                            sharedCount === 1 ? 'crop' : 'crops'
                          } highlighted first · click any crop to see all pets that eat it`
                        : activePets.length === 1 &&
                            formatEggs(activePets[0].eggs)
                          ? `${formatEggs(activePets[0].eggs)} · click any crop to see other pets that eat it`
                          : 'Click any crop to see all pets that eat it'}
                    </p>
                  </div>

                  {combinedFoods.length > 0 ? (
                    <div className="pet-result-grid">
                      {combinedFoods.map(({ food, eatenBy }) => {
                        const isShared = isMultiPet && eatenBy.length > 1
                        const feedsAll =
                          isMultiPet && eatenBy.length === activePets.length

                        return (
                          <button
                            key={food}
                            type="button"
                            className={`food-tag-chip ${isShared ? 'is-shared' : ''}`}
                            onClick={() => jumpToFood(food)}
                          >
                            <div className="food-tag-top">
                              <span className="food-tag-name">{food}</span>
                              {isShared && (
                                <span className="shared-badge">
                                  {feedsAll
                                    ? `All ${activePets.length}`
                                    : `${eatenBy.length} pets`}
                                </span>
                              )}
                            </div>
                            {isMultiPet && (
                              <span className="food-tag-sub">
                                {eatenBy.join(', ')}
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="inline-empty-state">
                      <p>No foods listed for this selection yet.</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="inline-empty-state">
                  <p>Pick a pet above to see what it eats.</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="pet-select-stack">
              <div className="pet-select-row">
                <SearchableSelect
                  options={foodOptions}
                  value={selectedFood}
                  onChange={setSelectedFood}
                  placeholder="Search or select a crop..."
                  ariaLabel="Select a crop or food"
                  emptyText="No matching crops"
                />
              </div>
            </div>

            {selectedFood && (
              <div className="pet-actions-row pet-actions-end">
                <button
                  type="button"
                  className="clear-button"
                  onClick={() => setSelectedFood('')}
                >
                  Clear
                </button>
              </div>
            )}

            <div className="pet-results-section">
              {selectedFood ? (
                <>
                  <div className="pet-results-header">
                    <h2>
                      {petsForSelectedFood.length}{' '}
                      {petsForSelectedFood.length === 1 ? 'pet eats' : 'pets eat'}{' '}
                      {selectedFood}
                    </h2>
                    <p>Click any pet to see its full diet</p>
                  </div>

                  {petsForSelectedFood.length > 0 ? (
                    <div className="pet-result-grid">
                      {petsForSelectedFood.map((pet) => {
                        const eggs = formatEggs(pet.eggs)
                        return (
                          <button
                            key={pet.name}
                            type="button"
                            className="pet-result-chip"
                            onClick={() => jumpToPet(pet.name)}
                          >
                            <span className="food-pet-name">{pet.name}</span>
                            {eggs && (
                              <span className="food-pet-egg">{eggs}</span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="inline-empty-state">
                      <p>No pets eat {selectedFood}.</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="inline-empty-state">
                  <p>Pick a crop above to see which pets eat it.</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default PetFeedingPlanner