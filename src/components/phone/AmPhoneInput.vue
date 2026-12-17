<template>
  <div ref="phoneInputRef" class="am-phone-input">
    <VueTelInput
      ref="vueTelRef"
      v-model="localModelValue"
      :input-options="telInputOptions"
      :default-country="actualDefaultCountry"
      :auto-default-country="autoDefaultCountry"
      :all-countries="phoneCountries.length ? phoneCountries : undefined"
      :ignored-countries="['AC', 'MF', 'CX', 'WF', 'SH', 'PM', 'IO', 'CC', 'SJ', 'EH']"
      mode="national"
      :valid-characters-only="true"
      :auto-format="false"
      @focus="onInputFocus"
      @blur="onInputBlur"
      @country-changed="onCountryChanged"
      @open="onDropdownOpen"
      @close="onDropdownClose"
      @on-input="onInput"
    >
      <template #arrow-icon>
        <AmIcon category="arrows" name="arrow-down" color="var(--map-base-danube-symbol-2)" size="s" />
      </template>
    </VueTelInput>
    <div class="am-phone-input__flag" v-if="selectedCountryCode">
      <AmIcon :category="'flags'" :name="getThreeLetterCode(selectedCountryCode.toUpperCase())" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { VueTelInput } from 'vue-tel-input'
import {
  computed,
  ref,
  nextTick,
  createApp,
  onUnmounted,
  onBeforeMount,
  shallowRef,
  watch
} from 'vue'
import { parsePhoneNumberFromString, getExampleNumber, type CountryCode } from 'libphonenumber-js'
import examples from 'libphonenumber-js/mobile/examples'
import AmIcon from '../icon/AmIcon.vue'
import utilCountries from '@/utils/utilCountries.ts'
import { usePopperBackground } from '@/utils/utilBackground'
const { getThreeLetterCode } = utilCountries()

type TelCountry = {
  name: string
  iso2: CountryCode
  dialCode: string
  priority?: number
  areaCodes?: string[] | null
}

const defaultTelCountries = (
  VueTelInput as { props?: { allCountries?: { default?: unknown } } }
).props?.allCountries?.default

const resolveTelCountries = () => {
  const list = typeof defaultTelCountries === 'function' ? defaultTelCountries() : defaultTelCountries
  return Array.isArray(list) ? (list as TelCountry[]) : []
}

// vue-tel-input stores KN as NANP (+1 / area 869). Show and apply +1869 per AMR-2628.
const phoneCountries = resolveTelCountries().map((country) =>
  country.iso2 === 'KN' ? { ...country, dialCode: '1869', areaCodes: null } : country
)

interface Props {
  modelValue?: string | null | undefined;
  defaultCountry?: string | undefined;
  /**
   * vue-tel-input option to pick the default country from the visitor's IP address. This library
   * builds vue-tel-input without that lookup (see vite.config.mts), so it never sends the request.
   */
  autoDefaultCountry?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  autoDefaultCountry: false
});

const emit = defineEmits(["update:modelValue", "update"]);

const selectedCountryCode = ref<string>("");
const vueTelRef = ref<InstanceType<typeof VueTelInput> | null>(null);
const phoneInputRef = ref<globalThis.HTMLElement | null>(null);
const mountedIcons = ref<{ app: ReturnType<typeof createApp>; element: unknown }[]>([]);
const internalValue = ref<string>("");
const manuallySelectedCountry = ref<string>("");
const isInputFocused = ref<boolean>(false);
const detectedCountryFromValue = ref<string>("");

const dynamicPopperBackground = usePopperBackground(phoneInputRef)

const isIsoCountryCode = (value: string | undefined) => Boolean(value && /^[A-Z]{2}$/i.test(value))

