<template>
  <MazPhoneNumberInput
    v-model="localModelValue"
    class="am-phone-input"
    v-bind="{ ...$props, ...$attrs }"
    :fetch-country="fetchCountry"
    label=""
    show-code-on-list
    :ignored-countries="['AC', 'GP', 'MF', 'CX', 'KN', 'WF', 'YT', 'RE', 'SH', 'PM']"
    :translations="{
      phoneInput: {
        example: ''
      }
    }"
    @blur="onBlur()"
  >
    <template #no-results>
      <div class="am-flex am-gap-8 am-flex-direction-column am-align-items-center am-px-16 am-py-8">
        <span class="medium-14">{{ t('no_search_data') }}</span>
        <span class="regular-12 text-align-center">
          {{ t('red_try_adjusting_search') }}
        </span>
      </div>
    </template>
    <template #selector-flag="{ countryCode }">
      <AmIcon :category="'flags'" size="l" :name="getThreeLetterCode(countryCode)" />
    </template>
    <template #country-list-flag="{ countryCode }">
      <AmIcon :category="'flags'" size="l" :name="getThreeLetterCode(countryCode)" />
    </template>
  </MazPhoneNumberInput>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import 'maz-ui/styles'
import AmIcon from '../icon/AmIcon.vue'

interface Props {
  modelValue?: string | undefined
  fetchCountry?: boolean
  popperBackground?: 'level-2-foreground' | 'level-1-foreground'
}

const t = inject('$t', (key: string) => key)

const props = withDefaults(defineProps<Props>(), {
  fetchCountry: true,
  popperBackground: 'level-2-foreground'
})

