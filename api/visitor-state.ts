// Country prefixes distinguish regions with the same abbreviation, e.g. US-CA and IT-CA.
export function GET({ headers }: Request) {
  const country = headers.get('x-vercel-ip-country') ?? ''
  const region = headers.get('x-vercel-ip-country-region') ?? ''
  const state = /^[A-Z]{2}$/.test(country) && /^[A-Z0-9]{1,3}$/.test(region)
    ? `${country}-${region}`
    : null

  return Response.json({ state }, { headers: { 'Cache-Control': 'private, no-store' } })
}
