<script lang="ts" setup>
// import Button from '../ui/button/Button.vue';

import { account } from "~/lib/appwrite";
import { useAuthStore, useIsLoadingStore } from "~/store/auth.store";

const store = useAuthStore();
const isLoadingStore = useIsLoadingStore();
const router = useRouter();

const logout = async () => {
    isLoadingStore.set(true);
    await account.deleteSession("current");
    store.clear();
    await router.push("/login");
    isLoadingStore.set(false);
};
</script>

<template>
    <aside class="px-5 py-8 bg-sidebar h-full relative w-full">
        <nuxt-link to="/" class="mb-10 block">
            <nuxt-img src="/logo.svg" alt="Logo" width="100" class="mx-auto">
            </nuxt-img>
        </nuxt-link>
        <button
            @click="logout"
            class="absolute top-2 right-3 transition-colors hover:text-primary"
        >
            <Icon size="22" name="line-md:logout" />
        </button>
        <LayoutMenu></LayoutMenu>
        <!-- <div>
            <UiButton>Click me</UiButton>
        </div> -->
    </aside>
</template>
