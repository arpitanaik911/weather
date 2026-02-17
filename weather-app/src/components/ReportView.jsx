import { useState } from 'react'
import { jsPDF } from 'jspdf'

function ReportView({ report }) {
  const [feedback, setFeedback] = useState('')

  if (!report) {
    return (
      <div className="card">
        <p className="muted">
          Generate a report after loading at least the current weather.
        </p>
      </div>
    )
  }

  const { text, json } = report

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setFeedback('Report copied to clipboard.')
      setTimeout(() => setFeedback(''), 2500)
    } catch (error) {
      setFeedback('Unable to copy report. Please copy manually.')
      setTimeout(() => setFeedback(''), 2500)
    }
  }

  const handleDownloadPdf = () => {
    try {
      const doc = new jsPDF()
      const marginLeft = 14
      const marginTop = 18
      const maxWidth = 180

      doc.setFontSize(16)
      doc.text('Weather Report', marginLeft, marginTop)

      doc.setFontSize(11)
      const lines = doc.splitTextToSize(text, maxWidth)
      doc.text(lines, marginLeft, marginTop + 8)

      const locationName = json?.location?.name || 'weather-report'
      const datePart = json?.date || new Date().toISOString().split('T')[0]

      doc.save(`${locationName}-${datePart}.pdf`)
    } catch {
      setFeedback('Unable to generate PDF in this browser.')
      setTimeout(() => setFeedback(''), 2500)
    }
  }

  return (
    <div className="card report-card">
      <div className="report-actions">
        <button type="button" className="secondary-button" onClick={handleCopy}>
          Copy to Clipboard
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={handleDownloadPdf}
        >
          Download PDF
        </button>
      </div>
      {feedback && <p className="feedback-text">{feedback}</p>}
      <pre className="preformatted">{text}</pre>
    </div>
  )
}

export default ReportView

