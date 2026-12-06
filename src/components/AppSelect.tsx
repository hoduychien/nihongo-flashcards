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
          isOpen ? 'rotate-180 text-[#2B3A67]' : 'rotate-0 text-[#64748B]'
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
  isSearchable?: boolean
  className?: string
  minWidth?: number
  ariaLabel?: string
}

export function AppSelect<T extends string = string>({
  options,
  value,
  onChange,
  placeholder = 'Chọn...',
  isSearchable = false,
  className = '',
  minWidth = 220,
  ariaLabel,
}: AppSelectProps<T>) {
  const selected = options.find((o) => o.value === value) ?? null

  const styles: StylesConfig<SelectOption<T>, false> = {
    container: (base) => ({
      ...base,
      minWidth,
    }),
    control: (base, state) => ({
      ...base,
      minHeight: 36,
      backgroundColor: '#FAF8F5',
      borderColor: state.isFocused ? '#2B3A67' : '#E2DCD0',
      borderRadius: 8,
      boxShadow: state.isFocused ? '0 0 0 2px rgba(43, 58, 103, 0.12)' : 'none',
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 600,
      color: '#1E293B',
      transition: 'border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease',
      '&:hover': {
        borderColor: state.isFocused ? '#2B3A67' : '#CBD5E1',
        backgroundColor: '#FFFFFF',
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: '2px 10px',
    }),
    singleValue: (base) => ({
      ...base,
      color: '#1E293B',
      fontWeight: 600,
      margin: 0,
    }),
    placeholder: (base) => ({
      ...base,
      color: '#94A3B8',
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
      backgroundColor: '#FFFFFF',
      border: '1px solid #E7E2D8',
      borderRadius: 10,
      boxShadow: '0 10px 28px rgba(30, 41, 59, 0.12)',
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
      borderRadius: 7,
      padding: '8px 10px',
      fontSize: 12,
      fontWeight: state.isSelected ? 700 : 500,
      color: state.isSelected ? '#2B3A67' : '#334155',
      backgroundColor: state.isSelected
        ? '#EEF2FF'
        : state.isFocused
          ? '#FAF8F5'
          : 'transparent',
      cursor: 'pointer',
      transition: 'background-color 120ms ease',
      '&:active': {
        backgroundColor: '#E0E7FF',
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
      isSearchable={isSearchable}
      styles={styles}
      components={{ DropdownIndicator: SleekDropdownIndicator }}
      menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
      menuPosition="fixed"
      formatOptionLabel={(opt) => (
        <div className="flex items-center justify-between gap-2 min-w-0">
          <span className="truncate">{opt.label}</span>
          {opt.badge !== undefined && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#F1EDE6] text-[#64748B] shrink-0">
              {opt.badge}
            </span>
          )}
        </div>
      )}
    />
  )
}
