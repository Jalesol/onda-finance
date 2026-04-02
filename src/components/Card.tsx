type CardProps = {
  title: string
  value: string
  color?: string
}

export default function Card({ title, value, color }: CardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-lg">
      <p className="text-sm text-slate-400">{title}</p>
      <h3 className={`mt-3 text-3xl font-bold ${color}`}>
        {value}
      </h3>
    </div>
  )
}