import DateTable from '@/components/matches/DateTable'

export default async function ReserveDatePage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string }>
}) {
  return <DateTable justMatched={(await searchParams).new === '1'} />
}
