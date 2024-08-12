import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmInput from '@/components/input/AmInput.vue'

type AmInputProps = ComponentProps<typeof AmInput>

const defaultArgs: AmInputProps & { modelValue: string } = {
  modelValue: '',
  type: 'text',
  iconStart: '',
  iconEnd: '',
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  iconStartType: 'fill',
  iconEndType: 'fill',
  filled: false,
  inputSize: 'd'
}

const meta: Meta<typeof AmInput> = {
  title: 'Design System/Inputs/AmInput',
  component: AmInput,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: 'text' },
    type: { control: 'select', options: ['text', 'textarea', 'password'] },
    iconStart: { control: 'text' },
    iconEnd: { control: 'text' },
    iconStartCategory: { control: 'text' },
    iconEndCategory: { control: 'text' },
    iconStartType: { control: 'select', options: ['fill', 'line', 'outline'] },
    iconEndType: { control: 'select', options: ['fill', 'line', 'outline'] },
    filled: { control: 'boolean' },
    inputSize: { control: 'select', options: ['d', 'l', 'xl'] }
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmInputProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmInputProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmInput v-bind="args" />`
}

const baseTemplate = () => ({
  render: (args: AmInputProps) => ({
    components: { AmInput },
    setup() {
      return { args }
    },
    template: createTemplate(args)
  })
})

export const Text: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    type: 'text',
    modelValue: 'Sample Text'
  }
}

export const Textarea: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    type: 'textarea',
    modelValue: 'Sample Textarea Content'
  }
}

export const WithIconStart: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    iconStart: 'search',
    modelValue: ''
  }
}

export const WithIconEnd: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    iconEnd: 'check',
    modelValue: ''
  }
}

export const Filled: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    filled: true,
    modelValue: ''
  }
}

export const Disabled: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    disabled: true,
    modelValue: 'Disabled Input'
  }
}