// Use detected country from existing phone value, otherwise fall back to prop (ISO codes only)
const actualDefaultCountry = computed(() => {
  if (isIsoCountryCode(detectedCountryFromValue.value)) {
    return detectedCountryFromValue.value!.toUpperCase()
  }
  if (isIsoCountryCode(props.defaultCountry)) {
    return props.defaultCountry!.toUpperCase()
  }
  return ''
})

const telInputOptions = shallowRef({ placeholder: '' })

const localModelValue = computed({
  get() {
    return internalValue.value;
  },
  set(value) {
    internalValue.value = value;
  },
});

const popperBackgroundColor = computed(() => {
  return dynamicPopperBackground.value === "level-2-foreground"
    ? "var(--theme-ground-level-2-foreground)"
    : "var(--theme-ground-level-1-foreground)";
});

const phoneInputWidth = ref<string>("100%");

// Get example phone number for the selected country
const examplePhoneNumber = computed(() => {
  if (!selectedCountryCode.value) return "";

  try {
    const exampleNumber = getExampleNumber(selectedCountryCode.value as CountryCode, examples);
    if (exampleNumber) {
      return exampleNumber.nationalNumber
    }
  } catch {
    console.warn(`No example available for country: ${selectedCountryCode.value}`);
  }

  return ''
})

watch(
  examplePhoneNumber,
  (placeholder) => {
    if (!isInputFocused.value) {
      telInputOptions.value.placeholder = placeholder
    }
  },
  { immediate: true }
)

watch(isInputFocused, (focused) => {
  if (!focused) {
    telInputOptions.value.placeholder = examplePhoneNumber.value
  }
})

const onCountryChanged = (country: { iso2: string }) => {
  selectedCountryCode.value = country.iso2;
  manuallySelectedCountry.value = country.iso2;
};

const onDropdownOpen = () => {
  nextTick(() => {
    if (phoneInputRef.value) {
      const rect = phoneInputRef.value.getBoundingClientRect();
      phoneInputWidth.value = `${rect.width}px`;
    }

    replaceFlagsInDropdown();
  });
};

const onDropdownClose = () => {
  cleanUpMountedIcons();
};

const onInputFocus = () => {
  isInputFocused.value = true;
};

const onInputBlur = () => {
  isInputFocused.value = false

  const country = selectedCountryCode.value

  if (country && internalValue.value.startsWith('0')) {
    const parsed = parsePhoneNumberFromString(internalValue.value, country as CountryCode)

    if (parsed?.nationalNumber && internalValue.value !== parsed.nationalNumber) {
      internalValue.value = parsed.nationalNumber
    }
  }
}

const onInput = (
  value: string,
  phoneObject: { country: string; valid: boolean; number: string },
) => {
  // If user manually selected a country, prioritize it over auto-detection
  // Only update if there's no manually selected country or if the number is long enough to be confident
  if (manuallySelectedCountry.value) {
    // Keep manually selected country unless the number is clearly from another country
    // and is long enough to be confident (more than 6 digits)
    if (
      phoneObject.country &&
      phoneObject.country !== manuallySelectedCountry.value &&
      value.length > 6
    ) {
      selectedCountryCode.value = phoneObject.country;
      manuallySelectedCountry.value = ""; // Clear manual selection if auto-detection is confident
    } else {
      selectedCountryCode.value = manuallySelectedCountry.value;
    }
  } else if (phoneObject.country) {
    selectedCountryCode.value = phoneObject.country;
  }

  // Use phoneObject.number which is the full international number without spaces
  // If the number is empty or undefined, emit empty string to ensure the backend clears the value
  const internationalNumber = phoneObject.number || null;

  // Emit the full international number (with + and country code, no spaces)
  emit("update:modelValue", internationalNumber);
  emit("update", { countryCode: selectedCountryCode.value, isValid: phoneObject.valid });
};

