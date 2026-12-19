import React, { useState } from 'react';
import {
  Input,
  PasswordInput,
  Button,
  SocialButton,
  Checkbox,
  Divider,
  Alert,
  MailIcon,
  LockIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  SparklesIcon,
  ShieldCheckIcon,
  CheckIcon,
  SunIcon,
  MoonIcon,
} from '../components/ui';

/**
 * Mobile-responsive full-size Login Page.
 * Features a split layout:
 * - Left side: Rich branding, hero value proposition, live stats showcase card, and client testimonial.
 * - Right side: Email/username field, password field with eye toggle, submit button,
 *   Continue with Google, Continue with Microsoft, responsive mobile styling.
 */
export const Login = ({ onNavigate }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(null); // 'google' | 'microsoft' | null
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const toggleDarkMode = () => {
    const root = document.documentElement;
    if (root.classList.contains('dark')) {
      root.classList.remove('dark');
      root.removeAttribute('data-theme');
      setIsDark(false);
    } else {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      setIsDark(true);
    }
  };

  const handleNavigate = (page) => {
    if (onNavigate) {
      onNavigate(page);
    } else {
      window.location.hash = page === 'home' ? '' : `#/${page}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Form validation
    if (!identifier.trim()) {
      setError('Please enter your email address or username.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);
    // Simulate authentication request
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(`Welcome back! Logged in successfully as ${identifier}.`);
    }, 1200);
  };

  const handleSocialAuth = (provider) => {
    setError('');
    setSuccess('');
    setSocialLoading(provider);

    // Simulate OAuth handshake
    setTimeout(() => {
      setSocialLoading(null);
      setSuccess(`Redirecting to ${provider.charAt(0).toUpperCase() + provider.slice(1)} Authentication...`);
    }, 1000);
  };

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col lg:flex-row bg-base dark:bg-base-950 text-base-900 dark:text-base-100 transition-colors duration-200">
      
      {/* ======================================================== */}
      {/* LEFT SIDE: Brand & Hero Showcase (Visible on lg+)        */}
      {/* ======================================================== */}
      <div className="hidden lg:flex relative w-full lg:w-[50%] xl:w-[52%] h-full bg-gradient-to-br from-brand-900 via-brand-800 to-base-950 text-white p-8 xl:p-10 flex-col justify-between overflow-hidden shadow-2xl">
        
        {/* Ambient atmospheric background glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-action-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-brand-400/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header / Branding */}
        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
              <img
                src="/images/sites/logo.png"
                alt="Klyvora"
                className="w-full h-full object-contain filter drop-shadow"
              />
            </div>
            <div className="text-left">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white block">
                Klyvora
              </span>
              <span className="text-[11px] text-brand-200 tracking-wider uppercase block font-medium">
                Unified Project Hub
              </span>
            </div>
          </button>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-md border bg-action-500/20 border-action-400/30 text-action-200 backdrop-blur-md">
            <SparklesIcon className="w-3.5 h-3.5 text-action-300" />
            <span>v2.4 Released</span>
          </span>
        </div>

        {/* Center Content: Headline & Project Showcase Card */}
        <div className="relative z-10 my-auto py-4 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-brand-100 font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-action-400 animate-pulse" />
            <span>Accelerate your team workflow</span>
          </div>

          <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight text-white mb-3">
            Manage all your projects in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-200 to-action-300">
              one unified place.
            </span>
          </h1>

          <p className="text-sm xl:text-base text-brand-100/90 leading-relaxed mb-5">
            Create, manage, track, and update every initiative with your team in real time. Experience next-level visibility from ideation to release.
          </p>

          {/* Interactive Sprint Preview Card */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 xl:p-5 shadow-2xl transition-all duration-300 hover:border-white/30">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-success" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Q4 Sprint Delivery • Project Alpha</h4>
                  <p className="text-xs text-brand-200">12 members actively collaborating</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-action-500 text-base-950">
                86% Complete
              </span>
            </div>

            {/* Progress bar */}
            <div className="my-3">
              <div className="w-full bg-white/15 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-brand-400 to-action-400 rounded-full w-[86%] transition-all duration-1000" />
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base xl:text-lg font-bold text-white">124</div>
                <div className="text-brand-200 text-[11px]">Tasks Done</div>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base xl:text-lg font-bold text-action-300">14</div>
                <div className="text-brand-200 text-[11px]">In Review</div>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base xl:text-lg font-bold text-success-light">99.9%</div>
                <div className="text-brand-200 text-[11px]">SLA Uptime</div>
              </div>
            </div>
          </div>

          {/* Feature Highlights List */}
          <div className="mt-5 space-y-2">
            {[
              'Enterprise-grade end-to-end data encryption',
              'Real-time automated board sync and sprint charts',
              'Integrated with Slack, GitHub, Figma, and Google Workspace',
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs xl:text-sm text-brand-100">
                <div className="w-5 h-5 rounded-full bg-brand-400/20 border border-brand-300/30 flex items-center justify-center shrink-0">
                  <CheckIcon className="w-3 h-3 text-action-300" />
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Testimonial / Security Row */}
        <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between gap-4 text-xs text-brand-200">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon className="w-4 h-4 text-action-300 shrink-0" />
            <span>SOC2 Type II Certified & GDPR Compliant</span>
          </div>
          <div>© {new Date().getFullYear()} Klyvora Inc. All rights reserved.</div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* RIGHT SIDE: Authentication Form (Responsive, clean, focus) */}
      {/* ======================================================== */}
      <div className="flex-1 h-full flex flex-col justify-between px-5 py-4 sm:px-8 sm:py-5 lg:px-10 lg:py-6 overflow-y-auto">
        
        {/* Top utility bar (Back to Home, mobile brand, & Dark Mode Toggle) */}
        <div className="flex items-center justify-between w-full max-w-md mx-auto shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-base-600 dark:text-base-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to website</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex lg:hidden items-center gap-2 focus:outline-none"
          >
            <img
              src="/images/sites/logo.png"
              alt="Klyvora"
              className="w-6 h-6 object-contain"
            />
            <span className="font-heading text-base font-bold tracking-tight text-base-900 dark:text-base-100">
              Klyvora
            </span>
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-xl text-base-500 hover:text-base-900 dark:hover:text-base-100 hover:bg-base-100 dark:hover:bg-base-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          >
            {isDark ? (
              <SunIcon className="w-5 h-5 text-action-400" />
            ) : (
              <MoonIcon className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Main Auth Form Container */}
        <div className="w-full max-w-md mx-auto my-auto py-2">
          
          {/* Header */}
          <div className="text-left mb-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-base-900 dark:text-base-100">
              Sign in to your account
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-base-500 dark:text-base-400">
              Welcome back! Please enter your credentials to access your dashboard.
            </p>
          </div>

          {/* Alerts / Feedback */}
          {error && (
            <Alert
              variant="error"
              title="Authentication Failed"
              onClose={() => setError('')}
              className="mb-4"
            >
              {error}
            </Alert>
          )}

          {success && (
            <Alert
              variant="success"
              title="Success"
              onClose={() => setSuccess('')}
              className="mb-4"
            >
              {success}
            </Alert>
          )}

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <SocialButton
              provider="google"
              size="sm"
              aria-label="Continue with Google"
              isLoading={socialLoading === 'google'}
              disabled={isLoading || socialLoading !== null}
              onClick={() => handleSocialAuth('google')}
            >
              Google
            </SocialButton>

            <SocialButton
              provider="microsoft"
              size="sm"
              aria-label="Continue with Microsoft"
              isLoading={socialLoading === 'microsoft'}
              disabled={isLoading || socialLoading !== null}
              onClick={() => handleSocialAuth('microsoft')}
            >
              Microsoft
            </SocialButton>
          </div>

          {/* Divider */}
          <Divider spacing="sm">or continue with credentials</Divider>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            
            {/* Email or Username field */}
            <Input
              label="Email or Username"
              id="login-identifier"
              name="identifier"
              type="text"
              placeholder="name@company.com or username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              leftIcon={<MailIcon />}
              required
              autoComplete="username"
              disabled={isLoading}
            />

            {/* Password field with eye button */}
            <div>
              <PasswordInput
                label="Password"
                id="login-password"
                name="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<LockIcon />}
                required
                autoComplete="current-password"
                disabled={isLoading}
              />

              {/* Remember me & Forgot Password */}
              <div className="flex items-center justify-between mt-2.5 text-xs sm:text-sm">
                <Checkbox
                  id="remember-me"
                  name="rememberMe"
                  label="Remember me for 30 days"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isLoading}
                />

                <button
                  type="button"
                  onClick={() => alert('Password reset link sent to your registered email.')}
                  className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 hover:underline transition-colors focus:outline-none"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="brand"
              size="md"
              fullWidth
              isLoading={isLoading}
              disabled={socialLoading !== null}
              rightIcon={<ArrowRightIcon className="w-4 h-4" />}
              className="mt-1"
            >
              Sign In
            </Button>
          </form>

          {/* Footer Navigation Link to Register */}
          <div className="mt-5 pt-4 border-t border-base-200 dark:border-base-800 text-center">
            <p className="text-xs sm:text-sm text-base-600 dark:text-base-400">
              Don&apos;t have an account yet?{' '}
              <button
                type="button"
                onClick={() => handleNavigate('register')}
                className="font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 hover:underline transition-colors ml-1 focus:outline-none"
              >
                Create an account
              </button>
            </p>
          </div>
        </div>

        {/* Responsive Footer Note */}
        <div className="w-full max-w-md mx-auto text-center shrink-0 text-xs text-base-400 dark:text-base-500">
          By signing in, you agree to Klyvora&apos;s{' '}
          <a href="#terms" className="underline hover:text-base-600 dark:hover:text-base-300">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#privacy" className="underline hover:text-base-600 dark:hover:text-base-300">
            Privacy Policy
          </a>
          .
        </div>
      </div>
    </div>
  );
};
