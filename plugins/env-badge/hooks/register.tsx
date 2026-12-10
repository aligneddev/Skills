import type { Register } from 'claude-code'

// shortcut: sandbox name = hostname (assumed sbx sets it); verify inside a sandbox, then pin to an env var if not.
export const register: Register = on => {
  let text: string | undefined

  on('session.start', async ($, e, next) => {
    const { platform } = await $.session.info()
    if (platform === 'windows') text = 'windows'
    else {
      const out = await $.process.run(['hostname'])
      text = `sbx: ${String(out.stdout ?? '').trim() || platform}`
    }
    return next(e)
  })

  // Adding a mode label puts the badge in the same footer slot as account-badge, whichever hook draws it.
  on('ui.render', { component: 'SessionMode' }, async ($, e, next) =>
    next(text === undefined ? e : { ...e, props: { ...e.props, modes: [...e.props.modes, text] } }),
  )
}
