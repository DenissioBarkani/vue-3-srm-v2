<script setup lang="ts">
// import Sidebar from '~/components/layout/Sidebar.vue';
import { account } from "~/lib/appwrite";
import { useAuthStore, useIsLoadingStore } from "~/store/auth.store";
console.log(123);

const isLoadingStore = useIsLoadingStore();
const authStore = useAuthStore();
const router = useRouter();

onMounted(async () => {
    try {
        const user = await account.get();
        if (user) {
            authStore.set(user);
        }
    } catch (err) {
        console.log(err);
        router.push("/login");
    } finally {
        isLoadingStore.set(false);
    }
});
</script>

<template>
    <LayoutLoader v-if="isLoadingStore.isLoading"></LayoutLoader>
    <section
        v-else
        :class="{ grid: authStore.isAuth }"
        style="min-height: 100vh"
    >
        <LayoutSidebar v-if="authStore.isAuth" />
        <div>
            <NuxtPage />
        </div>
    </section>
</template>

<style scoped>
.grid {
    display: grid;
    grid-template-columns: 1fr 6fr;
}
</style>
