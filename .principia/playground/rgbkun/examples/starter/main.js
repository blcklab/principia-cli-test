export function run({ module, imports, inputs }) {
  const target = document.querySelector('#demo-widget')

  if (!(target instanceof HTMLElement)) {
    throw new Error('The demo element was not found.')
  }

  console.info('Package exports:', Object.keys(module).sort())
  console.info('Runtime imports:', Object.keys(imports).sort())
  console.info('Control values:', inputs)

  // Initialize your package here. Package exports are available through module.
  // const instance = module.create(target, inputs)

  return () => {
    // instance?.destroy?.()
  }
}