const replaceFlagsInDropdown = async () => {
  await nextTick();

  cleanUpMountedIcons();
  mountedIcons.value = [];

  if (typeof globalThis === "undefined" || !globalThis.document) return;

  const flagElements = globalThis.document.querySelectorAll(".vti__dropdown-list .vti__flag");

  flagElements.forEach((flagElement) => {
    const classList = Array.from(flagElement.classList);
    const countryCode = classList.find((cls) => cls !== "vti__flag" && cls.length === 2);

    if (countryCode && !flagElement.querySelector(".am-dropdown-flag-replacement")) {
      const threeLetterCode = getThreeLetterCode(countryCode.toUpperCase());

      // Only create icon if we have a valid three letter code
      if (threeLetterCode) {
        // Hide the original flag
        const htmlElement = flagElement as unknown as { style: { display: string } };
        htmlElement.style.display = "none";

        // Create container for AmIcon
        const iconContainer = globalThis.document.createElement("div");
        iconContainer.className = "am-dropdown-flag-replacement";
        iconContainer.style.cssText = `
          display: inline-block;
          width: 24px;
          height: 24px;
        `;

        // Create Vue app instance for the AmIcon
        const iconApp = createApp(AmIcon, {
          category: "flags",
          name: threeLetterCode,
        });

        // Mount the icon
        iconApp.mount(iconContainer);

        // Insert the icon container after the original flag
        flagElement.parentNode?.insertBefore(iconContainer, flagElement.nextSibling);

        // Store reference for cleanup
        mountedIcons.value.push({ app: iconApp, element: iconContainer });
      } else {
        // If no three letter code found, just hide the original flag
        const htmlElement = flagElement as unknown as { style: { display: string } };
        htmlElement.style.display = "none";
      }
    }
  });
};

const cleanUpMountedIcons = () => {
  mountedIcons.value.forEach(({ app, element }) => {
    try {
      app.unmount();
      if (element && typeof (element as { remove?: () => void }).remove === "function") {
        (element as { remove: () => void }).remove();
      }
    } catch (error) {
      console.warn("Error cleaning up mounted icon:", error);
    }
  });
};

const convertInternationalToNational = (internationalNumber: string) => {
  if (!internationalNumber.startsWith("+")) return null;

  try {
    const phoneNumber = parsePhoneNumberFromString(internationalNumber);

    if (phoneNumber && phoneNumber.country) {
      return {
        nationalFormatted: phoneNumber.nationalNumber,
        countryCode: phoneNumber.country
      }
    }
  } catch (error) {
    console.warn("Error parsing phone number:", error);
  }

  return null;
};

onBeforeMount(() => {
  // Handle initial conversion from international to national format
  if (props.modelValue) {
    const conversion = convertInternationalToNational(props.modelValue);
    if (conversion) {
      // Set the national formatted value for VueTelInput
      internalValue.value = conversion.nationalFormatted;
      selectedCountryCode.value = conversion.countryCode;
      // Store detected country so VueTelInput uses it instead of defaultCountry prop
      detectedCountryFromValue.value = conversion.countryCode;
    }
  }

  // Fallback: get active country from vue-tel-input if not set
  const vueTelInstance = vueTelRef.value;
  if (
    vueTelInstance &&
    "activeCountry" in vueTelInstance &&
    vueTelInstance.activeCountry &&
    !selectedCountryCode.value
  ) {
    const activeCountry = vueTelInstance.activeCountry as { iso2: string };
    selectedCountryCode.value = activeCountry.iso2;
  }
});

onUnmounted(() => {
  cleanUpMountedIcons();
});

const focus = () => {
  const input = vueTelRef.value?.$el?.querySelector(".vti__input");
  if (input && "focus" in input && typeof input.focus === "function") {
    input.focus();
  }
};

defineExpose({
  focus,
});
</script>

