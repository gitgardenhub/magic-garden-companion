import { useState } from 'react'


const petGroups = {
  'Common Egg': [
    { name: 'Worm', foods: ['Carrot', 'Strawberry', 'Tomato', 'Apple', 'Aloe'] },
    { name: 'Snail', foods: ['Tomato', 'Chrysanthemum', 'Daffodil', 'Corn', 'Blueberry'] },
    { name: 'Bee', foods: ['Strawberry', 'Lily', 'Chrysanthemum', 'Daffodil', 'Blueberry'] }
  ],

  'Uncommon Egg': [
    { name: 'Chicken', foods: ['Aloe', 'Watermelon', 'Pumpkin', 'Corn'] },
    { name: 'Bunny', foods: ['Carrot', 'Strawberry', 'Apple', 'Tulip', 'Blueberry'] },
    { name: 'Dragonfly', foods: ['Apple', 'Tulip', 'Echeveria'] }
  ],

  'Rare Egg': [
    { name: 'Pig', foods: ['Watermelon', 'Mushroom', 'Pumpkin', 'Bamboo', 'Eggplant'] },
    { name: 'Cow', foods: ['Coconut', 'Banana', 'Mushroom', "Burro's Tail"] },
    { name: 'Turkey', foods: ['Fava Bean', 'Corn', 'Squash'] }
  ],

  'Snow / Winter Egg': [
    { name: 'Snow Fox', foods: ['Echeveria', 'Grape', 'Squash'] },
    { name: 'Stoat', foods: ['Cactus', 'Banana', 'Pepper'] },
    { name: 'Caribou', foods: ['Camellia', 'Mushroom', "Burro's Tail"] }
  ],

  'Legendary Egg': [
    { name: 'Squirrel', foods: ['Banana', 'Pumpkin', 'Grape'] },
    { name: 'Turtle', foods: ['Watermelon', 'Bamboo', "Burro's Tail", 'Pepper'] },
    { name: 'Goat', foods: ['Coconut', 'Camellia', 'Pumpkin', 'Pepper', 'Passion Fruit'] }
  ],

  'Dawn Egg': [
    { name: 'Sheep', foods: ['Fava Bean', 'Cabbage', 'Clover', 'Four-Leaf Clover'] },
    { name: 'Horse', foods: ['Gentian', 'Echeveria', 'Squash'] },
    { name: 'Ostrich', foods: ['Peach', 'Violet Cort', 'Date', 'Eggplant'] }
  ],

  'Horse Egg': [
    { name: 'Pony', foods: ['Pear', 'Coconut', 'Beet'] },
    { name: 'Horse', foods: ['Gentian', 'Echeveria', 'Squash'] },
    { name: 'Fire Horse', foods: ['Cacao', 'Poinsettia', 'Dragon Fruit'] }
  ],

  'Thunder Egg': [
    { name: 'Bat', foods: ['Delphinium', 'Cabbage', 'Clover'] },
    { name: 'Platypus', foods: ['Pear', 'Leek', 'Cattail'] },
    { name: 'Thunder Wolf', foods: ['Dragon Fruit', 'Date', 'Prickly Pear'] }
  ],

  'Spooky Egg': [
    { name: 'Snake', foods: ['Cactus', 'Prickly Pear', 'Cardoon', 'Foxfire'] },
    { name: 'Moth', foods: ['Lily', 'Saffron', 'Lavender', 'Ghost Plant'] },
    { name: 'Toad', foods: ['Leek', 'Habanero', 'Persimmon', 'Deadly Nightshade'] }
  ],

  'Mythical Egg': [
    { name: 'Butterfly', foods: ['Lily', 'Grape', 'Daffodil', 'Lemon', 'Sunflower'] },
    { name: 'Peacock', foods: ['Cactus', 'Sunflower', 'Lychee'] },
    { name: 'Capybara', foods: ['Passion Fruit', 'Dragon Fruit', 'Lemon', 'Lychee'] }
  ],

  'Amber Egg': [
    { name: 'Rooster', foods: ['Corn', 'Daisy', 'Cardoon', 'Habanero'] },
    { name: 'Red Fox', foods: ['Peach', 'Violet Cort', 'Prickly Pear', 'Persimmon'] },
    { name: 'Fire Horse', foods: ['Cacao', 'Poinsettia', 'Dragon Fruit'] },
    { name: 'Phoenix', foods: ['Cacao', 'Dragon Fruit', 'Saffron', 'Milkcap', 'Marigold'] }
  ]
}

