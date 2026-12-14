import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")

    const {loading,handleRegister} = useAuth()
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        const success = await handleRegister({username,email,password})
        if (success) navigate("/")
        else setError("We couldn't create your account. Please check your details.")
    }

    return (
        <main className="auth-page">
            <div className="auth-brand">
                <span className="auth-brand__mark">IA</span>
                <span>InterviewAI</span>
            </div>
            <div className="form-container">
                <div className="auth-heading">
                    <p>Start preparing</p>
                    <h1>Create your account</h1>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            onChange={(e) => { setUsername(e.target.value) }}
                            type="text" id="username" name='username' placeholder='Your name' required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email" id="email" name='email' placeholder='you@example.com' required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => { setPassword(e.target.value) }}
                            type="password" id="password" name='password' placeholder='Create a password' minLength={6} required />
                    </div>

                    {error && <p className="auth-error" role="alert">{error}</p>}
                    <button className='button primary-button' disabled={loading}>
                        {loading ? "Creating account..." : "Create account"}
                    </button>

                </form>

                <p className="auth-switch">Already have an account? <Link to={"/login"}>Sign in</Link></p>
            </div>
        </main>
    )
}

export default Register