import { useState } from 'react'

export default function useServiceFilters(items) {
  const [search, setSearch] = useState('')
  const [onlyAvailable, setOnlyAvailable] = useState(false)

  const query = search.trim().toLocaleLowerCase('uk')
  const visibleServices = items.filter(
    (service) =>
      service.name.toLocaleLowerCase('uk').includes(query) &&
      (!onlyAvailable || service.available)
  )

  function resetFilters() {
    setSearch('')
    setOnlyAvailable(false)
  }

  return {
    search,
    setSearch,
    onlyAvailable,
    setOnlyAvailable,
    visibleServices,
    resetFilters,
  }
}