// Combine pets that can hatch from multiple eggs.
// Each pet appears only once in the pet dropdown.

const petMap = new Map()

Object.entries(petGroups).forEach(([egg, pets]) => {
  pets.forEach(pet => {
    if (!petMap.has(pet.name)) {
      petMap.set(pet.name, {
        ...pet,
        eggs: [egg]
      })
    } else {
      petMap.get(pet.name).eggs.push(egg)
    }
  })
})

const allPets = Array.from(petMap.values()).sort(
  (a, b) => a.name.localeCompare(b.name)
)

// Create a complete list of unique foods for the food lookup.

const allFoods = [
  ...new Set(
    Object.values(petGroups).flatMap(pets =>
      pets.flatMap(pet => pet.foods)
    )
  )
].sort((a, b) => a.localeCompare(b))

function PetFeedingPlanner() {
  const [petSlots, setPetSlots] = useState([
    { id: 1, pet: '' }
  ])

  const [nextId, setNextId] = useState(2)
  const [availableFoods, setAvailableFoods] = useState([])
  const [selectedFood, setSelectedFood] = useState('')

  const selectedPets = petSlots
    .filter(slot => slot.pet)
    .map(slot => ({
      ...allPets.find(pet => pet.name === slot.pet),
      id: slot.id
    }))

  // Combine all selected pet diets without duplicate plants.

  const foodMap = {}

  selectedPets.forEach(pet => {
    pet.foods.forEach(food => {
      if (!foodMap[food]) {
        foodMap[food] = []
      }

      foodMap[food].push(pet.name)
    })
  })

  const foodList = Object.keys(foodMap).sort()

  const coveredCount = foodList.filter(
    food => availableFoods.includes(food)
  ).length

  const remainingCount = foodList.length - coveredCount

  // Find all animals that eat the selected food,
  // keeping them organized by their egg type.

  const animalsForSelectedFood = selectedFood
    ? Object.entries(petGroups)
        .map(([egg, pets]) => ({
          egg,
          animals: pets.filter(pet =>
            pet.foods.includes(selectedFood)
          )
        }))
        .filter(group => group.animals.length > 0)
    : []

  function addPet() {
    setPetSlots(previous => [
      ...previous,
      { id: nextId, pet: '' }
    ])

    setNextId(previous => previous + 1)
  }

  function updatePet(id, petName) {
    setPetSlots(previous =>
      previous.map(slot =>
        slot.id === id
          ? { ...slot, pet: petName }
          : slot
      )
    )
  }

  function removePet(id) {
    setPetSlots(previous =>
      previous.filter(slot => slot.id !== id)
    )
  }

  function toggleFood(food) {
    setAvailableFoods(previous =>
      previous.includes(food)
        ? previous.filter(item => item !== food)
        : [...previous, food]
    )
  }

  return (
    <main className="pet-planner-page">

      <section className="pet-planner-heading">
        <p className="eyebrow">A LITTLE HELP FOR YOUR PETS</p>

        <h1>🐾 Pet Food</h1>

        <p>
          Find out what your pets eat, plan your garden,
          and discover which animals enjoy each plant.
        </p>
      </section>

      {/* PET COLLECTION AND FOOD LOOKUP */}

      <div
        className="pet-selection-layout"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          alignItems: 'start'
        }}
      >

        {/* PET COLLECTION */}

        <section className="pet-selection-card">

          <h2>🐰 Your Pet Collection</h2>

          <p>
            Add as many pets as you need! You can include
            your entire collection, even pets you rotate
            between different teams.
          </p>

          <div className="pet-slots">

            {petSlots.map((slot, index) => (
              <div className="pet-slot" key={slot.id}>

                <label>
                  Pet {index + 1}
                </label>

                <select
                  value={slot.pet}
                  onChange={e =>
                    updatePet(slot.id, e.target.value)
                  }
                >
                  <option value="">Choose a pet...</option>

                  {allPets.map(pet => (
                    <option
                      value={pet.name}
                      key={pet.name}
                    >
                      {pet.name} — {pet.eggs.join(' / ')}
                    </option>
                  ))}

                </select>

                <button
                  className="remove-pet-button"
                  onClick={() => removePet(slot.id)}
                  aria-label={`Remove pet ${index + 1}`}
                >
                  ✕
                </button>

              </div>
            ))}

          </div>

          <button
            className="add-pet-button"
            onClick={addPet}
          >
            + Add Another Pet
          </button>

        </section>

        {/* FOOD LOOKUP */}

        <section className="pet-selection-card">

          <h2>🌱 What Eats This Food?</h2>

          <p>
            Choose a plant to discover which animals
            eat it and which eggs they come from.
          </p>

          <div className="pet-slot">
            <label htmlFor="food-lookup">
              Choose a Food
            </label>

            <select
              id="food-lookup"
              value={selectedFood}
              onChange={e => setSelectedFood(e.target.value)}
            >
              <option value="">Choose a food...</option>

              {allFoods.map(food => (
                <option value={food} key={food}>
                  {food}
                </option>
              ))}

            </select>
          </div>

          {selectedFood && (

            <div style={{ marginTop: '20px' }}>

              <h3>
                🐾 Animals that eat {selectedFood}
              </h3>

              {animalsForSelectedFood.map(group => (

                <div
                  key={group.egg}
                  style={{ marginTop: '16px' }}
                >

                  <h4>{group.egg}</h4>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px'
                    }}
                  >
                    {group.animals.map((animal, index) => (
                      <span
                        key={`${animal.name}-${index}`}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '20px',
                          background: '#fce8f2',
                          color: '#7c3860',
                          fontWeight: '600'
                        }}
                      >
                        🐾 {animal.name}
                      </span>
                    ))}
                  </div>

                </div>

              ))}

            </div>

          )}

          {!selectedFood && (
            <div className="pet-empty-state">
              <span>🌷</span>
              <p>
                Pick a food above to see which animals eat it!
              </p>
            </div>
          )}

        </section>

      </div>

      {/* PET FOOD SUMMARY */}

      {selectedPets.length > 0 && (

        <>

          <section className="pet-summary">

            <div className="summary-box">
              <span>🐾</span>
              <strong>{selectedPets.length}</strong>
              <p>Pets Selected</p>
            </div>

            <div className="summary-box">
              <span>🌱</span>
              <strong>{foodList.length}</strong>
              <p>Unique Plants Needed</p>
            </div>

            <div className="summary-box">
              <span>✅</span>
              <strong>{coveredCount}</strong>
              <p>Already Growing</p>
            </div>

            <div className="summary-box">
              <span>🌸</span>
              <strong>{remainingCount}</strong>
              <p>Still Needed</p>
            </div>

          </section>

          <section className="pet-food-card">

            <div className="pet-food-heading">
              <h2>🌱 Your Garden Food List</h2>

              <p>
                Check off the plants you already have
                growing or available in your garden.
              </p>
            </div>

            <div className="food-list">

              {foodList.map(food => (
                <label
                  className={`food-item ${
                    availableFoods.includes(food)
                      ? 'food-available'
                      : ''
                  }`}
                  key={food}
                >

                  <input
                    type="checkbox"
                    checked={availableFoods.includes(food)}
                    onChange={() => toggleFood(food)}
                  />

                  <div className="food-info">
                    <strong>{food}</strong>

                    <small>
                      Needed by: {foodMap[food].join(', ')}
                    </small>
                  </div>

                  <span className="food-status">
                    {availableFoods.includes(food)
                      ? 'Growing ✓'
                      : 'Need to grow'}
                  </span>

                </label>
              ))}

            </div>

          </section>

        </>

      )}

      {selectedPets.length === 0 && (
        <div className="pet-empty-state">
          <span>🌷</span>
          <h2>Your garden is waiting!</h2>
          <p>
            Choose your pets above to see which plants
            you'll need to keep them fed.
          </p>
        </div>
      )}

    </main>
  )
}

export default PetFeedingPlanner