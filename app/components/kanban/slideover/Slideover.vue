<script setup lang="ts">
import { useDealSlideStore } from "~/store/deal-slide.store";

// const first = ref(false)
// const second = ref(false)

// const store = useDealSlideStore();

// const isLocalOpen = computed({
//     get: () => store.isOpen,
//     set: (value) => {
//         store.isOpen = value;
//     },
// });

const open = ref(false);
</script>

<template>
    <USlideover
        v-model:open="open"
        title="Slideover with footer"
        description="This is useful when you want a form in a Slideover."
        :ui="{
            overlay: 'bg-black/40 dark:bg-black/60',
            panel: 'bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100',
            header: 'border-b border-border dark:border-neutral-800',
            body: 'p-4', // при желании: 'p-4 text-neutral-900 dark:text-neutral-100'
            footer: 'justify-end border-t border-border dark:border-neutral-800',
        }"
    >
        <UButton label="Open" color="neutral" variant="solid" />

        <template #body> 123 ADSdfsdfdskjfj dfjadjasdja </template>

        <template #footer="{ close }">
            <UButton
                label="Cancel"
                color="neutral"
                variant="outline"
                @click="close"
            />
            <UButton label="Submit" color="neutral" />
        </template>
    </USlideover>
</template>
