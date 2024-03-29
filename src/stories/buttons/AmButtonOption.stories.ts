import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmButtonOption from '@/components/button/AmButtonOption.vue'

type AmButtonOptionProps = ComponentProps<typeof AmButtonOption>

const meta: Meta<typeof AmButtonOption> = {
  title: 'Design System/Buttons/AmButtonOption',
  component: AmButtonOption,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['fill', 'border', 'ghost'] },
    size: { control: 'select', options: ['l', 'm', 's', 'xs', 'xxs'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    active: { control: 'boolean' },
    iconStart: { control: 'text' },
    iconEnd: { control: 'text' },
    iconColor: { control: 'color' },
    fullWidth: { control: 'boolean' }
  },
  args: {
    type: 'fill',
    size: 'd',
    disabled: false,
    loading: false,
    active: false,
    iconStart: '',
    iconEnd: '',
    iconColor: 'inherit',
    fullWidth: false
  }
}

export default meta

type Story = StoryObj<typeof meta>

const baseTemplate = (slotContent: string) => ({
  render: (args: AmButtonOptionProps) => ({
    components: { AmButtonOption },
    setup() {
      return { args, slotContent }
    },
    template: `<AmButtonOption v-bind="args">${slotContent}</AmButtonOption>`
  })
})

export const Fill: Story = {
  render: baseTemplate('Fill Button').render,
  args: {
    ...meta.args,
    type: 'fill'
  }
}

export const Border: Story = {
  render: baseTemplate('Border Button').render,
  args: {
    ...meta.args,
    type: 'border'
  }
}

export const Ghost: Story = {
  render: baseTemplate('Ghost Button').render,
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
