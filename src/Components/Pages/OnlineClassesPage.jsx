import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function OnlineClassesPage() {
  const [courses, setCourses] = useState([])
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [showPaymentPopup, setShowPaymentPopup] = useState(false)

  // Get email from localStorage (placeholder since no login)
  const userEmail = localStorage.getItem('userEmail') || 'user@example.com'

  // Fetch all available courses
  useEffect(() => {
    axios.get('http://localhost:3000/api/classes')
      .then(res => setCourses(res.data))
      .catch(err => console.error('Failed to load courses:', err))
  }, [])

  // Fetch enrolled courses for user
  useEffect(() => {
    axios.get(`http://localhost:3000/api/enrollments/${userEmail}`)
      .then(res => setEnrolledCourses(res.data))
      .catch(err => console.error('Error fetching enrollments:', err))
  }, [userEmail])

  // Enroll after simulated payment
  const handlePaymentSuccess = async () => {
    if (!selectedCourse) return

    try {
      await axios.post('http://localhost:3000/api/enroll', {
        userEmail,
        courseId: selectedCourse._id,
        courseTitle: selectedCourse.title,
        meetingLink: selectedCourse.meetingLink,
        paid: true,
      })

      const res = await axios.get(`http://localhost:3000/api/enrollments/${userEmail}`)
      setEnrolledCourses(res.data)

      alert(`Payment successful and enrolled in ${selectedCourse.title}`)
    } catch (err) {
      console.error('Payment/enrollment failed:', err)
      alert('Something went wrong. Try again.')
    } finally {
      setSelectedCourse(null)
      setShowPaymentPopup(false)
    }
  }

  const handleEnrollClick = (course) => {
    const alreadyEnrolled = enrolledCourses.some(c => c.courseId === course._id)
    if (alreadyEnrolled) {
      alert('Already enrolled in this course.')
      return
    }

    setSelectedCourse(course)
    setShowPaymentPopup(true)
  }

  const handleJoinMeeting = (link, paid) => {
    if (!paid) {
      alert('Please pay to join this class.')
      return
    }
    window.open(link, '_blank')
  }

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ textAlign: 'center', marginBottom: 30 }}>Online Classes</h1>

      {/* All courses */}
      <section style={grid}>
        {courses.map(course => {
          const isEnrolled = enrolledCourses.some(e => e.courseId === course._id)

          return (
            <div key={course._id} style={card}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p><strong>Time:</strong> {new Date(course.meetingTime).toLocaleString()}</p>
              {isEnrolled ? (
                <p style={{ color: 'green', marginTop: 10 }}>Already Enrolled</p>
              ) : (
                <button onClick={() => handleEnrollClick(course)} style={blueBtn}>
                  Enroll Now
                </button>
              )}
            </div>
          )
        })}
      </section>

      {/* Enrolled section */}
      {enrolledCourses.length > 0 && (
        <section style={{ marginTop: 40 }}>
          <h2>Your Enrolled Classes</h2>
          <div style={grid}>
            {enrolledCourses.map(e => (
              <div key={e._id} style={card}>
                <h3>{e.courseTitle}</h3>
                <button
                  onClick={() => handleJoinMeeting(e.meetingLink, e.paid)}
                  style={{
                    ...blueBtn,
                    backgroundColor: e.paid ? '#28a745' : '#ffc107',
                    color: 'white'
                  }}
                >
                  {e.paid ? 'Join Meeting' : 'Pay to Join'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Simulated payment popup */}
      {showPaymentPopup && selectedCourse && (
        <div style={popupOverlay}>
          <div style={popupBox}>
            <h2>Pay for {selectedCourse.title}</h2>
            <p>Click the button below to simulate payment.</p>
            <button onClick={handlePaymentSuccess} style={greenBtn}>Simulate Payment</button>
            <button onClick={() => setShowPaymentPopup(false)} style={redBtn}>Cancel</button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: 40, textAlign: 'center' }}>
        <Link to="/">
          <button style={grayBtn}>Back to Home</button>
        </Link>
      </div>
    </div>
  )
}

// 🎨 Styles
const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: 20
}

const card = {
  border: '1px solid #ddd',
  padding: 20,
  borderRadius: 8,
  textAlign: 'center'
}

const blueBtn = {
  padding: '8px 16px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: 4,
  cursor: 'pointer'
}

const greenBtn = {
  ...blueBtn,
  backgroundColor: '#28a745'
}

const redBtn = {
  ...blueBtn,
  backgroundColor: '#dc3545',
  marginTop: 10
}

const grayBtn = {
  ...blueBtn,
  backgroundColor: '#6c757d',
  padding: '10px 20px'
}

const popupOverlay = {
  position: 'fixed',
  top: 0, left: 0,
  width: '100vw',
  height: '100vh',
  backgroundColor: 'rgba(0,0,0,0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000
}

const popupBox = {
  background: 'white',
  padding: 30,
  borderRadius: 8,
  textAlign: 'center',
  width: 320
}
