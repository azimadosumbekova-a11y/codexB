export default function SubmitButton({ loading = false, children }) {
  return (
    <button className="submit" type="submit" disabled={loading}>
      {loading ? <span className="spin" /> : children}
    </button>
  )
}
