<!-- @file AdminMomentMetaFields.vue @description 动态话题、地点、设备与心情：历史候选下拉与自由输入 -->
<template>
  <div class="moment-meta__field moment-meta__field--topics">
    <label :for="topicsInputId">{{ $t('admin-content.momentForm.topics') }}</label>
    <div class="moment-meta__topics">
      <span v-for="topic in value.topics" :key="topic" class="moment-meta__chip">
        <span>#{{ topic }}</span>
        <button
          type="button"
          :aria-label="$t('admin-content.momentForm.removeTopic', { topic })"
          @click="removeTopic(topic)"
        >
          <Icon name="lucide:x" size="12" aria-hidden="true" />
        </button>
      </span>
      <input
        :id="topicsInputId"
        v-model="topicDraft"
        :list="topicsListId"
        :aria-label="$t('admin-content.momentForm.topicsAria')"
        :placeholder="$t('admin-content.momentForm.topicsPlaceholder')"
        maxlength="40"
        @click="openSuggestions"
        @keydown.enter="onTopicEnter"
        @change="addTopic"
      />
    </div>
    <datalist :id="topicsListId">
      <option v-for="topic in topicOptions" :key="topic" :value="topic" />
    </datalist>
  </div>
  <div class="moment-editor__row">
    <label
      >{{ $t('admin-content.momentForm.location')
      }}<span class="moment-meta__combo">
        <input
          :value="value.location"
          :list="locationsListId"
          :placeholder="$t('admin-content.momentForm.locationPlaceholder')"
          maxlength="160"
          @click="openSuggestions"
          @input="change('location', ($event.target as HTMLInputElement).value)"
        />
        <Icon class="moment-meta__chevron" name="lucide:chevron-down" size="16" aria-hidden="true" />
      </span>
      <datalist :id="locationsListId">
        <option v-for="location in suggestions.locations" :key="location" :value="location" />
      </datalist>
    </label>
    <label
      >{{ $t('admin-content.momentForm.device')
      }}<span class="moment-meta__combo">
        <input
          :value="value.device"
          :list="devicesListId"
          :placeholder="$t('admin-content.momentForm.devicePlaceholder')"
          maxlength="80"
          @click="openSuggestions"
          @input="change('device', ($event.target as HTMLInputElement).value)"
        />
        <Icon class="moment-meta__chevron" name="lucide:chevron-down" size="16" aria-hidden="true" />
      </span>
      <datalist :id="devicesListId">
        <option v-for="device in suggestions.devices" :key="device" :value="device" />
      </datalist>
    </label>
    <label
      >{{ $t('admin-content.momentForm.mood')
      }}<span class="moment-meta__combo">
        <input
          :value="value.mood"
          :list="moodsListId"
          :placeholder="$t('admin-content.momentForm.moodPlaceholder')"
          maxlength="80"
          @click="openSuggestions"
          @input="change('mood', ($event.target as HTMLInputElement).value)"
        />
        <Icon class="moment-meta__chevron" name="lucide:chevron-down" size="16" aria-hidden="true" />
      </span>
      <datalist :id="moodsListId">
        <option v-for="mood in suggestions.moods" :key="mood" :value="mood" />
      </datalist>
    </label>
  </div>
</template>
<script setup lang="ts">
import type { MomentEditable, MomentFieldSuggestions } from '~/features/moment/types'

const props = defineProps<{
  value: Pick<MomentEditable, 'topics' | 'location' | 'device' | 'mood'>
  suggestions: MomentFieldSuggestions
}>()
const emit = defineEmits<{ change: [value: Partial<MomentEditable>] }>()

const uid = useId()
const topicsInputId = `moment-topics-${uid}`
const topicsListId = `moment-topics-list-${uid}`
const locationsListId = `moment-locations-list-${uid}`
const devicesListId = `moment-devices-list-${uid}`
const moodsListId = `moment-moods-list-${uid}`
const topicDraft = ref('')
const topicOptions = computed(() =>
  props.suggestions.topics.filter((topic) => !props.value.topics.includes(topic)),
)

function change<K extends keyof MomentEditable>(key: K, value: MomentEditable[K]) {
  emit('change', { [key]: value })
}

function openSuggestions(event: MouseEvent) {
  const input = event.currentTarget as HTMLInputElement
  if (typeof input.showPicker !== 'function') return
  try {
    input.showPicker()
  } catch {
    // 浏览器缺少用户手势或未实现 datalist 展开时保持普通输入
  }
}

function addTopic() {
  const values = topicDraft.value
    .split(/[,，]/)
    .map((value) => value.trim().replace(/^#+/, ''))
    .filter(Boolean)
  if (!values.length) return
  const topics = [...props.value.topics]
  for (const value of values) {
    if (topics.includes(value)) continue
    if (topics.length >= 10) break
    topics.push(value)
  }
  emit('change', { topics })
  topicDraft.value = ''
}

function onTopicEnter(event: KeyboardEvent) {
  if (event.isComposing) return
  event.preventDefault()
  addTopic()
}

function removeTopic(topic: string) {
  emit('change', { topics: props.value.topics.filter((value) => value !== topic) })
}
</script>
<style scoped lang="scss">
.moment-meta__field {
  display: grid;
  gap: 0.4rem;
  min-width: 0;
}
.moment-meta__field > label {
  color: var(--text-muted);
}
.moment-editor__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}
.moment-editor__row > label {
  display: grid;
  flex: 1 1 180px;
  gap: 0.4rem;
  min-width: 0;
}
.moment-editor__row > label input {
  width: 100%;
}
.moment-meta__combo {
  position: relative;
  display: block;
}
.moment-meta__combo input {
  padding-right: 2rem;
}
.moment-meta__chevron {
  position: absolute;
  top: 50%;
  right: 0.65rem;
  color: var(--text-muted);
  pointer-events: none;
  transform: translateY(-50%);
}
.moment-meta__topics {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.375rem;
  min-height: var(--admin-control-height);
  padding: 0.35rem 0.5rem;
  border: 1px solid var(--admin-control-border);
  border-radius: var(--admin-radius-control);
  background: var(--admin-control-bg);
}
.moment-meta__topics:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}
.moment-meta__topics input {
  flex: 1 1 10rem;
  width: auto;
  min-width: 8rem;
  min-height: 2rem;
  padding: 0.2rem;
  border: 0;
  background: transparent;
  box-shadow: none;
}
.moment-meta__topics input:focus {
  box-shadow: none;
}
.moment-meta__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.45rem 0.2rem 0.55rem;
  border: 1px solid var(--border-soft);
  border-radius: 999px;
  background: var(--surface-1);
  color: var(--text-main);
  font-size: 0.8125rem;
}
.moment-meta__chip button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  padding: 0;
  border-radius: 999px;
  color: var(--text-muted);
}
.moment-meta__chip button:hover {
  color: var(--text-main);
  background: var(--surface-2);
}
</style>
