import styled from 'styled-components'
import AppButton from './ui/AppButton'
import FormField from './ui/FormField'

const Filters = styled.div`
  display: grid;
  gap: 12px;
  margin-bottom: 16px;
`

function OrderFilters({
  query,
  callback,
  sort,
  onQueryChange,
  onCallbackChange,
  onSortChange,
  onReset,
}) {
  return (
    <Filters>
      <FormField id="orders-query" label="Пошук у записах">
        <input
          id="orders-query"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </FormField>
      <FormField id="orders-callback" label="Потреба в дзвінку">
        <select
          id="orders-callback"

          value={callback}
          onChange={(event) => onCallbackChange(event.target.value)}
        >
          <option value="all">Усі записи</option>
          <option value="yes">Потрібен дзвінок</option>
          <option value="no">Без дзвінка</option>
        </select>
      </FormField>
      <FormField id="orders-sort" label="Упорядкування">
        <select
          id="orders-sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="service">За назвою послуги</option>
          <option value="duration-asc">Спочатку коротші</option>
          <option value="duration-desc">Спочатку довші</option>
        </select>
      </FormField>
      <div>
        <AppButton variant="secondary" onClick={onReset}>
          Скинути умови
        </AppButton>
      </div>
    </Filters>
  )
}

export default OrderFilters