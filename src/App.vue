<template>
  <AmButtonOption class="theme-switch" active size="l" type="border" @click="toggleTheme">
    Switch Theme
  </AmButtonOption>
  <div :class="{ 'am-theme-dark': isDark }">
    <div v-if="active === 'buttons'">
      <h2>Buttons</h2>
      <div class="buttons">
        <div class="buttons__group">
          <AmButtonOption loading :active="true" size="l">Button</AmButtonOption>
          <AmButtonOption size="m">Button</AmButtonOption>
          <AmButtonOption>Button</AmButtonOption>
          <AmButtonOption size="s">Button</AmButtonOption>
          <AmButtonOption size="xs">Button</AmButtonOption>
          <AmButtonOption size="xxs">Button</AmButtonOption>
        </div>
        <div class="buttons__group">
          <AmButtonOption :active="true" size="l" type="border">Button</AmButtonOption>
          <AmButtonOption size="m" type="border">Button</AmButtonOption>
          <AmButtonOption type="border">Button</AmButtonOption>
          <AmButtonOption size="s" type="border">Button</AmButtonOption>
          <AmButtonOption size="xs" type="border">Button</AmButtonOption>
          <AmButtonOption size="xxs" type="border">Button</AmButtonOption>
        </div>
        <div class="buttons__group">
          <AmButtonOption active size="l" type="ghost">Button</AmButtonOption>
          <AmButtonOption size="m" type="ghost">Button</AmButtonOption>
          <AmButtonOption type="ghost">Button</AmButtonOption>
          <AmButtonOption size="s" type="ghost">Button</AmButtonOption>
          <AmButtonOption size="xs" type="ghost">Button</AmButtonOption>
          <AmButtonOption size="xxs" type="ghost">Button</AmButtonOption>
        </div>
      </div>
    </div>

    <div v-if="active === 'colors'">
      <h2>Colors</h2>
      <div class="colors">
        <h3>Ground</h3>
        <div class="colors__row">
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-divider)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-hover)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-tint)' }"></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-skeleton)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-bottom-sheet)' }"
          ></div>

          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-ground-level-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-ground-level-2-foreground)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-ground-level-2-background)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-ground-level-1-foreground)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-ground-level-1-background)' }"
          ></div>
        </div>
        <h3>White -> Black</h3>
        <div class="colors__row">
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o90)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o80)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o70)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o60)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o50)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o40)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o30)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o20)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o10)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-wb-o5)' }"></div>
        </div>
        <h3>Black -> White</h3>
        <div class="colors__row">
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o90)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o80)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o70)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o60)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o50)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o40)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o30)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o20)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o10)' }"></div>
          <div class="colors__row__item" :style="{ backgroundColor: 'var(--theme-bw-o5)' }"></div>
        </div>
        <h3>Main</h3>
        <h4>Brand</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-brand-o5)' }"
          ></div>
        </div>

        <h4>Danube</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-5)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-danube-o5)' }"
          ></div>
        </div>

        <h4>Yankees</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-yankees-o5)' }"
          ></div>
        </div>

        <h4>Text</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-text-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-text--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-main-text--2)' }"
          ></div>
        </div>

        <h3>Accent</h3>
        <h4>Raspberry</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-raspberry-o5)' }"
          ></div>
        </div>

        <h4>Sky Blue</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-sky-blue-o5)' }"
          ></div>
        </div>

        <h4>Blue</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blue-o5)' }"
          ></div>
        </div>

        <h4>Success</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-success-o5)' }"
          ></div>
        </div>

        <h4>Warning</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-warning-o5)' }"
          ></div>
        </div>

        <h4>Error</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-error-o5)' }"
          ></div>
        </div>

        <h4>Ocean</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-ocean-o5)' }"
          ></div>
        </div>

        <h4>Denim</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-denim-o5)' }"
          ></div>
        </div>

        <h4>Purple</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-purple-o5)' }"
          ></div>
        </div>

        <h4>Blossom</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-blossom-o5)' }"
          ></div>
        </div>

        <h4>Magenta</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-magenta-o5)' }"
          ></div>
        </div>

        <h4>Yellow</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-yellow-o5)' }"
          ></div>
        </div>

        <h4>Dusk</h4>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk--4)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk--3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk--2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk--1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-0)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-1)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-2)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-3)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-4)' }"
          ></div>
        </div>
        <div class="colors__row">
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o90)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o80)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o70)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o60)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o50)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o40)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o30)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o20)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o10)' }"
          ></div>
          <div
            class="colors__row__item"
            :style="{ backgroundColor: 'var(--theme-accent-dusk-o5)' }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AmButtonOption from './components/button/AmButtonOption.vue'

const isDark = ref(false)
const active = ref('buttons')

// Toggle theme class on the body or html element
function toggleTheme() {
  isDark.value = !isDark.value
}
</script>

<style scoped lang="scss">
.buttons {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__group {
    display: flex;
    gap: 16px;
    align-items: center;
  }
}

.colors {
  display: flex;
  flex-direction: column;

  &__row {
    display: flex;
    gap: 8px;
    margin-top: 8px;

    &__item {
      width: 64px;
      height: 64px;
      border-radius: 8px;
      border: 1px solid black;
    }
  }
}

.theme-switch {
  position: fixed;
  bottom: 32px;
  right: 32px;
}
</style>
