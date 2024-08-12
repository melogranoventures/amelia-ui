import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmPhoneInput from '@/components/phone/AmPhoneInput.vue'

type AmPhoneInputProps = ComponentProps<typeof AmPhoneInput>

const defaultArgs: AmPhoneInputProps & { modelValue: string } = {
  modelValue: '',
}

const meta: Meta<typeof AmPhoneInput> = {
  title: 'Design System/Phone/AmPhoneInput',
  component: AmPhoneInput,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: 'text' },
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmPhoneInputProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmPhoneInputProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmPhoneInput ${propsString} v-bind="args" />`
}

const baseTemplate = () => ({
  render: (args: AmPhoneInputProps) => ({
    components: { AmPhoneInput },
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
    modelValue: ''
  }
}
