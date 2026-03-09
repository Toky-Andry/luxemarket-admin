<template>
  <div class="relative" ref="el">
    <button @click.stop="toggle" class="relative p-1.5 text-[#646887] hover:bg-[#f6f6f8] rounded-lg transition-colors">
      <span class="material-symbols-outlined" style="font-size:20px">chat_bubble</span>
      <span class="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
    </button>
    <Transition name="pop">
      <div v-if="show" class="absolute right-0 top-10 w-80 bg-white rounded-xl border border-[#dcdde5] shadow-xl z-50 overflow-hidden flex flex-col" style="height:420px" @click.stop>
        <div class="px-4 py-3 border-b border-[#dcdde5] flex items-center justify-between shrink-0">
          <h4 class="text-xs font-bold text-[#111217]">Messages</h4>
          <span class="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full">{{ unread }} unread</span>
        </div>

        <!-- Contact list -->
        <div v-if="!activeChat" class="divide-y divide-[#dcdde5] overflow-y-auto flex-1">
          <div v-for="c in contacts" :key="c.id"
            class="flex items-center gap-3 px-4 py-3 hover:bg-[#f6f6f8] cursor-pointer transition-colors"
            @click.stop="openChat(c)">
            <div class="relative shrink-0">
              <img :src="c.avatar" class="w-8 h-8 rounded-full object-cover border border-[#dcdde5]" />
              <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white" :class="c.online ? 'bg-emerald-500' : 'bg-slate-300'"></span>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between">
                <p class="text-xs font-semibold text-[#111217]">{{ c.name }}</p>
                <p class="text-[9px] text-[#646887]">{{ c.time }}</p>
              </div>
              <p class="text-[10px] text-[#646887] truncate">{{ c.lastMsg }}</p>
            </div>
            <div v-if="c.unread" class="w-4 h-4 bg-primary rounded-full flex items-center justify-center shrink-0">
              <span class="text-[9px] font-bold text-white">{{ c.unread }}</span>
            </div>
          </div>
        </div>

        <!-- Chat window -->
        <div v-else class="flex flex-col flex-1 overflow-hidden">
          <div class="flex items-center gap-2 px-3 py-2 border-b border-[#dcdde5] shrink-0">
            <button @click.stop="activeChat = null" class="p-1 text-[#646887] hover:text-primary rounded">
              <span class="material-symbols-outlined" style="font-size:16px">arrow_back</span>
            </button>
            <img :src="activeChat.avatar" class="w-7 h-7 rounded-full object-cover" />
            <div>
              <p class="text-xs font-bold text-[#111217] leading-none">{{ activeChat.name }}</p>
              <p class="text-[9px] text-emerald-500">{{ activeChat.online ? 'Online' : 'Offline' }}</p>
            </div>
          </div>
          <div class="flex-1 overflow-y-auto p-3 space-y-2">
            <div v-for="(msg, i) in messages" :key="i" class="flex" :class="msg.me ? 'justify-end' : 'justify-start'">
              <div class="max-w-[75%] px-3 py-2 rounded-xl text-[10px] leading-relaxed"
                :class="msg.me ? 'bg-primary text-white rounded-br-sm' : 'bg-[#f6f6f8] text-[#111217] rounded-bl-sm'">
                {{ msg.text }}
              </div>
            </div>
          </div>
          <div class="px-3 py-2 border-t border-[#dcdde5] flex gap-2 shrink-0">
            <input v-model="newMsg" @keyup.enter="send" @click.stop
              class="flex-1 px-3 py-1.5 bg-[#f6f6f8] rounded-lg text-xs border border-[#dcdde5] focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="Type a message..." />
            <button @click.stop="send" class="p-1.5 bg-primary text-white rounded-lg hover:bg-primary/90">
              <span class="material-symbols-outlined" style="font-size:15px">send</span>
            </button>
          </div>
        </div>

      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const show       = ref(false)
const el         = ref<HTMLElement | null>(null)
const activeChat = ref<any>(null)
const newMsg     = ref('')

const toggle = () => show.value = !show.value

const handleOutside = (e: MouseEvent) => {
  if (el.value && !el.value.contains(e.target as Node)) show.value = false
}
onMounted(() => document.addEventListener('click', handleOutside))
onUnmounted(() => document.removeEventListener('click', handleOutside))

const contacts = ref([
  { id: 1, name: 'Marcus Wright',   lastMsg: 'The Q4 report is ready...',      time: '2m', unread: 2, online: true,  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsjdlbY9eCy1Ehx4gKUnkfjkEHaTlRID8dL6nbUL83tTBxFKUEbwh2iy7gcdduqJD4Ch2f-Wopfz05MhZMtbIwVPYOQxrOpz5g4EYzZyeLSsv1UL_uP3TMDWvK15AdwindeGPu6vwFTaMfT80c5E33hmBhLFCCwVxtcdG0TCcepRJ083QkLaZ_prKyZ-IcKDr1KFOb8e-7umSj7ey6AE_F0tMTTSa1nHDLfcW3tTCnfu4CkfZXrBF_L8axKRmQ7iN8TYuH5a82lAs' },
  { id: 2, name: 'Julian Dash',     lastMsg: 'Can you approve the campaign?',  time: '1h', unread: 1, online: true,  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE' },
  { id: 3, name: 'Sarah Kim',       lastMsg: 'Invite accepted, thanks!',        time: '3h', unread: 0, online: false, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuUW4OLGfYq37jurejWBAtG5LC0QdWGzf9DuR1HczmuSedpyz40xMTIL7VghZDES3nPjaIft9liBkd5DmUL4_tPwjKO9uhZfooZY4Pu3Xp0wdhNYq77IhRY3pRZfQwrVb5cek8yylwqb0hm_mdrPAammVWcpIyVCXgrTR7P1EQF7IjJH-2GIaRTKj4y5_nfxmcuw4Qe6eDCN_CVNq1yFRnPlZj8gjyQXOi-NCH_ifjVzxb8iL-FvU82Eau83HfGMlQna2gvunM9sY' },
  { id: 4, name: 'Elena Rodriguez', lastMsg: 'The new collection looks great!', time: 'Yd', unread: 0, online: false, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAs0AtbJ088sb6dp817QtvsU3Uf-BsjnIj3YtCcGJzyYoJ9U5coEfOORV0yutUpnu1AWqWBvcoICL5JXnCdx3NgWYQ6rxGCrZr4i27sRJ5SdJRMrn-_ex26i-tK4vEBtXV4RziJafHHtWICI-CgsUvAKt1IDmGMtFiVjDotf3h19vtnMlkMbbObqVbK9srfvHhzDpCcNhhG-sknWNcoVDElNsLBJ797NndDw0pErIOGW0ysQr30JsopDdMQkbx0qRJ3a3BJjYAYuAI' },
])

const messages = ref([
  { text: 'Hey, the Q4 report is ready for review.', me: false },
  { text: 'Great! I will check it this afternoon.', me: true },
  { text: 'Also, the Stripe integration needs attention.', me: false },
])

const unread = computed(() => contacts.value.filter(c => c.unread > 0).length)

const openChat = (c: any) => { activeChat.value = c; c.unread = 0 }
const send = () => {
  if (!newMsg.value.trim()) return
  messages.value.push({ text: newMsg.value, me: true })
  newMsg.value = ''
}
</script>

<style scoped>
.pop-enter-active, .pop-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
.pop-enter-from, .pop-leave-to { opacity: 0; transform: translateY(-6px) scale(0.97); }
</style>