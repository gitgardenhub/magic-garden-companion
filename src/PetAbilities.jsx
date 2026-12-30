import { useMemo, useState } from 'react'
import { abilityData, allPets, petsWithAbilities } from './pets'
import { AnimatedMagicWand, PawIcon, SparkleIcon, WandIcon } from './Icons'
import SearchableSelect from './SearchableSelect'

const GENERIC_PETS = new Set(['Gold-mutated pet', 'Rainbow-mutated pet'])

const petEggsByName = new Map(
  allPets.map((pet) => [pet.name, pet.eggs || []])
)

const abilityByName = new Map(
  abilityData.map((ability) => [ability.name, ability])
)

const abilitiesByPet = new Map()
abilityData.forEach((ability) => {
  ability.pets.forEach((petEntry) => {
    if (GENERIC_PETS.has(petEntry.name)) return
    if (!abilitiesByPet.has(petEntry.name)) {
      abilitiesByPet.set(petEntry.name, [])
    }
    abilitiesByPet.get(petEntry.name).push({
      name: ability.name,
      description: ability.description,
      details: petEntry.details,
      totalPets: ability.pets.length,
    })
  })
})

abilitiesByPet.forEach((list) => {
  list.sort((a, b) => a.name.localeCompare(b.name))
})

function formatEggs(petName) {
  const eggs = petEggsByName.get(petName)
  return eggs && eggs.length > 0 ? eggs.join(' · ') : ''
}

