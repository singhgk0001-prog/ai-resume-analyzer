import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Login = () => {

    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        const success = await handleLogin({email,password})
        if (success) navigate('/')
        else setError("We couldn't log you in. Check your email and password.")
    }

    return (
        <main className="auth-page">
            <div className="auth-brand">
                <span className="auth-brand__mark">IA</span>
                <span>InterviewAI</span>
            </div>
            <div className="form-container">
                <div className="auth-heading">
                    <p>Welcome back</p>
                    <h1>Sign in to your workspace</h1>
                </div>
                <form onSubmit={handleSubmit}>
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
                            type="password" id="password" name='password' placeholder='Enter your password' required />
                    </div>
                    {error && <p className="auth-error" role="alert">{error}</p>}
                    <button className='button primary-button' disabled={loading}>
                        {loading ? "Signing in..." : "Sign in"}
                    </button>
                </form>
                <p className="auth-switch">Don't have an account? <Link to={"/register"}>Create one</Link></p>
            </div>
        </main>
    )
}

export default Login