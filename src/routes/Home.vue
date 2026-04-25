<script setup lang="ts">
</script>

<template>
    <div class="min-h-screen flex flex-col items-center justify-center gap-6 bg-neutral-100">
        <h1 class="text-5xl font-bold text-neutral-700">Post-it Notes</h1>
        <nav class="flex gap-4">
            <RouterLink to="/board" class="px-6 py-3 bg-yellow-200 shadow-md rounded-lg text-lg font-semibold text-neutral-700 hover:shadow-lg transition-shadow">Live Board</RouterLink>
            <RouterLink to="/send-letter" class="px-6 py-3 bg-blue-200 shadow-md rounded-lg text-lg font-semibold text-neutral-700 hover:shadow-lg transition-shadow">Send a Letter</RouterLink>
        </nav>
    </div>
</template>