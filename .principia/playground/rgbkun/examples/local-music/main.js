export function run({ module }) {
  const picker = document.querySelector('#principia-audio-file')
  const clear = document.querySelector('#principia-audio-clear')
  const host = document.querySelector('#principia-audio-player')
  const status = document.querySelector('#principia-audio-status')
  if (!picker || !clear || !host || !status) throw new Error('Audio controls are missing.')
  const audio = document.createElement('audio')
  audio.controls = true
  audio.preload = 'metadata'
  picker.accept = 'audio/*,.mp3,.wav,.ogg,.flac,.m4a,.aac,.opus'
  host.append(audio)
  let url
  function release() {
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    if (url) URL.revokeObjectURL(url)
    url = undefined
  }
  function reset() {
    release()
    picker.value = ''
    status.textContent = 'No file selected.'
  }
  function choose() {
    const file = picker.files?.[0]
    if (!file) return
    release()
    if (file.size > 100 * 1024 * 1024 || !file.size ||
      !(file.type.startsWith('audio/') || (!file.type && /\.(mp3|wav|ogg|flac|m4a|aac|opus)$/i.test(file.name)))) {
      picker.value = ''
      status.textContent = 'Select a supported audio file up to 100 MiB.'
      return
    }
    url = URL.createObjectURL(file)
    audio.src = url
    status.textContent = file.name
  }
  function failed() { if (url) status.textContent = 'This browser could not decode the selected audio.' }
  picker.addEventListener('change', choose)
  clear.addEventListener('click', reset)
  audio.addEventListener('error', failed)
  // Replace the native audio player with your package's public API here.
  console.info('Available package exports:', Object.keys(module).sort())
  return () => {
    picker.removeEventListener('change', choose)
    clear.removeEventListener('click', reset)
    audio.removeEventListener('error', failed)
    release()
    audio.remove()
  }
}
