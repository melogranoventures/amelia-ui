<template>
  <div>
    <AmButtonOption class="theme-switch" type="border" @click="toggleTheme">
      Switch Theme
    </AmButtonOption>
    <AmButtonOption class="rtl-switch" type="border" @click="toggleRtl">
      {{ isRtl ? "Switch to LTR" : "Switch to RTL" }}
    </AmButtonOption>
    <br />

    <div style="width: 1000px">
      <AmTable :data="tableData">
        <AmTableColumn width="100" fixed="left" label="Name" prop="name" />
        <AmTableColumn width="100" label="Email" prop="email" />
        <AmTableColumn width="100" label="Phone" prop="phone" />
        <AmTableColumn width="100" label="Address" prop="address" />
        <AmTableColumn width="100" label="City" prop="city" />
        <AmTableColumn width="100" label="State" prop="state" />
        <AmTableColumn label="Zip" prop="zip" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Country" prop="country" />
        <AmTableColumn width="100" label="Actions" prop="actions" />
      </AmTable>
    </div>

    <div style="width: 350px">
      <div class="am-flex am-flex-direction-column am-p-16"
        :style="{ backgroundColor: 'var(--theme-main-danube-o5-solid)' }">
        <AmFormItem label="Phone">
          <AmPhoneInput v-model="phoneNumber" :default-country="defaultCountry" />
        </AmFormItem>
      </div>
    </div>

    <AmDatePicker v-model="datePickerValue" class="amd-date-filter" type="daterange" format="MMM D, YYYY"
      value-format="YYYY-MM-DD"></AmDatePicker>

    <AmAvatarUpload image-src="https://placehold.co/600x400" size="l" @delete="handleDelete" @replace="handleReplace" />

    <div class="am-flex am-flex-wrap-wrap am-gap-8 am-mt-48" style="width: 350px">
      <AmButtonQuickLink foldable>Quick Lin fdafdsafdas fdsafdsafdsak</AmButtonQuickLink>
      <AmButtonQuickLink foldable>jkfhdajfda fdaksjfdlajfdjas fdsafdafdsafdsa fdsafdsa fdafdasfdsafdasfdas
      </AmButtonQuickLink>
    </div>

    <AmIcon name="divi" category="integrations-keep-colors" size="xl" />
    <AmIcon name="elementor" category="integrations-keep-colors" size="xl" />
    <AmIcon name="gutenberg" category="integrations-keep-colors" size="xl" />
    <AmIcon name="mobile" type="fill" color="blue" />
    <AmIcon name="mobile" type="outline" color="blue" />
    <AmIcon name="mobile" type="line" color="blue" />
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeMount } from "vue";
import AmDatePicker from "@/components/datepicker/AmDatePicker.vue";
import AmAvatarUpload from "./components/avatar-upload/AmAvatarUpload.vue";

const defaultCountry = ref('DE');
const phoneNumber = ref<string | null>(null);
const isRtl = ref(false);
const isDark = ref(true);
const tableData = ref([
  {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "1234567890",
    address: "123 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
  {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    phone: "0987654321",
    address: "456 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
  {
    name: "Jim Doe",
    email: "jim.doe@example.com",
    phone: "1111111111",
    address: "789 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
  {
    name: "Jill Doe",
    email: "jill.doe@example.com",
    phone: "2222222222",
    address: "101 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
  {
    name: "Jack Doe",
    email: "jack.doe@example.com",
    phone: "3333333333",
    address: "123 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
  {
    name: "Jill Doe",
    email: "jill.doe@example.com",
    phone: "2222222222",
    address: "101 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
]);
const datePickerValue = ref<[string, string] | null>(null);

const toggleRtl = () => {
  if (globalThis.document?.documentElement.getAttribute("dir") === "rtl") {
    globalThis.document?.documentElement.setAttribute("dir", "ltr");
    isRtl.value = false;
  } else {
    globalThis.document?.documentElement.setAttribute("dir", "rtl");
    isRtl.value = true;
  }
};
const toggleTheme = () => {
  isDark.value = !isDark.value;
  nextTick(() => {
    if (isDark.value) {
      globalThis.document?.body.classList.add("am-theme-dark");
    } else {
      globalThis.document?.body.classList.remove("am-theme-dark");
    }
  });
};

const handleDelete = () => {
  console.log("Avatar deleted");
};

const handleReplace = () => {
  console.log("Avatar replaced");
};

onBeforeMount(() => {
  if (isDark.value) {
    globalThis.document?.body.classList.add("am-theme-dark");
  } else {
    globalThis.document?.body.classList.remove("am-theme-dark");
  }
});
</script>

<style lang="scss">
.theme-switch {
  position: fixed;
  bottom: 32px;
  right: 32px;
}

.rtl-switch {
  position: fixed;
  bottom: 32px;
  left: 32px;
}

.customize-icon-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
</style>

<style>
body.am-theme-dark {
  background-color: var(--theme-ground-level-2-foreground);
}
</style>
