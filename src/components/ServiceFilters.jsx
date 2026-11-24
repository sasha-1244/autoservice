import FormField from './ui/FormField'
import AppButton from './ui/AppButton'

function ServiceFilters({
  search,
  onlyAvailable,
  onSearchChange,
  onOnlyAvailableChange,
  onReset,
}) {
  return (
    <div style={{ marginBottom: 16 }}>
      <FormField
        id="catalog-search"
        label="Пошук за назвою"
        hint="Наприклад: діагностика"
      >
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </FormField>

      <label>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={(e) => onOnlyAvailableChange(e.target.checked)}
        />{' '}
        Лише доступні
      </label>


      <div style={{ marginTop: 8 }}>
        <AppButton variant="secondary" onClick={onReset}>
          Скинути фільтри
        </AppButton>
      </div>
    </div>
  )
}

export default ServiceFilters