function PetAbilities() {
  const [mode, setMode] = useState('pet')
  const [selectedPet, setSelectedPet] = useState('')
  const [selectedAbility, setSelectedAbility] = useState('')

  const petOptions = useMemo(
    () =>
      petsWithAbilities.map((petName) => ({
        value: petName,
        label: petName,
        meta: formatEggs(petName),
      })),
    []
  )

  const abilityOptions = useMemo(
    () =>
      abilityData.map((ability) => ({
        value: ability.name,
        label: ability.name,
        meta: `${ability.pets.length} ${ability.pets.length === 1 ? 'pet' : 'pets'}`,
      })),
    []
  )

  const petAbilities = useMemo(
    () => (selectedPet ? abilitiesByPet.get(selectedPet) || [] : []),
    [selectedPet]
  )

  const activeAbility = useMemo(
    () => (selectedAbility ? abilityByName.get(selectedAbility) || null : null),
    [selectedAbility]
  )

  function jumpToAbility(abilityName) {
    setSelectedAbility(abilityName)
    setMode('ability')
  }

  function jumpToPet(petName) {
    if (GENERIC_PETS.has(petName)) return
    setSelectedPet(petName)
    setMode('pet')
  }

  const selectedPetEggs = selectedPet ? formatEggs(selectedPet) : ''

  return (
    <main className="pet-planner-page">
      <section className="page-heading">
        <AnimatedMagicWand />
        <h1>Pet Abilities</h1>
        <p>Pick a pet to see its abilities, or pick an ability to see who has it.</p>
      </section>

      <div className="glass-card pet-lookup-card">
        <div className="pet-mode-switch">
          <div className="view-toggle" role="tablist" aria-label="Ability lookup mode">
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
              aria-selected={mode === 'ability'}
              className={`view-toggle-btn ${mode === 'ability' ? 'active' : ''}`}
              onClick={() => setMode('ability')}
            >
              <WandIcon size={15} /> By Ability
            </button>
          </div>
        </div>

        {mode === 'pet' ? (
          <>
            <div className="pet-select-stack">
              <div className="pet-select-row">
                <SearchableSelect
                  options={petOptions}
                  value={selectedPet}
                  onChange={setSelectedPet}
                  placeholder="Search or select a pet..."
                  ariaLabel="Select a pet"
                  emptyText="No matching pets"
                />
              </div>
            </div>

            {selectedPet && (
              <div className="pet-actions-row pet-actions-end">
                <button
                  type="button"
                  className="clear-button"
                  onClick={() => setSelectedPet('')}
                >
                  Clear
                </button>
              </div>
            )}

            <div className="pet-results-section">
              {selectedPet ? (
                <>
                  <div className="pet-results-header">
                    <h2>
                      {selectedPet} — {petAbilities.length}{' '}
                      {petAbilities.length === 1 ? 'ability' : 'abilities'}
                    </h2>
                    <p>
                      {selectedPetEggs
                        ? `${selectedPetEggs} · click any ability to compare other pets`
                        : 'Click any ability to compare other pets'}
                    </p>
                  </div>

                  <div className="ability-result-list">
                    {petAbilities.map((ability) => {
                      const otherCount = Math.max(0, ability.totalPets - 1)

                      return (
                        <button
                          key={ability.name}
                          type="button"
                          className="ability-result-card"
                          onClick={() => jumpToAbility(ability.name)}
                        >
                          <div className="ability-card-top">
                            <span className="ability-card-title">
                              <SparkleIcon size={15} /> {ability.name}
                            </span>
                            <span className="ability-count-pill">
                              {otherCount === 0
                                ? 'Unique'
                                : `+${otherCount} ${otherCount === 1 ? 'other pet' : 'other pets'}`}
                            </span>
                          </div>
                          {ability.details && (
                            <p className="ability-card-stats">{ability.details}</p>
                          )}
                          {ability.description && (
                            <p className="ability-card-desc">
                              {ability.description}
                            </p>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </>
              ) : (
                <div className="inline-empty-state">
                  <p>Pick a pet above to see its abilities.</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="pet-select-stack">
              <div className="pet-select-row">
                <SearchableSelect
                  options={abilityOptions}
                  value={selectedAbility}
                  onChange={setSelectedAbility}
                  placeholder="Search or select an ability..."
                  ariaLabel="Select an ability"
                  emptyText="No matching abilities"
                />
              </div>
            </div>

            {selectedAbility && (
              <div className="pet-actions-row pet-actions-end">
                <button
                  type="button"
                  className="clear-button"
                  onClick={() => setSelectedAbility('')}
                >
                  Clear
                </button>
              </div>
            )}

            <div className="pet-results-section">
              {activeAbility ? (
                <>
                  <div className="pet-results-header">
                    <h2>{activeAbility.name}</h2>
                    <p>
                      {activeAbility.pets.length}{' '}
                      {activeAbility.pets.length === 1 ? 'pet has' : 'pets have'} this
                      ability
                      {!activeAbility.pets.every((p) => GENERIC_PETS.has(p.name))
                        ? ' · click any pet to view its full kit'
                        : ''}
                    </p>
                  </div>

                  {activeAbility.description && (
                    <div className="ability-detail-banner">
                      <SparkleIcon size={16} />
                      <p>{activeAbility.description}</p>
                    </div>
                  )}

                  <div className="ability-result-list">
                    {activeAbility.pets.map((petEntry) => {
                      const isGeneric = GENERIC_PETS.has(petEntry.name)
                      const eggs = formatEggs(petEntry.name)

                      if (isGeneric) {
                        return (
                          <div
                            key={petEntry.name}
                            className="ability-result-card ability-card-static"
                          >
                            <div className="ability-card-top">
                              <span className="ability-card-title">
                                {petEntry.name}
                              </span>
                              <span className="ability-count-pill">Any mutated pet</span>
                            </div>
                            {petEntry.details && (
                              <p className="ability-card-stats">{petEntry.details}</p>
                            )}
                          </div>
                        )
                      }

                      return (
                        <button
                          key={petEntry.name}
                          type="button"
                          className="ability-result-card"
                          onClick={() => jumpToPet(petEntry.name)}
                        >
                          <div className="ability-card-top">
                            <span className="ability-card-title">
                              {petEntry.name}
                            </span>
                            {eggs && (
                              <span className="ability-count-pill">{eggs}</span>
                            )}
                          </div>
                          {petEntry.details && (
                            <p className="ability-card-stats">{petEntry.details}</p>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </>
              ) : (
                <div className="inline-empty-state">
                  <p>Pick an ability above to see which pets have it.</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default PetAbilities