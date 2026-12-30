import { useEffect, useId, useMemo, useRef, useState } from 'react'

function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = 'Search or select...',
  ariaLabel = 'Search options',
  emptyText = 'No matches found',
}) {
  const listboxId = useId()
  const containerRef = useRef(null)
  const optionRefs = useRef([])

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) || null,
    [options, value]
  )

  const [query, setQuery] = useState(selectedOption?.label || '')
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)

  // Keep input text synced when value changes externally (e.g. clicking a chip or Clear)
  useEffect(() => {
    setQuery(selectedOption?.label || '')
  }, [selectedOption])

  // Close menu on outside click and restore the currently selected label
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false)
        setHighlightedIndex(-1)
        setQuery(selectedOption?.label || '')
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [selectedOption])

  const filteredOptions = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return options
    // If input matches the already-selected item, show the full list so switching is easy
    if (selectedOption && selectedOption.label.toLowerCase() === trimmed) {
      return options
    }
    return options.filter((opt) => {
      const labelMatch = opt.label.toLowerCase().includes(trimmed)
      const metaMatch = opt.meta
        ? opt.meta.toLowerCase().includes(trimmed)
        : false
      return labelMatch || metaMatch
    })
  }, [options, query, selectedOption])

  useEffect(() => {
    if (isOpen && highlightedIndex >= 0) {
      optionRefs.current[highlightedIndex]?.scrollIntoView({ block: 'nearest' })
    }
  }, [highlightedIndex, isOpen])

  function selectOption(option) {
    if (!option || option.disabled) return
    onChange(option.value)
    setQuery(option.label)
    setIsOpen(false)
    setHighlightedIndex(-1)
  }

  function findNextEnabledIndex(startIndex, direction) {
    const count = filteredOptions.length
    if (count === 0) return -1
    let idx = startIndex
    for (let step = 0; step < count; step += 1) {
      idx = (idx + direction + count) % count
      if (!filteredOptions[idx].disabled) return idx
    }
    return -1
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
        setHighlightedIndex(findNextEnabledIndex(-1, 1))
      } else {
        setHighlightedIndex((prev) => findNextEnabledIndex(prev, 1))
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
        setHighlightedIndex(findNextEnabledIndex(0, -1))
      } else {
        setHighlightedIndex((prev) =>
          findNextEnabledIndex(prev === -1 ? 0 : prev, -1)
        )
      }
    } else if (event.key === 'Enter' && isOpen) {
      event.preventDefault()
      if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
        selectOption(filteredOptions[highlightedIndex])
      } else {
        const firstEnabled = filteredOptions.find((opt) => !opt.disabled)
        if (firstEnabled) selectOption(firstEnabled)
      }
    } else if (event.key === 'Escape') {
      setIsOpen(false)
      setHighlightedIndex(-1)
      setQuery(selectedOption?.label || '')
    }
  }

  const activeDescendantId =
    isOpen && highlightedIndex >= 0
      ? `${listboxId}-opt-${highlightedIndex}`
      : undefined

  return (
    <div
      className={`crop-combobox ${isOpen ? 'is-open' : ''}`}
      ref={containerRef}
    >
      <div className="crop-combobox-field">
        <input
          type="text"
          className={`crop-combobox-input ${value ? 'has-value' : ''}`}
          placeholder={placeholder}
          value={query}
          onFocus={() => {
            setIsOpen(true)
            setHighlightedIndex(-1)
          }}
          onChange={(e) => {
            const nextText = e.target.value
            setQuery(nextText)
            setIsOpen(true)
            setHighlightedIndex(-1)
            if (nextText === '' && value) {
              onChange('')
            }
          }}
          onKeyDown={handleKeyDown}
          aria-label={ariaLabel}
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-activedescendant={activeDescendantId}
          aria-autocomplete="list"
          role="combobox"
        />

        <div className="crop-combobox-actions">
          {(query || value) && (
            <button
              type="button"
              className="crop-combobox-clear"
              onClick={() => {
                setQuery('')
                onChange('')
                setIsOpen(false)
                setHighlightedIndex(-1)
              }}
              aria-label={`Clear ${ariaLabel}`}
            >
              ×
            </button>
          )}
          <button
            type="button"
            className={`crop-combobox-toggle ${isOpen ? 'open' : ''}`}
            onClick={() => {
              setIsOpen((prev) => {
                const next = !prev
                if (!next) setQuery(selectedOption?.label || '')
                return next
              })
              setHighlightedIndex(-1)
            }}
            aria-label={`Toggle ${ariaLabel}`}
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

      {isOpen && (
        <div className="crop-combobox-menu" id={listboxId} role="listbox">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option, index) => {
              const isSelected = option.value === value
              const isHighlighted = index === highlightedIndex

              return (
                <button
                  key={option.value}
                  id={`${listboxId}-opt-${index}`}
                  ref={(el) => {
                    optionRefs.current[index] = el
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  disabled={option.disabled}
                  className={`crop-combobox-option ${isSelected ? 'active' : ''} ${
                    isHighlighted ? 'is-highlighted' : ''
                  }`}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => selectOption(option)}
                >
                  <span>{option.label}</span>
                  {option.meta && <small>{option.meta}</small>}
                </button>
              )
            })
          ) : (
            <div className="crop-combobox-empty">{emptyText}</div>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchableSelect