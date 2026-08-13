import { useRegisterSW } from 'virtual:pwa-register/react'

/**
 * Registers the service worker and surfaces two small, dismissible
 * notifications:
 *  - "offline ready": the app shell has been cached and now works offline.
 *  - "update available": a new version was built; the user can reload to
 *    apply it immediately instead of the update being applied silently.
 *
 * Keeping update handling user-driven (rather than auto-reloading) avoids
 * interrupting whatever the user is doing when a new deployment lands.
 */
function PwaUpdateNotifier() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(swUrl, registration) {
      if (!registration) {
        return
      }

      // Periodically check for a new service worker so long-lived tabs
      // still notice new deployments.
      const CHECK_INTERVAL_MS = 60 * 60 * 1000

      setInterval(() => {
        registration.update().catch(() => {
          // Network errors while checking for updates are non-fatal.
        })
      }, CHECK_INTERVAL_MS)
    },
    onRegisterError(error) {
      console.error('Service worker registration failed', error)
    },
  })

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  if (!offlineReady && !needRefresh) {
    return null
  }

  return (
    <div className="pwa-toast" role="status">
      <span className="pwa-toast-message">
        {needRefresh
          ? 'A new version of Pocket Tasks is available.'
          : 'Pocket Tasks is ready to work offline.'}
      </span>

      <div className="pwa-toast-actions">
        {needRefresh ? (
          <button
            className="pwa-toast-button primary"
            type="button"
            onClick={() => updateServiceWorker(true)}
          >
            Reload
          </button>
        ) : null}

        <button className="pwa-toast-button" type="button" onClick={close}>
          Dismiss
        </button>
      </div>
    </div>
  )
}

export default PwaUpdateNotifier
