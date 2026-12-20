import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'

async function HealthCheck() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('app_health')
    .select('id, label')
    .limit(1)

  if (error) return <p className="text-red-600">Supabase error: {error.message}</p>
  if (data!.length === 0) return <p className="text-amber-600">Connected, but no rows returned (check the RLS policy).</p>
  return <p className="text-green-600">✅ Supabase connected — M0 health check passed.</p>
}

export default function Home() {
  return (
    <main className="p-8 font-sans">
      <h1 className="text-2xl font-bold">LinkedEM — M0 Foundation</h1>
      <Suspense fallback={<p className="mt-4">Checking database…</p>}>
        <HealthCheck />
      </Suspense>
    </main>
  )
}
