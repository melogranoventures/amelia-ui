import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmButtonAction from '@/components/button/AmButtonAction.vue'

type AmButtonActionProps = ComponentProps<typeof AmButtonAction>

const defaultArgs: AmButtonActionProps & { default: string } = {
  priority: 'primary',
  type: 'fill',
  size: 'd',
  disabled: false,
  loading: false,
  iconStart: '',
  iconEnd: '',
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  fullWidth: false,
  default: 'Button'
}

const meta: Meta<typeof AmButtonAction> = {
  title: 'Design System/Buttons/AmButtonAction',
  component: AmButtonAction,
  tags: ['autodocs'],
  argTypes: {
    priority: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'danger', 'white']
    },
    type: { control: 'select', options: ['fill', 'border', 'ghost'] },
    size: { control: 'select', options: ['l', 'm', 'd', 's', 'xs', 'xxs'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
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

const createTemplate = (args: AmButtonActionProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmButtonActionProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmButtonAction ${propsString} v-bind=args>{{args.default}}</AmButtonAction>`
}

const baseTemplate = () => ({
  render: (args: AmButtonActionProps) => ({
    components: { AmButtonAction },
    setup() {
      return { args }
    },
    template: createTemplate(args)
  })
})

export const Primary: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'primary'
  }
}

export const Secondary: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'secondary'
  }
}

export const Success: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'success'
  }
}

export const Warning: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'warning'
  }
}

export const Danger: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'danger'
  }
}

export const Loading: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    loading: true
  }
}

export const Disabled: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    disabled: true
  }
}