const emit = defineEmits(['update:modelValue', 'blur'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const onBlur = () => {
  emit('blur')
}

const countryMapper = {
  AD: 'and',
  AE: 'are',
  AF: 'afg',
  AG: 'atg',
  AI: 'aia',
  AL: 'alb',
  AM: 'arm',
  AO: 'ago',
  AR: 'arg',
  AS: 'asm',
  AT: 'aut',
  AU: 'aus',
  AW: 'abw',
  AX: 'ala',
  AZ: 'aze',
  BA: 'bih',
  BB: 'brb',
  BD: 'bgd',
  BE: 'bel',
  BF: 'bfa',
  BG: 'bgr',
  BH: 'bhr',
  BI: 'bdi',
  BJ: 'ben',
  BL: 'blm',
  BM: 'bmu',
  BN: 'brn',
  BO: 'bol',
  BQ: 'bq',
  BR: 'bra',
  BS: 'bhs',
  BT: 'btn',
  BW: 'bwa',
  BY: 'blr',
  BZ: 'blz',
  CA: 'can',
  CC: 'cck',
  CD: 'cod',
  CF: 'caf',
  CG: 'cog',
  CH: 'che',
  CI: 'civ',
  CK: 'cok',
  CL: 'chl',
  CM: 'cmr',
  CN: 'chn',
  CO: 'col',
  CR: 'cri',
  CU: 'cub',
  CV: 'cpv',
  CW: 'cuw',
  CY: 'cyp',
  CZ: 'cze',
  DE: 'deu',
  DJ: 'dji',
  DK: 'dnk',
  DM: 'dma',
  DO: 'dom',
  DZ: 'dza',
  EC: 'ecu',
  EE: 'est',
  EG: 'egy',
  EH: 'esh',
  ER: 'eri',
  ES: 'esp',
  ET: 'eth',
  FI: 'fin',
  FJ: 'fji',
  FK: 'flk',
  FM: 'fsm',
  FO: 'fro',
  FR: 'fra',
  GA: 'gab',
  GB: 'gbr',
  GD: 'grd',
  GE: 'geo',
  GF: 'guf',
  GG: 'ggy',
  GH: 'gha',
  GI: 'gib',
  GL: 'grl',
  GM: 'gmb',
  GN: 'gin',
  GQ: 'gnq',
  GR: 'grc',
  GT: 'gtm',
  GU: 'gum',
  GW: 'gnb',
  GY: 'guy',
  HK: 'hkg',
  HN: 'hnd',
  HR: 'hrv',
  HT: 'hti',
  HU: 'hun',
  ID: 'idn',
  IE: 'irl',
  IL: 'isr',
  IM: 'imn',
  IN: 'ind',
  IO: 'iot',
  IQ: 'irq',
  IR: 'irn',
  IS: 'isl',
  IT: 'ita',
  JE: 'jey',
  JM: 'jam',
  JO: 'jor',
  JP: 'jpn',
  KE: 'ken',
  KG: 'kgz',
  KH: 'khm',
  KI: 'kir',
  KM: 'com',
  KN: 'kna',
  KP: 'prk',
  KR: 'kor',
  KW: 'kwt',
  KY: 'cym',
  KZ: 'kaz',
  LA: 'lao',
  LB: 'lbn',
  LC: 'lca',
  LI: 'lie',
  LK: 'lka',
  LR: 'lbr',
  LS: 'lso',
  LT: 'ltu',
  LU: 'lux',
  LV: 'lva',
  LY: 'lby',
  MA: 'mar',
  MC: 'mco',
  MD: 'mda',
  ME: 'mne',
  MG: 'mdg',
  MH: 'mhl',
  MK: 'mkd',
  ML: 'mli',
  MM: 'mmr',
  MN: 'mng',
  MO: 'mac',
  MP: 'mnp',
  MQ: 'mtq',
  MR: 'mrt',
  MS: 'msr',
  MT: 'mlt',
  MU: 'mus',
  MV: 'mdv',
  MW: 'mwi',
  MX: 'mex',
  MY: 'mys',
  MZ: 'moz',
  NA: 'nam',
  NC: 'ncl',
  NE: 'ner',
  NF: 'nfk',
  NG: 'nga',
  NI: 'nic',
  NL: 'nld',
  NO: 'nor',
  NP: 'npl',
  NR: 'nru',
  NU: 'niu',
  NZ: 'nzl',
  OM: 'omn',
  PA: 'pan',
  PE: 'per',
  PF: 'pyf',
  PG: 'png',
  PH: 'phl',
  PK: 'pak',
  PL: 'pol',
  PR: 'pri',
  PS: 'pse',
  PT: 'prt',
  PW: 'plw',
  PY: 'pry',
  QA: 'qat',
  RO: 'rou',
  RS: 'srb',
  RU: 'rus',
  RW: 'rwa',
  SA: 'sau',
  SB: 'slb',
  SC: 'syc',
  SD: 'sdn',
  SE: 'swe',
  SG: 'sgp',
  SI: 'svn',
  SJ: 'sjm',
  SK: 'svk',
  SL: 'sle',
  SM: 'smr',
  SN: 'sen',
  SO: 'som',
  SR: 'sur',
  SS: 'ssd',
  ST: 'stp',
  SV: 'slv',
  SX: 'sxm',
  SY: 'syr',
  SZ: 'swz',
  TA: 'tkl',
  TC: 'tca',
  TD: 'tcd',
  TG: 'tgo',
  TH: 'tha',
  TJ: 'tjk',
  TK: 'tkm',
  TL: 'tls',
  TM: 'tuv',
  TN: 'tun',
  TO: 'ton',
  TR: 'tur',
  TT: 'tto',
  TV: 'tuv',
  TW: 'twn',
  TZ: 'tza',
  UA: 'ukr',
  UG: 'uga',
  US: 'usa',
  UY: 'ury',
  UZ: 'uzb',
  VA: 'vat',
  VC: 'vct',
  VE: 'ven',
  VG: 'vgb',
  VI: 'vir',
  VN: 'vnm',
  VU: 'vut',
  WF: 'wlf',
  WS: 'wsm',
  XK: 'xkx',
  YE: 'yem',
  ZA: 'zaf',
  ZM: 'zmb',
  ZW: 'zwe'
}

const getThreeLetterCode = (twoLetterCode: string) => {
  return countryMapper[twoLetterCode.toUpperCase()] || null
}

const popperBackgroundColor = computed(() => {
  return props.popperBackground === 'level-2-foreground'
    ? 'var(--theme-ground-level-2-foreground)'
    : 'var(--theme-ground-level-1-foreground)'
})
</script>

<style lang="scss">
// Phone Input
.am-phone-input {
  // Moz Phone Number Input
  &.m-phone-number-input {
    flex-direction: row !important;

    // Hover
    &:hover {
      // Phone Input & Country Selector Input
      .m-phone-input,
      .m-country-selector .m-select-input {
        // Input Wrapper
        .m-input-wrapper {
          border-color: var(--map-brand-primary-stroke-0) !important;
        }
      }
    }

    // Common Input (Country Selector & Phone Input)
    .m-input {
      height: 40px;

      // Input Wrapper
      .m-input-wrapper {
        border-width: 1px;
        border-color: var(--map-base-danube-stroke-1);
        border-radius: 0px;
        background-color: transparent;

        // Input Wrapper Input
        .m-input-wrapper-input {
          height: 38px;

          // Native Input
          input {
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
            padding: 0 12px 0 4px;
            color: var(--map-base-yankees-text-0);
            box-shadow: none;
            outline: none;

            // RTL
            @include rtl {
              padding: 0 4px 0 12px;
            }
          }

          // Input Label
          .m-input-label {
            display: none;
          }
        }
      }
    }

    // Country Selector
    .m-country-selector {
      min-width: inherit !important;

      // Select
      .m-country-selector__select {
        width: 64px !important;

        // Input
        .m-input {
          // Select Input
          &.m-select-input {
            width: 64px;

            // Input Wrapper
            .m-input-wrapper {
              @include flipProperty('border-bottom-left-radius', 'border-bottom-right-radius', 8px);
              @include flipProperty('border-top-left-radius', 'border-top-right-radius', 8px);
              @include flipProperty('border-right', 'border-left', none);

              // Input Wrapper Input
              .m-input-wrapper-input {
                // Native Input
                input {
                  width: 0;
                  padding: 0 !important;
                }
              }

              // Arrow
              .m-input-wrapper-right {
                padding: 0;

                // Button
                button {
                  padding: 0;
                  transition: var(--el-transition-duration);
                  outline: none;

                  // Svg
                  svg {
                    display: none;
                  }

                  // Before
                  &:before {
                    color: var(--map-base-danube-symbol-2);
                    font-size: 24px;
                    width: 24px;
                    height: 24px;
                    line-height: normal;
                    font-family: 'icomoon', serif;
                    content: '\e907';
                    font-style: normal;
                  }
                }
              }
            }
          }

          // Search Input
          &.m-select-list__search-input {
            padding: 0 8px 8px;
            // Input Wrapper
            .m-input-wrapper {
              border-radius: 8px;

              // Input Wrapper Left
              .m-input-wrapper-left {
                width: 24px;
                box-sizing: content-box;
                @include flipProperty('padding-left', 'padding-right', 8px);

                // SVG
                svg {
                  display: none;
                }

                // Before
                &:before {
                  display: flex;
                  justify-content: center;
                  font-family: 'icomoon', serif;
                  color: var(--map-base-danube-symbol-2);
                  content: '\e909';
                  font-weight: 500;
                  font-size: 22px;
                }
              }

              // Input Wrapper Input
              .m-input-wrapper-input {
                height: 30px;

                // Native Input
                input {
                  cursor: text;
                  font-size: 16px;
                  font-style: normal;
                  font-weight: 400;

                  // Placeholder
                  &::placeholder {
                    color: var(--map-base-yankees-text--1);
                  }
                }
              }
            }
          }
        }

        // Open
        &.--is-open {
          // Arrow
          .m-input-wrapper-right {
            // Button
            button {
              transform: rotate(180deg);
            }
          }
        }

        // Popper
        .m-select-list {
          transform: translate(0, 4px) !important;
          box-shadow: var(--shadow-100);
          border-radius: 4px;
          border: none;
          background: v-bind(popperBackgroundColor);
          min-width: 250px !important;
          padding: 8px 0px;

          // Scroll Wrapper
          .m-select-list__scroll-wrapper {
            gap: 0;
            @include flipProperty('margin-right', 'margin-left', 4px);
            @include scrollbar();

            // Option
            .m-select-list-item {
              padding: 0 8px;
              height: 36px;
              overflow: hidden;
              border-radius: 0;
              cursor: pointer;
              -webkit-tap-highlight-color: transparent;
              color: var(--map-base-yankees-text-0);

              // Hover & Keyboard Selected
              &:hover,
              &.--is-keyboard-selected {
                background: var(--theme-hover);
              }

              // Selected
              &.--is-selected {
                background: var(--theme-main-brand-o10) !important;

                // Item
                .m-country-selector__select__item {
                  color: var(--theme-main-brand-0) !important;

                  // Code
                  :nth-child(2) {
                    color: var(--theme-main-brand-0) !important;
                  }
                }
              }

              // Item
              .m-country-selector__select__item {
                gap: 8px;
                font-size: 14px;
                font-style: normal;
                font-weight: 400;

                // Code
                :nth-child(2) {
                  order: 2;
                  text-align: right;
                  color: var(--map-base-yankees-text--2);

                  // RTL
                  @include rtl {
                    text-align: left;
                  }
                }

                // Selected
                .maz-font-semibold {
                  font-weight: 400;
                }
              }
            }
          }
        }
      }

      // Flag
      .m-country-selector__country-flag {
        top: 50%;
        transform: translateY(-50%);
        bottom: unset;
        height: 100%;
        @include flipProperty('left', 'right', 0);
        @include flipProperty('padding-left', 'padding-right', 12px);
        @include flipProperty('padding-right', 'padding-left', 0);

        // Icon
        .am-icon {
          pointer-events: none;
        }
      }
    }

    // Phone Input
    .m-phone-input {
      margin-top: 0 !important;
      min-width: unset;
      flex: 1 1 auto !important;
      @include flipProperty('margin-left', 'margin-right', 0);

      // Input Wrapper
      .m-input-wrapper {
        width: 100%;
        @include flipProperty('border-top-right-radius', 'border-top-left-radius', 8px !important);
        @include flipProperty(
          'border-bottom-right-radius',
          'border-bottom-left-radius',
          8px !important
        );
        @include flipProperty('border-left', 'border-right', none);
      }

      // Focused
      &.--is-focused:not(.--has-state) {
        // Example
        .m-input-label {
          line-height: normal;
          color: var(--map-base-yankees-text--1);
          padding: 0;
          transform: none;
          display: flex;
          font-size: 16px;
          font-style: normal;
          font-weight: 400;
          @include flipProperty('left', 'right', 4px);
        }
      }
    }

    // Focus Within
    &:focus-within {
      // Phone Input & Country Selector Input
      .m-phone-input,
      .m-country-selector .m-select-input {
        // Input Wrapper
        .m-input-wrapper {
          border-color: var(--map-brand-primary-stroke-0) !important;
        }
      }
    }
  }
}
</style>
