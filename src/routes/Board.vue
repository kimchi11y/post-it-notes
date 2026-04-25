<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import PocketBase from 'pocketbase'

const pb = new PocketBase('http://127.0.0.1:8090')

interface Letter {
  id: string
  text: string
  author: string
  created: string
}

const colors = [
  'bg-yellow-200',
  'bg-blue-200',
  'bg-pink-200',
  'bg-green-200',
  'bg-purple-200',
  'bg-orange-200',
  'bg-rose-200',
  'bg-teal-200',
]

const letters = ref<Letter[]>([])
const noteStyles = ref<Map<string, { rotation: number; offsetY: number; offsetX: number; color: string }>>(new Map())

function getRandomStyle(id: string) {
  if (noteStyles.value.has(id)) return noteStyles.value.get(id)!
  const style = {
    rotation: Math.random() * 10 - 5,
    offsetY: Math.random() * 8 - 4,
    offsetX: Math.random() * 8 - 4,
    color: colors[Math.floor(Math.random() * colors.length)],
  }
  noteStyles.value.set(id, style)
  return style
}

function addLetter(record: Letter) {
  if (!letters.value.find((l) => l.id === record.id)) {
    letters.value.push(record)
  }
}

onMounted(async () => {
  try {
    const records = await pb.collection('letters').getFullList({
      sort: '-created',
    })
    letters.value = records as unknown as Letter[]
  } catch (err) {
    console.error('Failed to fetch letters:', err)
  }

  pb.collection('letters').subscribe('*', (e) => {
    if (e.action === 'create') {
      const record = e.record as unknown as Letter
      addLetter(record)
    }
    if (e.action === 'delete') {
      letters.value = letters.value.filter((l) => l.id !== e.record.id)
    }
  })
})

onUnmounted(() => {
  pb.collection('letters').unsubscribe('*')
})
</script>

<template>
  <div class="min-h-screen bg-neutral-100 p-6 font-[Patrick_Hand,cursive] overflow-auto">
    <h1
      class="mb-8 text-center text-5xl font-bold tracking-wide text-neutral-700 font-[Indie_Flower,cursive] drop-shadow-sm"
    >
      Live Wall of Notes ({{ letters.length }} students)
    </h1>
    <h2 class="text-lg text-neutral-500 text-center mb-8">
      Built with Vuejs, Tailwind CSS and PocketBase!
    </h2>

    <TransitionGroup
      name="pop"
      tag="div"
      class="flex flex-wrap justify-center gap-6"
    >
      <div
        v-for="letter in letters"
        :key="letter.id"
        class="w-56 h-56 p-5 shadow-lg flex flex-col justify-between select-none transition-shadow duration-200 hover:shadow-2xl cursor-default"
        :class="[getRandomStyle(letter.id).color]"
        :style="{
          transform: `rotate(${getRandomStyle(letter.id).rotation}deg)`,
          marginTop: `${getRandomStyle(letter.id).offsetY}px`,
          marginLeft: `${getRandomStyle(letter.id).offsetX}px`,
        }"
      >
        <p class="text-lg text-neutral-800 leading-snug break-words overflow-hidden line-clamp-6">
          {{ letter.text }}
        </p>
        <span
          v-if="letter.author"
          class="mt-2 text-sm text-neutral-500 italic text-right truncate"
        >
          — {{ letter.author }}
        </span>
      </div>
    </TransitionGroup>

    <p
      v-if="letters.length === 0"
      class="mt-20 text-center text-2xl text-neutral-400"
    >
      No notes yet... Send one!
    </p>
  </div>
</template>

<style scoped>
.pop-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.pop-leave-active {
  transition: all 0.3s ease-in;
}
.pop-enter-from {
  opacity: 0;
  transform: scale(0) rotate(0deg) !important;
}
.pop-leave-to {
  opacity: 0;
  transform: scale(0.5) !important;
}
</style>
