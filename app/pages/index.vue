<script setup lang="ts">
import { type ICard, type IColumn } from '~/components/kanban/kanban.types';

useSeoMeta({
	title: 'Home | CRM System',
})
const dragCardRef = ref<ICard | null>(null)
const sourceColumnRef = ref<IColumn | null>(null)
</script>
<template>
    <div class="p-10">
        <h1 class="font-bold text-2xl mb-10">CRM System by RED Group</h1>
        <div>
            <ui-card class="mb-3" draggable="true">
                <ui-card-header>name card</ui-card-header>
                <ui-card-content>компания</ui-card-content>
                <ui-card-footer>Data</ui-card-footer>
            </ui-card>
        </div>
    </div>
</template>
