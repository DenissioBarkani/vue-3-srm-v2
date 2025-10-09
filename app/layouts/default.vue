<script setup lang="ts">
// import Sidebar from '~/components/layout/Sidebar.vue';

console.log(123)
</script>


<template>
    <section class="grid" style="min-height: 100vh">
        <LayoutSidebar />
        <div>
            11323132 helllpo
            <slot></slot>
        </div>
    </section>
</template>

<style scoped>

.grid {
    display: grid;
    grid-template-columns: 1fr 6fr;
}
</style>
