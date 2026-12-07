import { useEffect, useState } from 'react'
import { fetchShop } from './api.js'

// Products, shipping zones and demo flag, loaded once per visit.
let request = null

export function useShop() {
  const [state, setState] = useState({ loading: true, error: null, data: null })
  useEffect(() => {
    let alive = true
    request ??= fetchShop().catch((err) => {
      request = null // let a later visit retry
      throw err
    })
    request.then(
      (data) => alive && setState({ loading: false, error: null, data }),
      (err) => alive && setState({ loading: false, error: err.message, data: null }),
    )
    return () => {
      alive = false
    }
  }, [])
  return state
}
