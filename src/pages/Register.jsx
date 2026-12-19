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
  UserIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  SparklesIcon,
  CheckIcon,
  ShieldCheckIcon,
  SunIcon,
  MoonIcon,
} from '../components/ui';

/**
 * Mobile-responsive full-size Register Page.
 * Features:
 * - Left side content: Value proposition, benefits list, social proof, and enterprise trust metrics.
 * - Right side registration form:
 *   first_name, last_name, user_name, email, password (with show/hide eye button & strength indicator),
 *   Continue with Google, Continue with Microsoft, responsive mobile styling.
 */
export const Register = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    user_name: '',
    email: '',
    password: '',
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(null);
  const [globalError, setGlobalError] = useState('');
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

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear specific field error
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'First name is required';
    }
    if (!formData.last_name.trim()) {
      newErrors.last_name = 'Last name is required';
    }
    if (!formData.user_name.trim()) {
      newErrors.user_name = 'Username is required';
    } else if (formData.user_name.length < 3) {
      newErrors.user_name = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_.-]+$/.test(formData.user_name)) {
      newErrors.user_name = 'Only letters, numbers, hyphens, and underscores';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the Terms of Service';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setGlobalError('');
    setSuccess('');

    if (!validateForm()) {
      setGlobalError('Please fix the errors indicated below to proceed.');
      return;
    }

    setIsLoading(true);
    // Simulate user registration
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(
        `Welcome aboard, ${formData.first_name}! Your account @${formData.user_name} has been created successfully.`
      );
    }, 1400);
  };

  const handleSocialAuth = (provider) => {
    setGlobalError('');
    setSuccess('');
    setSocialLoading(provider);

    setTimeout(() => {
      setSocialLoading(null);
      setSuccess(`Connecting with ${provider.charAt(0).toUpperCase() + provider.slice(1)} account...`);
    }, 1000);
  };

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col lg:flex-row bg-base dark:bg-base-950 text-base-900 dark:text-base-100 transition-colors duration-200">
      
      {/* ======================================================== */}
      {/* LEFT SIDE: Brand & Value Proposition Showcase (lg+)      */}
      {/* ======================================================== */}
      <div className="hidden lg:flex relative w-full lg:w-[48%] xl:w-[50%] h-full bg-gradient-to-br from-brand-950 via-brand-900 to-base-950 text-white px-8 py-6 xl:px-10 xl:py-8 flex-col justify-between overflow-hidden shadow-2xl">
        
        {/* Ambient atmospheric glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-500/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-2/3 -right-24 w-80 h-80 bg-action-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 left-1/3 w-72 h-72 bg-brand-300/15 rounded-full blur-3xl pointer-events-none" />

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
            <span>14-Day Free Trial</span>
          </span>
        </div>

        {/* Center Content: Headline & Benefits */}
        <div className="relative z-10 my-auto py-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-brand-100 font-medium mb-3">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>No credit card required to get started</span>
          </div>

          <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight text-white mb-2.5">
            Build, ship, and scale with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-action-300 via-brand-200 to-brand-400">
              effortless clarity.
            </span>
          </h1>

          <p className="text-sm xl:text-base text-brand-100/90 leading-relaxed mb-4">
            Join more than 50,000 product managers, engineers, and creative teams delivering high-impact projects every day.
          </p>

          {/* Value Proposition Cards */}
          <div className="space-y-2.5 mb-4">
            {[
              {
                title: 'Full Lifecycle Project Management',
                desc: 'Kanban boards, Gantt timelines, sprint burndowns, and table views built-in.',
              },
              {
                title: 'Real-Time Team Sync',
                desc: 'Collaborate live with multi-cursor comments, instant mentions, and updates.',
              },
              {
                title: '100+ Integrations Ready to Go',
                desc: 'Connect GitHub, GitLab, Slack, Jira, Figma, and Google Workspace in seconds.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-3 xl:p-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 hover:border-white/25 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-lg bg-action-500/20 border border-action-400/30 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3 h-3 text-action-300 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    <p className="text-xs text-brand-100/80 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Social Proof Quote */}
          <div className="hidden [@media(min-height:700px)]:block p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-1 text-action-300 mb-1.5 text-xs">
              {'★'.repeat(5)}
              <span className="text-brand-100 text-[11px] ml-1 font-semibold">5.0 on G2 Crowd</span>
            </div>
            <p className="text-xs italic text-brand-100 leading-relaxed">
              &ldquo;Switching to Klyvora eliminated 3 different standalone tools for our product team and cut our sprint planning meetings in half.&rdquo;
            </p>
            <div className="mt-1.5 text-[11px] text-brand-200 font-medium">
              — Elena Rostova, VP of Engineering at ScaleCloud
            </div>
          </div>
        </div>

        {/* Bottom Trust Indicators */}
        <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between gap-4 text-xs text-brand-200">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon className="w-4 h-4 text-action-300 shrink-0" />
            <span>Bank-grade 256-bit AES encryption</span>
          </div>
          <div>© {new Date().getFullYear()} Klyvora Inc. All rights reserved.</div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* RIGHT SIDE: Registration Form */}
      {/* ======================================================== */}
      <div className="flex-1 h-full flex flex-col justify-between px-5 py-3.5 sm:px-8 sm:py-4 lg:px-10 lg:py-5 overflow-y-auto">
        
        {/* Top utility row */}
        <div className="flex items-center justify-between w-full max-w-lg mx-auto shrink-0">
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

        {/* Main Form Container */}
        <div className="w-full max-w-lg mx-auto my-auto py-2">
          
          {/* Header */}
          <div className="text-left mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-base-900 dark:text-base-100">
              Create your account
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-base-500 dark:text-base-400">
              Start your 14-day free trial. Setup takes under two minutes.
            </p>
          </div>

          {/* Feedback Alerts */}
          {globalError && (
            <Alert
              variant="error"
              title="Registration Error"
              onClose={() => setGlobalError('')}
              className="mb-3"
            >
              {globalError}
            </Alert>
          )}

          {success && (
            <Alert
              variant="success"
              title="Account Created"
              onClose={() => setSuccess('')}
              className="mb-3"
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
          <Divider spacing="sm">or register with email</Divider>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-3" noValidate>
            
            {/* 2-Column Name Row (first_name, last_name) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <Input
                label="First Name"
                id="first_name"
                name="first_name"
                type="text"
                placeholder="Alex"
                value={formData.first_name}
                onChange={(e) => handleChange('first_name', e.target.value)}
                error={errors.first_name}
                leftIcon={<UserIcon />}
                required
                autoComplete="given-name"
                disabled={isLoading}
              />

              <Input
                label="Last Name"
                id="last_name"
                name="last_name"
                type="text"
                placeholder="Morgan"
                value={formData.last_name}
                onChange={(e) => handleChange('last_name', e.target.value)}
                error={errors.last_name}
                leftIcon={<UserIcon />}
                required
                autoComplete="family-name"
                disabled={isLoading}
              />
            </div>

            {/* Username & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <Input
                label="Username"
                id="user_name"
                name="user_name"
                type="text"
                placeholder="alexmorgan"
                value={formData.user_name}
                onChange={(e) => handleChange('user_name', e.target.value)}
                error={errors.user_name}
                leftIcon={<span className="font-bold text-sm text-base-400">@</span>}
                required
                autoComplete="username"
                disabled={isLoading}
              />

              <Input
                label="Work Email"
                id="email"
                name="email"
                type="email"
                placeholder="alex@company.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                error={errors.email}
                leftIcon={<MailIcon />}
                required
                autoComplete="email"
                disabled={isLoading}
              />
            </div>

            {/* Password Field with Eye Button and Strength Meter */}
            <PasswordInput
              label="Password"
              id="register-password"
              name="password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              error={errors.password}
              leftIcon={<LockIcon />}
              showStrengthMeter={true}
              required
              autoComplete="new-password"
              disabled={isLoading}
            />

            {/* Terms of Service Checkbox */}
            <div className="pt-0.5">
              <Checkbox
                id="agreeToTerms"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={(e) => handleChange('agreeToTerms', e.target.checked)}
                error={errors.agreeToTerms}
                required
                disabled={isLoading}
                label={
                  <span>
                    I agree to the{' '}
                    <a
                      href="#terms"
                      onClick={(e) => e.stopPropagation()}
                      className="text-brand-600 dark:text-brand-400 underline font-semibold hover:text-brand-700"
                    >
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a
                      href="#privacy"
                      onClick={(e) => e.stopPropagation()}
                      className="text-brand-600 dark:text-brand-400 underline font-semibold hover:text-brand-700"
                    >
                      Privacy Policy
                    </a>
                  </span>
                }
              />
              {errors.agreeToTerms && (
                <p className="mt-1 text-xs text-error font-medium">
                  {errors.agreeToTerms}
                </p>
              )}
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
              Create Account
            </Button>
          </form>

          {/* Footer Navigation Link to Login */}
          <div className="mt-4 pt-3 border-t border-base-200 dark:border-base-800 text-center">
            <p className="text-xs sm:text-sm text-base-600 dark:text-base-400">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => handleNavigate('login')}
                className="font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 hover:underline transition-colors ml-1 focus:outline-none"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>

        {/* Responsive Footer Note */}
        <div className="w-full max-w-lg mx-auto text-center shrink-0 text-xs text-base-400 dark:text-base-500">
          Protected by reCAPTCHA Enterprise and the Klyvora Security Shield.
        </div>
      </div>
    </div>
  );
};