<style lang="scss">
// Phone Input
.am-phone-input {
  position: relative;
  display: flex;
  align-items: center;

  // Vue Tel Input
  .vue-tel-input {
    height: 40px;
    border-radius: 8px;
    box-shadow: none !important;
    border: 1px solid var(--map-base-danube-stroke-1);
    flex: 1;
    display: flex;

    // Border Primary
    &:focus-within,
    &:hover,
    &:active {
      border-color: var(--map-brand-primary-stroke-0);
    }

    // Dropdown
    .vti__dropdown {
      display: flex;
      flex-direction: column;
      align-content: center;
      justify-content: center;
      position: relative;
      cursor: pointer;
      outline: none;

      // Selection
      .vti__selection {
        display: flex;
        align-items: center;
        gap: 4px;

        // Flag
        .vti__flag {
          visibility: hidden;
          margin: 0;
          width: 20px;
        }
      }

      // Dropdown List
      .vti__dropdown-list {
        padding: 0;
        margin: 0;
        list-style: none;
        max-height: 224px;
        position: absolute;
        background-color: v-bind(popperBackgroundColor);
        width: v-bind(phoneInputWidth) !important;
        min-width: unset !important;
        box-shadow: var(--shadow-100);
        border-radius: 4px;
        border: none;
        padding: 8px 0px;
        overflow-y: scroll;
        z-index: 11;
        @include scrollbar();
        @include flipProperty("left", "right", 0);

        // Below
        &.below {
          top: 45px;
        }

        // Item
        .vti__dropdown-item {
          height: 36px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 14px;
          font-style: normal;
          font-weight: 400;
          padding: 0 8px;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
          margin-bottom: 0;
          @include transition();

          // Country
          strong {
            font-weight: 400;
            color: var(--theme-main-text-0);
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
          }

          // Hovered
          &.highlighted {
            background: var(--theme-hover);
          }

          // Selected
          &[aria-selected="true"] {
            background: var(--theme-main-brand-o10);

            // Country & Phone Code
            strong,
            span {
              color: var(--theme-main-brand-0);
            }
          }

          // Phone Code
          span {
            color: var(--theme-main-text--2);
            direction: ltr;
            @include flipProperty("margin-left", "margin-right", auto);
          }
        }
      }
    }

    // Dropdown
    .vti__dropdown {
      border-radius: 8px;
      min-width: 64px;
      width: 64px;
      padding: 0;
      box-sizing: border-box;
      background-color: transparent !important;
      @include flipProperty("padding-left", "padding-right", 12px);

      // Icon
      .am-icon {
        @include transition();
      }

      // Open
      &.open {
        // Selection
        .vti__selection {
          // Icon
          .am-icon {
            transform: rotate(180deg);
          }
        }
      }
    }

    // Input
    .vti__input {
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      padding: 0 12px 0 4px;
      color: var(--map-base-yankees-text-0);
      background-color: transparent;
      border: none;
      width: 100%;
      outline: none;
      direction: ltr;
      text-align: left;
      @include flipProperty("border-top-right-radius", "border-top-left-radius", 8px);
      @include flipProperty("border-bottom-right-radius", "border-bottom-left-radius", 8px);

      // RTL
      @include rtl {
        text-align: right;
      }

      // Placeholder - hidden by default, shown only on focus
      &::placeholder {
        color: transparent;
        direction: ltr;
        text-align: left;

        // RTL
        @include rtl {
          text-align: right;
        }
      }

      &:focus::placeholder {
        color: var(--map-base-yankees-text--1);
      }
    }
  }

  // Selected Country Flag
  &__flag {
    position: absolute;
    pointer-events: none;
    z-index: 1;
    @include flipProperty("left", "right", 12px);

    // Icon
    .am-icon {
      width: 20px;
      height: 20px;
    }
  }

  // Example Phone Number
  &__example {
    margin-top: 6px;
    font-size: 12px;
    color: var(--theme-main-text--2);
    display: flex;
    align-items: center;
    gap: 4px;

    // Example Label
    &-label {
      font-weight: 400;
      color: var(--theme-main-text--2);
    }

    // Example Number
    &-number {
      font-weight: 500;
      color: var(--theme-main-text--1);
      font-family: monospace;
    }
  }
}
</style>
