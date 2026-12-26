import ScheduleCall from '@/components/matches/ScheduleCall'

export default async function ScheduleCallPage({
  searchParams,
}: {
  searchParams: Promise<{ with?: string }>
}) {
  const { with: name } = await searchParams
  return <ScheduleCall name={name} />
}
