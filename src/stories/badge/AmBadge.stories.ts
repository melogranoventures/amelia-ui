import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmBadge from '@/components/badge/AmBadge.vue'

type AmBadgeProps = ComponentProps<typeof AmBadge>

const defaultArgs: AmBadgeProps & { default: string } = {
  color: 'white',
  size: 'd',
  default: 'Badge'
}

const meta: Meta<typeof AmBadge> = {
  title: 'Design System/Badge/AmBadge',
  component: AmBadge,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: [
        'white',
        'white',
        'dusk',
        'red',
        'orange',
        'yellow',
        'magenta',
        'purple',
        'leaf',
        'ocean',
        'skyBlue'
      ]
    },
    size: { control: 'select', options: ['l', 'm', 'd', 's'] }
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmBadgeProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmBadgeProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmBadge ${propsString} v-bind=args>{{args.default}}</AmBadge>`
}

const baseTemplate = () => ({
  render: (args: AmBadgeProps) => ({
    components: { AmBadge },
    setup() {
      return { args }
    },
    template: createTemplate(args)
  })
})

export const White: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args
  }
}
