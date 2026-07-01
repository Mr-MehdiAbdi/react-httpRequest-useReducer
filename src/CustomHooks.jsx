import { useFormFields } from './UseFormFields';

function CustomHooks() {
  const { fields, errors, feedback, handleChange, handleSubmit } = useFormFields({
    email: '',
    password: '',
  });

  return (
    <section className="auth-card" aria-label="Authentication form">
      <div className="card-glow" />

      <div className="hero-copy">
        <h1>Sign in</h1>
        {/* <p>Sign in to continue your polished experience.</p> */}
      </div>

      {feedback.message && (
        <div className={`feedback ${feedback.type}`} aria-live="polite">
          <span className="feedback-dot" />
          {feedback.message}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className={`field-group ${errors.email ? 'invalid' : ''}`}>
          <label htmlFor="email">Email</label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={handleChange}
          />

          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div className={`field-group ${errors.password ? 'invalid' : ''}`}>
          <label htmlFor="password">Password</label>

          <input
            type="password"
            id="password"
            name="password"
            placeholder="••••••••"
            value={fields.password}
            onChange={handleChange}
          />

          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>

        <button type="submit">Sign In</button>
      </form>
    </section>
  );
}

export default CustomHooks;
