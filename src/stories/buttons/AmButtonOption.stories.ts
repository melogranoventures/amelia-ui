import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmButtonOption from '@/components/button/AmButtonOption.vue'

type AmButtonOptionProps = ComponentProps<typeof AmButtonOption>

const defaultArgs: AmButtonOptionProps = {
  type: 'fill',
  size: 'd',
  disabled: false,
  loading: false,
  active: false,
  iconStart: '',
  iconEnd: '',
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  fullWidth: false,
  default: 'Button'
}

const meta: Meta<typeof AmButtonOption> = {
  title: 'Design System/Buttons/AmButtonOption',
  component: AmButtonOption,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['fill', 'border', 'ghost'] },
    size: { control: 'select', options: ['l', 'm', 'd', 's', 'xs', 'xxs'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    active: { control: 'boolean' },
    iconStart: { control: 'text' },
    iconEnd: { control: 'text' },
    iconStartCategory: { control: 'text' },
    iconEndCategory: { control: 'text' },
    fullWidth: { control: 'boolean' }
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmButtonOptionProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmButtonOptionProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmButtonOption ${propsString} v-bind="args">{{args.default}}</AmButtonOption>`
}

const baseTemplate = () => ({
  render: (args: AmButtonOptionProps) => ({
    components: { AmButtonOption },
    setup() {
      return { args }
    },
    template: createTemplate(args)
  })
})

export const Fill: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    type: 'fill'
  }
}

export const Border: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    type: 'border'
  }
}

export const Ghost: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    type: 'ghost'
  }
}

export const Loading: Story = {
  render: baseTemplate('Loading Button').render,
  args: {
    ...meta.args,
    loading: true
  }
}

export const Disabled: Story = {
  render: baseTemplate('Disabled Button').render,
  args: {
    ...meta.args,
    disabled: true
  }
}
