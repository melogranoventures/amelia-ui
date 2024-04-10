import type { Meta, StoryObj } from '@storybook/vue3'
import type { ComponentProps } from 'vue-component-type-helpers'
import AmSearch from '@/components/search/AmSearch.vue'
import { ref } from 'vue'

type AmSearchProps = ComponentProps<typeof AmSearch>

const defaultArgs: AmSearchProps = {
  width: '100%',
  variant: 'outlined',
  size: 'd',
  label: '',
  placeholder: ''
}

const meta: Meta<typeof AmSearch> = {
  title: 'Design System/Search/AmSearch',
  component: AmSearch,
  tags: ['autodocs'],
  argTypes: {
    width: { control: 'text' },
    variant: {
      control: 'select',
      options: ['outlined', 'filled']
    },
    size: {
      control: 'select',
      options: ['l', 'm', 'd']
    },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    modelValue: { if: { arg: 'parent', exists: true } }
  },
  args: defaultArgs
}

export default meta

type Story = StoryObj<typeof meta>

const createTemplate = (args: AmSearchProps) => {
  const propsString = Object.entries(args)
    .filter(([key, value]) => defaultArgs[key as keyof AmSearchProps] !== value)
    .map(([key]) => {
      return `:${key}="args.${key}"`
    })
    .join(' ')

  return `<AmSearch ${propsString} :modelValue="model" v-bind=args @update:modelValue="updateModel">{{args.default}}</AmSearch>`
}

const baseTemplate = () => ({
  render: (args: AmSearchProps) => ({
    components: { AmSearch },
    setup() {
      const model = ref('')
      const updateModel = (event: string) => {
        model.value = event as string
      }

      return { args, model, updateModel }
    },
    template: createTemplate(args)
  })
})

export const Outline: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args
  }
}

export const Filled: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    variant: 'filled'
  }
}

export const WithLabel: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    label: 'Search'
  }
}

export const WithLabelAndPlaceholder: Story = {
  render: baseTemplate().render,
  args: {
    ...meta.args,
    label: 'Search for customers',
    placeholder: 'John Doe'
  }
}