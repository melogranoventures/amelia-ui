import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmGroupButton from '@/components/group-button/AmGroupButton.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'

type AmGroupButtonProps = ComponentProps<typeof AmGroupButton>

const defaultArgs: AmGroupButtonProps & { default: string } = {
  default: 'Group Button'
}

const meta: Meta<typeof AmGroupButton> = {
  title: 'Design System/GroupButton/AmGroupButton',
  component: AmGroupButton,
  tags: ['autodocs'],
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmGroupButtonProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmGroupButtonProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmGroupButton ${propsString} v-bind=args><AmButtonAction type="border" icon-start="edit" /><AmButtonAction>Edit</AmButtonAction></AmGroupButton>`
}

const baseTemplate = () => ({
  render: (args: AmGroupButtonProps) => ({
    components: { AmGroupButton, AmButtonAction },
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
