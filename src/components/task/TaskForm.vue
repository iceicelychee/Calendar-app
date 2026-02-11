<template>
  <div class="task-form">
    <div class="form-group">
      <label>标题</label>
      <input
        v-model="form.title"
        type="text"
        placeholder="任务标题..."
        class="form-input"
        ref="titleInput"
      />
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>开始时间</label>
        <input v-model="form.startTime" type="datetime-local" class="form-input" />
      </div>
      <div class="form-group">
        <label>结束时间</label>
        <input v-model="form.endTime" type="datetime-local" class="form-input" />
      </div>
    </div>

    <div class="form-group">
      <label>描述</label>
      <textarea
        v-model="form.description"
        placeholder="任务描述（可选）..."
        class="form-textarea"
        rows="3"
      ></textarea>
    </div>

    <div class="form-group">
      <label>颜色</label>
      <div class="color-picker">
        <button
          v-for="color in TASK_COLORS"
          :key="color"
          :class="['color-swatch', { active: form.color === color }]"
          :style="{ background: color }"
          @click="form.color = color"
        ></button>
      </div>
    </div>

    <div v-if="validationError" class="form-error">{{ validationError }}</div>

    <div class="form-actions">
      <button v-if="isEditing" class="btn btn-danger" @click="onDelete">删除</button>
      <div class="form-actions-right">
        <button class="btn btn-secondary" @click="emit('cancel')">取消</button>
        <button class="btn btn-primary" @click="onSubmit">
          {{ isEditing ? '保存' : '创建' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, nextTick } from 'vue'
import { TASK_COLORS } from '../../types'
import type { Task, TaskFormData } from '../../types'
import { formatDateForInput } from '../../utils/date'

const props = defineProps<{
  task?: Task | null
  defaultDate?: Date | null
}>()

const emit = defineEmits<{
  submit: [data: TaskFormData]
  delete: [id: string]
  cancel: []
}>()

const titleInput = ref<HTMLInputElement | null>(null)

const isEditing = computed(() => !!props.task)

const form = reactive<TaskFormData>({
  title: '',
  description: '',
  startTime: '',
  endTime: '',
  color: TASK_COLORS[0],
})

const validationError = ref('')

onMounted(async () => {
  if (props.task) {
    form.title = props.task.title
    form.description = props.task.description
    form.startTime = props.task.startTime.slice(0, 16)
    form.endTime = props.task.endTime.slice(0, 16)
    form.color = props.task.color
  } else if (props.defaultDate) {
    const d = new Date(props.defaultDate)
    d.setHours(9, 0, 0, 0)
    form.startTime = formatDateForInput(d)
    d.setHours(10, 0, 0, 0)
    form.endTime = formatDateForInput(d)
  }
  await nextTick()
  titleInput.value?.focus()
})

function onSubmit() {
  validationError.value = ''
  if (!form.title.trim()) {
    validationError.value = '请输入任务标题'
    return
  }
  if (!form.startTime || !form.endTime) {
    validationError.value = '请选择开始和结束时间'
    return
  }
  if (new Date(form.endTime) <= new Date(form.startTime)) {
    validationError.value = '结束时间必须晚于开始时间'
    return
  }
  emit('submit', { ...form })
}

function onDelete() {
  if (props.task) {
    emit('delete', props.task.id)
  }
}
</script>

<style scoped>
.task-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.form-group label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
}

.form-row {
  display: flex;
  gap: 12px;
}

.form-input,
.form-textarea {
  padding: 10px 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.form-input:focus,
.form-textarea:focus {
  border-color: var(--accent-color);
  box-shadow: 0 0 0 3px var(--accent-light);
}

.form-textarea {
  resize: vertical;
  min-height: 60px;
}

.color-picker {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.color-swatch {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  transition: transform 0.15s, border-color 0.15s;
}

.color-swatch:hover {
  transform: scale(1.15);
}

.color-swatch.active {
  border-color: var(--text-primary);
  transform: scale(1.15);
}

.form-error {
  color: #e74c3c;
  font-size: 13px;
  padding: 8px 12px;
  background: rgba(231, 76, 60, 0.1);
  border-radius: 6px;
}

.form-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--border-color);
}

.form-actions-right {
  display: flex;
  gap: 10px;
  margin-left: auto;
}

.btn {
  padding: 8px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.15s;
}

.btn-primary {
  background: var(--accent-color);
  color: #fff;
}

.btn-primary:hover {
  background: var(--accent-hover);
}

.btn-secondary {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.btn-secondary:hover {
  background: var(--border-color);
}

.btn-danger {
  color: #e74c3c;
  border: 1px solid #e74c3c;
}

.btn-danger:hover {
  background: rgba(231, 76, 60, 0.1);
}
</style>
