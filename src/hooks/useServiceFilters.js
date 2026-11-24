import { useSearchParams } from 'react-router'

export default function useServiceFilters(items) {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q') ?? ''
  const onlyAvailable = searchParams.get('available') === '1'

  const query = search.trim().toLocaleLowerCase('uk')
  const visibleServices = items.filter(
    (service) =>
      service.name.toLocaleLowerCase('uk').includes(query) &&
      (!onlyAvailable || service.available)
  )

  function setSearch(value) {
    const next = new URLSearchParams(searchParams)
    if (value === '') next.delete('q')
    else next.set('q', value)
    setSearchParams(next, { replace: true })
  }

  function setOnlyAvailable(value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('available', '1')
    else next.delete('available')
    setSearchParams(next)
  }

  function resetFilters() {
    const next = new URLSearchParams(searchParams)
    next.delete('q')
    next.delete('available')

    setSearchParams(next)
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