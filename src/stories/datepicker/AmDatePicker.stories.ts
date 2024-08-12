import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmDatePicker from '@/components/datepicker/AmDatePicker.vue'

type AmDatePickerProps = ComponentProps<typeof AmDatePicker>

const defaultArgs: AmDatePickerProps & { modelValue: string | null } = {
  modelValue: null,
}

const meta: Meta<typeof AmDatePicker> = {
  title: 'Design System/DatePicker/AmDatePicker',
  component: AmDatePicker,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: 'text' },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: defaultArgs,
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmDatePickerProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmDatePickerProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmDatePicker ${propsString} v-bind="args" />`
}

const baseTemplate = () => ({
  render: (args: AmDatePickerProps) => ({
    components: { AmDatePicker },
    setup() {
      return { args }
    },
    template: createTemplate(args)
  })
})

export const Default: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    modelValue: '2024-08-12',
  }
}

export const Disabled: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    disabled: true,
    modelValue: '2024-08-12',
  }
}

export const Clearable: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    clearable: true,
    modelValue: '2024-08-12',
  }
}
