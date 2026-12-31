
import { useState } from 'react'
import { supabase } from './supabase'
import './Login.css'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة.')
      setLoading(false)
      return
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('full_name, role')
      .eq('id', data.user.id)
      .single()

    if (profileError || !profile) {
      await supabase.auth.signOut()
      setError('لم يتم العثور على صلاحيات هذا الحساب.')
      setLoading(false)
      return
    }

    onLogin({ user: data.user, profile })
    setLoading(false)
  }

  return (
    <main className="login-page" dir="rtl">
      <form className="login-card" onSubmit={handleLogin}>
        <div className="login-logo">
  <img src="/maeen-logo.png" alt="شعار جمعية معين" />
</div>
        <h1>جمعية مَعين</h1>
        <p>لوحة الإدارة</p>

        <label>البريد الإلكتروني</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="أدخل بريدك الإلكتروني"
          required
        />

        <label>كلمة المرور</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="أدخل كلمة المرور"
          required
        />

        {error && <div className="login-error">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
        </button>

        <small>خير الناس أنفعهم</small>
      </form>
    </main>
  )
}
