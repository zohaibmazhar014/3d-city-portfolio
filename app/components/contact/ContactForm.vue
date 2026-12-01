<script setup lang="ts">
import { submitContact } from '~/utils/contact'

const name = ref('')
const email = ref('')
const projectType = ref('Website')
const message = ref('')
const error = ref('')
const success = ref('')
const sending = ref(false)

const types = ['Website', 'Web Application', 'E-commerce', 'Full-Stack Application', 'Other']

async function onSubmit() {
  sending.value = true
  error.value = ''
  success.value = ''
  const result = await submitContact({
    name: name.value,
    email: email.value,
    projectType: projectType.value,
    message: message.value
  })
  sending.value = false
  if (!result.ok) error.value = result.message
  else {
    success.value = result.message
    name.value = ''
    email.value = ''
    message.value = ''
  }
}
</script>

<template>
  <form class="form panel" @submit.prevent="onSubmit">
    <label>
      Name
      <input v-model="name" name="name" autocomplete="name" required minlength="2">
    </label>
    <label>
      Email
      <input v-model="email" name="email" type="email" autocomplete="email" required>
    </label>
    <label>
      Project Type
      <select v-model="projectType" name="projectType" required>
        <option v-for="type in types" :key="type" :value="type">{{ type }}</option>
      </select>
    </label>
    <label>
      Message
      <textarea v-model="message" name="message" required minlength="12" />
    </label>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <p v-if="success" class="status-dot" role="status">{{ success }}</p>
    <MagneticButton submit>{{ sending ? 'STAGING…' : 'SEND TO THE HUB' }}</MagneticButton>
  </form>
</template>
