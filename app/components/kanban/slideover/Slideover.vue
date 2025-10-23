<script setup lang="ts">
import { useDealSlideStore } from "~/store/deal-slide.store";

// const first = ref(false)
// const second = ref(false)

const store = useDealSlideStore();

const isLocalOpen = computed({
    get: () => store.isOpen,
    set: (value) => {
        store.isOpen = value;
    },
});

// const open = ref(false);
</script>

<template>
    <USlideover
        v-model:open="isLocalOpen"
        title="Детали сделки"
        variant="solid"
        description="Просмотр и редактирование информации о сделке"
        :ui="{
            overlay: 'bg-black/70',
            content:
                'bg-gray-900 text-white border border-gray-700 rounded-l-xl shadow-2xl',
            header: 'border-b border-gray-700 px-6 py-4 bg-gray-900',
            body: 'px-6 py-5 bg-gray-900',
            footer: 'border-t border-gray-700 px-6 py-4 flex gap-3 bg-gray-900',
            title: 'text-lg font-semibold text-white',
            description: 'text-sm text-gray-300',
        }"
    >
        <!-- <UButton label="Открыть детали" color="primary" variant="solid" /> -->

        <template #body>
            <div class="h-full">
                <KanbanSlideoverTop />
            </div>
        </template>

        <template #footer="{ close }">
            <UButton
                label="Отмена"
                color="neutral"
                variant="outline"
                @click="close"
            />
        </template>
    </USlideover>
</template>
