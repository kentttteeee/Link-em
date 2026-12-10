import { getSupabaseServerClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

type HealthCheckRow = {
  id: number
  label: string
  created_at: string
}

export default async function Home() {
  let row: HealthCheckRow | null = null
  let errorMessage: string | null = null

  try {
    const supabase = getSupabaseServerClient()

    const { data, error } = await supabase
      .from('m0_health_check')
      .select('id, label, created_at')
      .order('id', { ascending: true })
      .limit(1)
      .maybeSingle()

    if (error) {
      throw new Error(error.message)
    }

    row = data
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : 'Unknown error'
  }

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-slate-900">LinkedEM</h1>
        <p className="mt-1 text-sm text-slate-600">
          Milestone M0 — Foundation. Connection check only.
        </p>

        <section className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Database connection
          </h2>

          {errorMessage && (
            <div className="mt-4 rounded-md border border-red-300 bg-red-50 p-4">
              <p className="font-medium text-red-800">Connection failed</p>
              <p className="mt-1 font-mono text-sm text-red-700">
                {errorMessage}
              </p>
            </div>
          )}

          {!errorMessage && !row && (
            <div className="mt-4 rounded-md border border-amber-300 bg-amber-50 p-4">
              <p className="font-medium text-amber-800">
                Connected, but the table is empty
              </p>
              <p className="mt-1 text-sm text-amber-700">
                The query succeeded and returned zero rows. Re-run the insert in
                the Supabase SQL Editor.
              </p>
            </div>
          )}

          {row && (
            <div className="mt-4 rounded-md border border-green-300 bg-green-50 p-4">
              <p className="font-medium text-green-800">Connected</p>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="font-medium text-slate-700">ID</dt>
                <dd className="font-mono text-slate-900">{row.id}</dd>

                <dt className="font-medium text-slate-700">Label</dt>
                <dd className="font-mono text-slate-900">{row.label}</dd>

                <dt className="font-medium text-slate-700">Created</dt>
                <dd className="font-mono text-slate-900">
                  {new Date(row.created_at).toLocaleString('en-GB', {
                    timeZone: 'Asia/Jakarta',
                  })}{' '}
                  WIB
                </dd>
              </dl>
            </div>
          )}
        </section>

        <p className="mt-6 text-xs text-slate-500">
          This is a technical health-check row, not a profile. It will be
          removed when the real schema is created in M1.
        </p>
      </div>
    </main>
  )
}
