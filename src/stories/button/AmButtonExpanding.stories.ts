import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmButtonExpanding from '@/components/button/AmButtonExpanding.vue'

type AmButtonExpandingProps = ComponentProps<typeof AmButtonExpanding>

const defaultArgs: AmButtonExpandingProps & { default: string } = {
  iconStart: '',
  iconEnd: '',
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  default: 'Button'
}

const meta: Meta<typeof AmButtonExpanding> = {
  title: 'Design System/Buttons/AmButtonExpanding',
  component: AmButtonExpanding,
  tags: ['autodocs'],
  argTypes: {
    iconStart: { control: 'text' },
    iconEnd: { control: 'text' },
    iconStartCategory: { control: 'text' },
    iconEndCategory: { control: 'text' }
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmButtonExpandingProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmButtonExpandingProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmButtonExpanding ${propsString} v-bind="args">{{args.default}}</AmButtonExpanding>`
}

const baseTemplate = () => ({
  render: (args: AmButtonExpandingProps) => ({
    components: { AmButtonExpanding },
    setup() {
      return { args }
    },
    template: createTemplate(args)
  })
})

export const WatchVideoTutorial: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    iconEnd: 'video',
    default: 'Watch video tutorial'
  }
}

export const FAQ: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    iconStart: 'notes-tips',
    default: 'FAQ'
  }
}
