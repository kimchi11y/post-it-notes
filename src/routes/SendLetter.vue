<script setup lang="ts">
import { ref } from 'vue'
import PocketBase from 'pocketbase'

const pb = new PocketBase('http://127.0.0.1:8090')

const text = ref('')
const author = ref('')
const sending = ref(false)
const success = ref(false)
const error = ref('')

async function submit() {
  if (!text.value.trim()) return

  error.value = ''
  sending.value = true

  try {
    await pb.collection('letters').create({
      text: text.value.trim(),
      author: author.value.trim() || 'Anonymous',
    })
    text.value = ''
    author.value = ''
    success.value = true
    setTimeout(() => (success.value = false), 3000)
  } catch (err) {
    error.value = 'Something went wrong. Please try again.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-neutral-100 flex items-center justify-center p-6 font-[Patrick_Hand,cursive]">
    <div class="w-full max-w-lg">
      <div class="mb-8 text-center">
        <h1 class="text-5xl font-bold text-neutral-700 font-[Indie_Flower,cursive] drop-shadow-sm">
          Send a Note
        </h1>
        <p class="mt-2 text-lg text-neutral-500">Write something you're grateful for</p>
      </div>

      <form
        class="bg-yellow-200 p-8 shadow-lg relative"
        style="transform: rotate(-1deg)"
        @submit.prevent="submit"
      >
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-400 shadow-sm border border-amber-300"></div>

        <textarea
          v-model="text"
          placeholder="I'm grateful for..."
          rows="5"
          class="w-full bg-transparent text-neutral-800 text-xl placeholder:text-neutral-400 resize-none outline-none leading-relaxed"
        ></textarea>

        <div class="mt-6 flex items-end gap-3">
          <input
            v-model="author"
            placeholder="Your name (optional)"
            class="flex-1 bg-transparent border-b-2 border-amber-300 text-neutral-700 text-lg placeholder:text-neutral-400 outline-none pb-1 focus:border-amber-500 transition-colors"
          />
          <button
            type="submit"
            :disabled="sending || !text.trim()"
            class="px-6 py-2 bg-neutral-800 text-yellow-200 text-lg rounded-lg shadow-md hover:bg-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            {{ sending ? 'Sending...' : 'Send' }}
          </button>
        </div>

        <p v-if="error" class="mt-4 text-red-600 text-center">{{ error }}</p>

        <Transition name="fade">
          <p v-if="success" class="mt-4 text-green-700 text-center text-lg font-semibold">
            Note sent! It'll appear on the board soon.
          </p>
        </Transition>
      </form>

      <div class="mt-8 text-center">
        <RouterLink
          to="/"
          class="text-neutral-500 text-lg hover:text-neutral-700 transition-colors underline"
        >
          Back to Home
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active {
  transition: opacity 0.4s ease;
}
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
