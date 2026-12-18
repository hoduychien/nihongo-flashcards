import Select, {
  components,
  type DropdownIndicatorProps,
  type StylesConfig,
} from 'react-select'
import { ChevronDown } from 'lucide-react'

export interface SelectOption<T extends string = string> {
  value: T
  label: string
  badge?: string | number
}

function SleekDropdownIndicator<T extends string>(
  props: DropdownIndicatorProps<SelectOption<T>, false>,
) {
  const isOpen = props.selectProps.menuIsOpen
  return (
    <components.DropdownIndicator {...props}>
      <ChevronDown
        strokeWidth={1.75}
        className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${
          isOpen ? 'rotate-180 text-[var(--ink-primary)]' : 'rotate-0 text-[var(--ink-tertiary)]'
        }`}
      />
    </components.DropdownIndicator>
  )
}

interface AppSelectProps<T extends string = string> {
  options: SelectOption<T>[]
  value: T
  onChange: (value: T) => void
  placeholder?: string
  className?: string
  minWidth?: number
  ariaLabel?: string
}

export function AppSelect<T extends string = string>({
  options,
  value,
  onChange,
  placeholder = 'Chọn...',
  className = '',
  minWidth,
  ariaLabel,
}: AppSelectProps<T>) {
  const selected = options.find((o) => o.value === value) ?? null

  const styles: StylesConfig<SelectOption<T>, false> = {
    container: (base) => ({
      ...base,
      ...(minWidth !== undefined
        ? { minWidth: `min(${minWidth}px, 100%)`, maxWidth: '100%' }
        : { width: '100%', minWidth: 0, maxWidth: '100%' }),
    }),
    control: (base, state) => ({
      ...base,
      minHeight: 38,
      width: '100%',
      minWidth: 0,
      flexWrap: 'nowrap',
      backgroundColor: 'var(--select-bg)',
      borderColor: state.isFocused ? 'var(--select-focus)' : 'var(--select-border)',
      borderRadius: 10,
      boxShadow: state.isFocused ? '0 0 0 3px var(--select-focus-ring)' : 'none',
      cursor: 'pointer',
      fontSize: 'calc(12px * var(--font-scale, 1))',
      fontWeight: 600,
      color: 'var(--select-text)',
      transition: 'border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease',
      '&:hover': {
        borderColor: state.isFocused ? 'var(--select-focus)' : 'var(--select-border-hover)',
        backgroundColor: 'var(--select-bg-hover)',
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: '2px 8px 2px 10px',
      minWidth: 0,
      flexWrap: 'nowrap',
    }),
    singleValue: (base) => ({
      ...base,
      color: 'var(--select-text)',
      fontWeight: 600,
      margin: 0,
      minWidth: 0,
      width: '100%',
    }),
    placeholder: (base) => ({
      ...base,
      color: 'var(--select-placeholder)',
      fontWeight: 500,
    }),
    indicatorSeparator: () => ({
      display: 'none',
    }),
    dropdownIndicator: (base) => ({
      ...base,
      padding: '4px 8px 4px 2px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }),
    menuPortal: (base) => ({
      ...base,
      zIndex: 60,
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: 'var(--select-menu-bg)',
      border: '1px solid var(--select-border)',
      borderRadius: 12,
      boxShadow: 'var(--select-menu-shadow)',
      overflow: 'hidden',
      marginTop: 6,
      padding: 4,
      animation: 'selectMenuIn 160ms cubic-bezier(0.16, 1, 0.3, 1)',
      transformOrigin: 'top center',
    }),
    menuList: (base) => ({
      ...base,
      padding: 0,
    }),
    option: (base, state) => ({
      ...base,
      borderRadius: 5,
      padding: '8px 10px',
      fontSize: 'calc(12px * var(--font-scale, 1))',
      fontWeight: state.isSelected ? 700 : 500,
      color: state.isSelected
        ? 'var(--select-option-selected-text)'
        : 'var(--select-option-text)',
      backgroundColor: state.isSelected
        ? 'var(--select-option-selected-bg)'
        : state.isFocused
          ? 'var(--select-option-focused-bg)'
          : 'transparent',
      cursor: 'pointer',
      transition: 'background-color 120ms ease',
      '&:active': {
        backgroundColor: 'var(--select-option-active-bg)',
      },
    }),
  }

  return (
    <Select<SelectOption<T>, false>
      className={className}
      aria-label={ariaLabel}
      options={options}
      value={selected}
      onChange={(opt) => {
        if (opt) onChange(opt.value)
      }}
      placeholder={placeholder}
      isSearchable={false}
      styles={styles}
      components={{ DropdownIndicator: SleekDropdownIndicator }}
      menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
      menuPosition="fixed"
      formatOptionLabel={(opt) => (
        <div className="flex items-center justify-between gap-2 min-w-0 w-full">
          <span className="truncate">{opt.label}</span>
          {opt.badge !== undefined && (
            <span className="text-[11px] font-medium px-1.5 py-0.5 rounded-md bg-[var(--surface-subtle)] text-[var(--ink-secondary)] shrink-0">
              {opt.badge}
            </span>
          )}
        </div>
      )}
    />
  )
}
