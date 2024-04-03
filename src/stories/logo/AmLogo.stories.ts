import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmLogo from '@/components/logo/AmLogo.vue'

type AmLogoProps = ComponentProps<typeof AmLogo>

const defaultArgs: AmLogoProps = {
  orientation: 'horizontal'
}

const meta: Meta<AmLogoProps> = {
  title: 'Design System/Logo/AmLogo',
  component: AmLogo,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical', 'logoOnly']
    }
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmLogoProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmLogoProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmLogo ${propsString} v-bind=args />`
}

const baseTemplate = () => ({
  render: (args: AmLogoProps) => ({
    components: { AmLogo },
    setup() {
      return { args }
    },
    template: createTemplate(args)
  })
})

export const Horizontal: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args
  }
}

export const Vertical: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    orientation: 'vertical'
  }
}

export const LogoOnly: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    orientation: 'logoOnly'
  }
}
