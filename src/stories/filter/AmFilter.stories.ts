import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmFilter from '@/components/filter/AmFilter.vue'
import AmOption from '@/components/select/AmOption.vue'
import { ref } from 'vue'

type AmFilterProps = ComponentProps<typeof AmFilter>

const defaultArgs: AmFilterProps = {
  modelValue: '',
  size: 'd',
  popperClass: '',
  iconStart: '',
  iconStartCategory: 'global',
  iconColor: '',
  multiple: false,
  clearable: false,
  disabled: false
}

const meta: Meta<typeof AmFilter> = {
  title: 'Design System/Filter/AmFilter',
  component: AmFilter,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['l', 'm', 'd', 's'] },
    popperClass: { control: 'text' },
    iconStart: { control: 'text' },
    iconStartCategory: {
      control: 'text',
      options: ['global', 'arrows', 'online-channels', 'payment-methods', 'flags']
    },
    iconColor: { control: 'color' },
    multiple: { control: 'boolean' },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    default: { control: 'text' },
    modelValue: { if: { arg: 'parent', exists: true } }
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const options = [
  { value: 'Option1', label: 'Option1' },
  { value: 'Option2', label: 'Option2' },
  { value: 'Option3', label: 'Option3' },
  { value: 'Option4', label: 'Option4' },
  { value: 'Option5', label: 'Option5' }
]

const createTemplate = (args: AmFilterProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmFilterProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  const optionsMarkup = options
    .map((option) => `<AmOption label="${option.label}" value="${option.value}" />`)
    .join('')

  return `<AmFilter v-model="model" ${propsString} v-bind=args>${optionsMarkup}</AmFilter>`
}

const baseTemplate = () => ({
  render: (args: AmFilterProps) => ({
    components: { AmFilter, AmOption },
    setup() {
      const model = ref('')

      return { args, model }
    },
    template: createTemplate(args)
  })
})

export const Default: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args
  }
}

export const Multiple: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    multiple: true
  }
}

export const Disabled: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    disabled: true
  }
}
