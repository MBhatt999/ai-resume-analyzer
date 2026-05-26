function Signup() {

  return (

    <div className='min-h-screen bg-slate-950 flex justify-center items-center text-white'>

      <div className='bg-slate-900 p-10 rounded-3xl w-[400px]'>

        <h1 className='text-4xl font-bold mb-8 text-center'>
          Signup
        </h1>

        <input
          type='text'
          placeholder='Name'
          className='w-full p-4 rounded-xl bg-slate-800 mb-5'
        />

        <input
          type='email'
          placeholder='Email'
          className='w-full p-4 rounded-xl bg-slate-800 mb-5'
        />

        <input
          type='password'
          placeholder='Password'
          className='w-full p-4 rounded-xl bg-slate-800 mb-5'
        />

        <button
          className='w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl text-lg font-semibold'
        >
          Create Account
        </button>

      </div>

    </div>
  )
}

export default Signup