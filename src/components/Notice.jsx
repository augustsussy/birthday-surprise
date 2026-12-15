import { online } from '../lib/store'
export default function Notice() {
  return online ? null : <p className="notice">Saving to this device only. Connect Supabase (see README) so both of you see the same photos and letters.</p>
}
