function Dashboard() {
  return (
    <div className='min-h-screen bg-slate-900 text-white p-10'>
      <h1 className='text-5xl font-bold'>Dashboard</h1>

      <div className='grid grid-cols-3 gap-5 mt-10'>

        <div className='bg-slate-800 p-8 rounded-2xl'>
          <h2 className='text-2xl'>Total Resumes</h2>
          <p className='text-5xl mt-5'>12</p>
        </div>

        <div className='bg-slate-800 p-8 rounded-2xl'>
          <h2 className='text-2xl'>Average ATS</h2>
          <p className='text-5xl mt-5'>84%</p>
        </div>

        <div className='bg-slate-800 p-8 rounded-2xl'>
          <h2 className='text-2xl'>Interview Sessions</h2>
          <p className='text-5xl mt-5'>7</p>
        </div>

      </div>
    </div>
  )
}

export default Dashboard