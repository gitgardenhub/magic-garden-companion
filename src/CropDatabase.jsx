import { useMemo, useState } from 'react'
import { crops } from './crops'

// Pet food data, checked against the Magic Garden Wiki.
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
  ],

  'Frostlight Egg': [
    { name: 'Hedgehog', foods: ['Apple', 'Beet', 'Snowdrop', 'Potato'] },
    { name: 'Puffin', foods: ['Gentian', 'Poinsettia', 'Leek', 'Holly'] },
    { name: 'Muskox', foods: ['Pine Tree', 'Mushroom', 'Cardoon', 'Douglas Fir'] }
  ]
}

// Build a list of animals that eat each crop.
const animalsByFood = {}

Object.values(petGroups).forEach(pets => {
  pets.forEach(pet => {
    pet.foods.forEach(food => {
      if (!animalsByFood[food]) {
        animalsByFood[food] = []
      }

      if (!animalsByFood[food].includes(pet.name)) {
        animalsByFood[food].push(pet.name)
      }
    })
  })
})

// Alphabetize animal names.
Object.values(animalsByFood).forEach(animals => {
  animals.sort((a, b) => a.localeCompare(b))
})

function formatPrice(value) {
  if (value == null) return 'Unknown'
  return `${value.toLocaleString('en-US')} coins`
}

function CropDatabase() {
  const [search, setSearch] = useState('')
  const [harvestFilter, setHarvestFilter] = useState('all')

  // Filter crops and always display them alphabetically.
  const filteredCrops = useMemo(() => {
    let result = [...crops]

    if (search.trim()) {
      const query = search.toLowerCase().trim()

      result = result.filter(crop =>
        crop.name.toLowerCase().includes(query)
      )
    }

    if (harvestFilter !== 'all') {
      result = result.filter(crop =>
        crop.harvestType?.toLowerCase() === harvestFilter
      )
    }

    return result.sort((a, b) =>
      a.name.localeCompare(b.name)
    )
  }, [search, harvestFilter])

  const source = crops.find(crop => crop.verification?.source)
    ?.verification?.source

  const lastVerified = crops.find(crop => crop.verification?.lastVerified)
    ?.verification?.lastVerified

  return (
    <main className="database-page">

      <section className="database-heading">
        <h1>🌱 Magic Garden Crop Database</h1>
        <p>
          Explore Magic Garden crop prices, harvest types, seed sources,
          and which pets eat each crop.
        </p>
      </section>

      {/* SEARCH AND FILTERS */}
      <div className="database-controls">

        <input
          className="database-search"
          type="text"
          list="crop-options"
          placeholder="Search or select a crop..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label="Search or select a crop"
        />

        <datalist id="crop-options">
          {[...crops]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(crop => (
              <option key={crop.id} value={crop.name} />
            ))}
        </datalist>

        <select
          value={harvestFilter}
          onChange={e => setHarvestFilter(e.target.value)}
          aria-label="Filter by harvest type"
        >
          <option value="all">All Harvest Types</option>
          <option value="single">Single Harvest</option>
          <option value="multiple">Multiple Harvest</option>
          <option value="patch">Patch Harvest</option>
        </select>

      </div>

      <div className="database-count">
        Showing {filteredCrops.length} of {crops.length} crops
      </div>

      {/* CROP CARDS */}
      {filteredCrops.length > 0 ? (

        <div className="crop-grid">

          {filteredCrops.map(crop => {
            const animals = animalsByFood[crop.name] || []

            return (
              <article className="crop-card" key={crop.id}>

                <div className="crop-card-top">
                  <h2>{crop.name}</h2>

                  <span className="status">
                    {crop.harvestType || 'Unknown'}
                  </span>
                </div>

                <div className="crop-details">

                  <p>
                    <strong>Seed Price:</strong>
                    {' '}{formatPrice(crop.seedPrice)}
                  </p>

                  <p>
                    <strong>Seed Source:</strong>
                    {' '}{crop.seedSource || 'Unknown'}
                  </p>

                </div>

                {crop.notes && (
                  <p className="crop-notes">
                    {crop.notes}
                  </p>
                )}

                {crop.dataIssues?.length > 0 && (
                  <p className="crop-notes">
                    Data note: {crop.dataIssues.join(' ')}
                  </p>
                )}

                <div className="crop-animals">

                  <strong>🐾 Animals that eat this:</strong>

                  {animals.length > 0 ? (
                    <div className="animal-tags">
                      {animals.join(', ')}
                    </div>
                  ) : (
                    <p>No listed pets eat this crop.</p>
                  )}

                </div>

              </article>
            )
          })}

        </div>

      ) : (

        <div className="empty-state">
          <p>No crops found. Try another search.</p>
        </div>

      )}

      {/* SHARED DATA VERIFICATION NOTE */}
      <div className="database-data-note">

        <p>
          <strong>Data verification:</strong> Wiki-enriched data;
          gameplay values have not all been independently verified.
        </p>

        {source && <p>Source: {source}</p>}

        {lastVerified && <p>Last checked: {lastVerified}</p>}

      </div>

    </main>
  )
}

export default CropDatabase