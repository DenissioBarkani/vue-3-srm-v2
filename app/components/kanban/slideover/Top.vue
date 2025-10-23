<script setup lang="ts">
import dayjs from "dayjs";
import { convertCurrency } from "~/lib/convertCurrency";
import { useDealSlideStore } from "~/store/deal-slide.store";

const store = useDealSlideStore();
</script>

<template>
    <div class="border border-gray-700 bg-gray-800/50 rounded-lg p-6 shadow-lg">
        <div class="uppercase font-bold text-xl mb-6 text-violet-400">
            О сделке
        </div>
        <KanbanSlideoverLabel label-text="Наименование">
            <h2 class="text-white font-semibold">
                {{ store.card?.name }}
            </h2>
        </KanbanSlideoverLabel>
        <KanbanSlideoverLabel label-text="Сумма">
            <span class="text-violet-400 font-bold text-lg">
                {{ convertCurrency(store.card?.price || 0) }}
            </span>
        </KanbanSlideoverLabel>
        <KanbanSlideoverLabel label-text="Статус">
            <UiBadge variant="outline">
                {{ store.card?.status }}
            </UiBadge>
        </KanbanSlideoverLabel>
        <KanbanSlideoverLabel label-text="Клиент">
            <span class="text-white">{{ store.card?.companyName }}</span>
        </KanbanSlideoverLabel>
        <KanbanSlideoverLabel label-text="Дата создания">
            <span class="text-gray-300">
                {{ dayjs(store.card?.$createdAt).format("DD MMMM YYYY") }}
            </span>
        </KanbanSlideoverLabel>
    </div>
</template>
