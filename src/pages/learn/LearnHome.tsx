import { Link } from 'react-router-dom'
import { ALL_TRACKS } from '../../data/tracks'
import TrackCard from '../../components/learn/TrackCard'

export default function LearnHome() {
  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Learn</h1>
        <p className="text-gray-400 mt-1">
          10 tracks covering foundations to advanced play. Each track is independently testable.
        </p>
      </div>

      <div className="space-y-4">
        {ALL_TRACKS.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
          />
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/progress"
          className="text-yellow-400 hover:text-yellow-300 text-sm transition-colors"
        >
          Retake a placement quiz from Progress →
        </Link>
      </div>
    </div>
  )
}
