import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmIcon from '@/components/icon/AmIcon.vue'

type AmIconProps = ComponentProps<typeof AmIcon>

const defaultArgs: AmIconProps = {
  name: 'home',
  category: 'global',
  type: 'fill',
  color: '#174275',
  size: 'd'
}

const meta: Meta<typeof AmIcon> = {
  title: 'Design System/Icons/AmIcon',
  component: AmIcon,
  tags: ['autodocs'],
  argTypes: {
    category: {
      control: 'select',
      options: ['global', 'arrows', 'online-channels', 'payment-methods', 'flags']
    },
    name: { control: 'text' },
    type: {
      control: 'select',
      options: ['fill', 'linear', 'line', 'outline']
    },
    size: {
      control: 'select',
      options: ['l', 'd', 's', 'xs', 'xxs']
    }
  },
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: `
  **Adding New Icons:**
  1. Export the "Large" icon size and add it to the appropriate folder in assets/icons/{appropriate_folder}.
  2. Update the assets/data/iconNames.json file with the new icon name under the correct category and type.
  For example, if you're adding a new global fill icon called "example-icon", add it to assets/icons/global/fill/ and include "example-icon" in the array under global.fill in iconNames.json.
        `
      }
    }
  }
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmIconProps) => {
  const propsString = Object.entries(args)
    .filter(
      ([key, value]) =>
        key !== 'name' && key !== 'color' && defaultArgs[key as keyof AmIconProps] !== value
    )
    .map(([key, value]) => {
      return `:${key}="${typeof value === 'boolean' ? value : `'${value}'`}"`
    })
    .concat([args.name ? `name="${args.name}"` : '', args.color ? `:color="'${args.color}'"` : ''])
    .filter(Boolean)
    .join(' ')

  return `<AmIcon ${propsString} v-bind=args />`
}

const baseTemplate = () => ({
  render: (args: AmIconProps) => ({
    components: { AmIcon },
    setup() {
      return { args }
    },
    template: createTemplate(args)
  })
})

export const Global: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'cart'
  }
}

export const Arrow: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'arrow-round-up',
    category: 'arrows'
  }
}

export const OnlineChannel: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'instagram',
    category: 'online-channels'
  }
}

export const PaymentMethods: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'paypal',
    category: 'payment-methods'
  }
}

export const Flag: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'srb',
    category: 'flags'
  }
}
