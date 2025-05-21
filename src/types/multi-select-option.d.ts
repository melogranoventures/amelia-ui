export interface MultiSelectOption {
  value: string | number
  label: string
  subtitle?: string
  children?: MultiSelectOption[]
}
