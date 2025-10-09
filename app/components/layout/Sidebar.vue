<script lang="ts" setup>
// import Button from '../ui/button/Button.vue';

</script>

<template>
    <aside class="px-5 py-8 bg-sidebar h-full relative w-full">
        <nuxt-link to="/" class="mb-10 block">
            <nuxt-img
                src="/logo.svg"
                alt="Logo"
                width="100"
                class="mx-auto"
            >
        </nuxt-img>
        </nuxt-link>

        <div>
            <UiButton>Click me</UiButton>
        </div>

    </aside>
</template>
