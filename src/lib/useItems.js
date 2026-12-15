import { useState, useEffect, useCallback } from 'react'
import { listItems } from './store'
export default function useItems(kind) {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  const reload = useCallback(() => listItems(kind).then(r => { setItems(r); setError('') }).catch(() => setError('Could not load. Check your connection.')).finally(() => setLoading(false)), [kind])
  useEffect(() => { reload() }, [reload])
  return { items, loading, error, reload }
}
