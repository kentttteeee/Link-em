export const instant = false
import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data, error } = await supabase
    .from('app_health')
    .select('id, label')
    .limit(1)

  return (
    <main className="p-8 font-sans">
      <h1 className="text-2xl font-bold">LinkedEM — M0 Foundation</h1>

      {error && (
        <p className="mt-4 text-red-600">Supabase error: {error.message}</p>
      )}

      {!error && data?.length === 0 && (
        <p className="mt-4 text-amber-600">
          Connected, but no rows returned (check the RLS policy).
        </p>
      )}

      {data && data.length > 0 && (
        <p className="mt-4">
          Row from Supabase: <strong>{data[0].label}</strong>
        </p>
      )}
    </main>
 )
}