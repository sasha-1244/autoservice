import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

export default function useOrderFilters(orders, items) {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const rawCallback = searchParams.get('callback')
  const callback = ['yes', 'no'].includes(rawCallback) ? rawCallback : 'all'
  const rawSort = searchParams.get('sort')
  const sort = ['duration-asc', 'duration-desc'].includes(rawSort)
    ? rawSort
    : 'service'
  const normalizedQuery = query.trim().toLocaleLowerCase('uk')

  const names = useMemo(
    () => new Map(items.map((item) => [item.id, item.name])),
    [items]
  )

  const visibleOrders = useMemo(() => {
    const result = orders.filter((order) => {
      const text = `${names.get(order.serviceId) ?? ''} ${order.problem}`
        .toLocaleLowerCase('uk')
      const matchesCallback =
        callback === 'all' ||
        (callback === 'yes' ? order.needsCallback : !order.needsCallback)
      return text.includes(normalizedQuery) && matchesCallback
    })

    result.sort((a, b) => {
      let difference
      if (sort === 'duration-asc') {
        difference = a.durationHours - b.durationHours
      } else if (sort === 'duration-desc') {
        difference = b.durationHours - a.durationHours
      } else {
        difference = (names.get(a.serviceId) ?? '')
          .localeCompare(names.get(b.serviceId) ?? '', 'uk')
      }
      return difference || a.id.localeCompare(b.id)
    })

    return result
  }, [orders, names, normalizedQuery, callback, sort])

  function setParameter(name, value, defaultValue, replace = false) {
    const next = new URLSearchParams(searchParams)
    if (value === defaultValue) next.delete(name)
    else next.set(name, value)
    setSearchParams(next, { replace })
  }

  function resetFilters() {
    const next = new URLSearchParams(searchParams)
    next.delete('q')
    next.delete('callback')
    next.delete('sort')
    setSearchParams(next)
  }

  return {
    query,
    callback,
    sort,
    visibleOrders,
    setQuery: (value) => setParameter('q', value, '', true),
    setCallback: (value) => setParameter('callback', value, 'all'),
    setSort: (value) => setParameter('sort', value, 'service'),
    resetFilters,
  }
}