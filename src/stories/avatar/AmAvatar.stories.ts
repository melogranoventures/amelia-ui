import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmAvatar from '@/components/avatar/AmAvatar.vue'

type AmAvatarProps = ComponentProps<typeof AmAvatar>

const defaultArgs: AmAvatarProps & { default: string } = {
  size: 'd',
  default: 'Avatar'
}

const meta: Meta<typeof AmAvatar> = {
  title: 'Design System/Avatar/AmAvatar',
  component: AmAvatar,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xxs', 'xs', 's', 'd', 'm', 'l', 'xl'] }
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmAvatarProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmAvatarProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmAvatar ${propsString} v-bind=args>{{args.default}}</AmAvatar>`
}

const baseTemplate = () => ({
  render: (args: AmAvatarProps) => ({
    components: { AmAvatar },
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
