import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Home() {

  const navigate = useNavigate()

  const [file, setFile] = useState(null)

  const [result, setResult] = useState(null)

  const [loading, setLoading] = useState(false)

  const uploadResume = async () => {

    if (!file) {

      alert('Please upload a PDF resume')

      return
    }

    const formData = new FormData()

    formData.append('resume', file)

    try {

      setLoading(true)

      const response = await axios.post(
        'http://127.0.0.1:8000/analyze-resume',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      setResult(response.data)

    } catch (error) {

      console.log(error)

      alert('Upload failed')
    }

    setLoading(false)
  }

  return (

    <div className='min-h-screen bg-slate-950 text-white'>

      {/* NAVBAR */}

      <div className='flex justify-between items-center px-10 py-6 border-b border-slate-800'>

        <h1 className='text-3xl font-bold text-blue-400'>
          AI Resume Analyzer
        </h1>

        <div className='flex gap-4'>

          <button
            onClick={() => navigate('/login')}
            className='bg-slate-800 px-5 py-2 rounded-xl hover:bg-slate-700'
          >
            Login
          </button>

          <button
            onClick={() => navigate('/signup')}
            className='bg-blue-600 px-5 py-2 rounded-xl hover:bg-blue-700'
          >
            Signup
          </button>

        </div>

      </div>

      {/* HERO */}

      <div className='max-w-6xl mx-auto px-10 py-20'>

        <div className='text-center'>

          <h1 className='text-6xl font-bold mb-6'>
            Analyze Your Resume Using AI
          </h1>

          <p className='text-slate-400 text-xl mb-12'>
            Get ATS score, missing skills, AI suggestions,
            and interview questions instantly.
          </p>

        </div>

        {/* UPLOAD SECTION */}

        <div className='bg-slate-900 border border-slate-800 rounded-3xl p-10 max-w-3xl mx-auto'>

          <h2 className='text-3xl font-bold mb-8 text-center'>
            Upload Resume
          </h2>

          <div className='flex flex-col items-center'>

            <input
              type='file'
              accept='.pdf'
              onChange={(e) => setFile(e.target.files[0])}
              className='mb-6'
            />

            <button
              onClick={uploadResume}
              className='bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl text-lg font-semibold'
            >
              Analyze Resume
            </button>

          </div>

        </div>

        {/* LOADING */}

        {
          loading && (

            <div className='text-center mt-12 text-2xl text-blue-400'>
              AI is analyzing your resume...
            </div>

          )
        }

        {/* RESULTS */}

        {
          result && (

            <div className='mt-20'>

              <h2 className='text-5xl font-bold mb-10'>
                Analysis Results
              </h2>

              <div className='grid md:grid-cols-2 gap-8'>

                <div className='bg-slate-800 rounded-3xl p-8'>

                  <h3 className='text-3xl font-bold mb-4'>
                    ATS Score
                  </h3>

                  <p className='text-7xl font-bold text-green-400'>
                    {result.ats_score}
                  </p>

                </div>

                <div className='bg-slate-800 rounded-3xl p-8'>

                  <h3 className='text-3xl font-bold mb-4'>
                    Skills Found
                  </h3>

                  <div className='flex flex-wrap gap-3 mt-5'>

                    {
                      result.skills?.map((skill, index) => (

                        <div
                          key={index}
                          className='bg-blue-600 px-4 py-2 rounded-xl'
                        >
                          {skill}
                        </div>

                      ))
                    }

                  </div>

                </div>

                <div className='bg-slate-800 rounded-3xl p-8'>

                  <h3 className='text-3xl font-bold mb-4'>
                    Missing Skills
                  </h3>

                  <div className='flex flex-wrap gap-3 mt-5'>

                    {
                      result.missing_skills?.map((skill, index) => (

                        <div
                          key={index}
                          className='bg-red-600 px-4 py-2 rounded-xl'
                        >
                          {skill}
                        </div>

                      ))
                    }

                  </div>

                </div>

                <div className='bg-slate-800 rounded-3xl p-8'>

                  <h3 className='text-3xl font-bold mb-4'>
                    Suggestions
                  </h3>

                  <p className='text-slate-300 text-lg leading-8'>
                    {result.suggestions}
                  </p>

                </div>

              </div>

              {/* INTERVIEW QUESTIONS */}

              <div className='bg-slate-800 rounded-3xl p-8 mt-10'>

                <h3 className='text-3xl font-bold mb-8'>
                  AI Interview Questions
                </h3>

                <div className='space-y-4'>

                  {
                    result.interview_questions?.map((question, index) => (

                      <div
                        key={index}
                        className='bg-slate-700 p-5 rounded-2xl text-lg'
                      >
                        {question}
                      </div>

                    ))
                  }

                </div>

              </div>

            </div>

          )
        }

      </div>

    </div>
  )
}

export default Home