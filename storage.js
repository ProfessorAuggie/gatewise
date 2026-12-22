// Run before the first theme or calendar read. Keep old values for rollback.
function migrateStorage(storage) {
  const legacy = 'gatewise'
  const suffixes = ['', 'Theme', 'Layout', 'Schedule']
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i)
    if (key?.startsWith(legacy + 'Schedule-')) suffixes.push(key.slice(legacy.length))
  }
  for (const suffix of suffixes) {
    const key = 'gategrid' + suffix
    const value = storage.getItem(legacy + suffix)
    if (value !== null && storage.getItem(key) === null) storage.setItem(key, value)
  }
}
migrateStorage(localStorage)
