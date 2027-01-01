import { useState } from 'react'
import { supabase } from './supabase'
import './Login.css'

export default function Login({ onLogin }) {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase.functions.invoke(
        'password-login',
        { body: { password } }
      )

      if (error || !data?.access_token || !data?.refresh_token) {
        throw new Error(data?.error || 'كلمة المرور غير صحيحة.')
      }

      const { data: sessionData, error: sessionError } =
        await supabase.auth.setSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token,
        })

      if (sessionError || !sessionData.user) {
        throw new Error('تعذر إنشاء جلسة الدخول.')
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('full_name, role')
        .eq('id', sessionData.user.id)
        .single()

      if (profileError || !profile ||
          !['admin', 'editor'].includes(profile.role)) {
        await supabase.auth.signOut()
        throw new Error('لا توجد صلاحيات لهذا الحساب.')
      }

      onLogin({ user: sessionData.user, profile })
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء تسجيل الدخول.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page" dir="rtl">
      <form className="login-card" onSubmit={handleLogin}>
        <div className="login-logo">
          <img src="/maeen-logo.png" alt="شعار جمعية معين" />
        </div>

        <h1>جمعية مَعين</h1>
        <p>لوحة الإدارة</p>

        <label>كلمة المرور</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="أدخل كلمة المرور"
          required
          autoComplete="current-password"
        />

        {error && <div className="login-error">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
        </button>

        <small>خير الناس أنفعهم للناس</small>
      </form>
    </main>
  )
}