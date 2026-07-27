import { useParams, useNavigate } from 'react-router-dom'
import { TRACK_MAP } from '../../data/tracks'
import { useProgressStore } from '../../store/progressStore'
import PlacementQuiz from '../../components/quiz/PlacementQuiz'

export default function TrackQuizPage() {
  const { trackId } = useParams<{ trackId: string }>()
  const navigate = useNavigate()
  const { testOutTrack } = useProgressStore()
  const track = trackId ? TRACK_MAP[trackId] : null

  if (!track) {
    return <div className="p-6 text-gray-400">Track not found.</div>
  }

  return (
    <PlacementQuiz
      track={track}
      onComplete={(passed) => {
        if (passed) testOutTrack(track.id, track.lessonIds)
        navigate(`/learn/${track.id}`)
      }}
      onExit={() => navigate(`/learn/${track.id}`)}
    />
  )
}
