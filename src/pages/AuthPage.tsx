import { Brand } from "@/components/Header";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Loader2,
  Building2,
  Mail,
  Lock,
  User,
  Phone,
  Shield,
  ShoppingBag,
  Factory,
  MapPin,
  FileText,
  ArrowLeft,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

type Step = "signin" | "details" | "verify";
type Role = "customer" | "supplier";

const MAX_SIGNIN_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60_000;

const attemptsKey = (email: string) => `signin_attempts_${email.trim().toLowerCase()}`;

const getFailedAttempts = (email: string): { count: number; lockoutUntil: number } => {
  try {
    const raw = sessionStorage.getItem(attemptsKey(email));
    if (!raw) return { count: 0, lockoutUntil: 0 };
    return JSON.parse(raw);
  } catch {
    return { count: 0, lockoutUntil: 0 };
  }
};

const setFailedAttempts = (email: string, data: { count: number; lockoutUntil: number }) => {
  sessionStorage.setItem(attemptsKey(email), JSON.stringify(data));
};

const clearFailedAttempts = (email: string) => {
  sessionStorage.removeItem(attemptsKey(email));
};

const friendlyAuthError = (message: string): string => {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Incorrect email or password. Please try again.";
  }
  if (lower.includes("email not confirmed")) {
    return "Please verify your email before signing in. Check your inbox for the verification code.";
  }
  if (lower.includes("user already registered") || lower.includes("already been registered")) {
    return "An account with this email already exists. Please sign in instead, or use \"Forgot password?\" if you don't remember your password.";
  }
  if (lower.includes("rate limit") || lower.includes("too many")) {
    return "Too many attempts. Please wait a moment before trying again.";
  }
  return message;
};

const AuthPage = () => {
  const [step, setStep] = useState<Step>(new URLSearchParams(window.location.search).get("join") === "supplier" ? "details" : "signin");
  const [role, setRole] = useState<Role>(new URLSearchParams(window.location.search).get("join") === "supplier" ? "supplier" : "customer");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [pendingEmail, setPendingEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState(0);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);
  const navigate = useNavigate();
  const { user, signUpWithDetails, verifySignupOtp, resendOtp, signInWithPassword } = useAuth();

  const searchParams = new URLSearchParams(window.location.search);
  const next = searchParams.get("returnTo");
  const returnTo = next && /^\/(?![\/\\])/.test(next) ? next : null;

  useEffect(() => {
    if (user) {
      navigate(returnTo || '/');
    }
  }, [user, returnTo, navigate]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setInterval(() => setResendCooldown((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [resendCooldown]);

  useEffect(() => {
    if (lockoutUntil <= Date.now()) {
      setLockoutRemaining(0);
      return;
    }
    const tick = () => setLockoutRemaining(Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000)));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [lockoutUntil]);

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setIsLoading(false);
      }
    };
    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  if (user) {
    return null;
  }

  const resetMessages = () => {
    setError("");
    setMessage("");
  };

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetMessages();

    const formData = new FormData(e.currentTarget);
    const email = (formData.get("signin-email") as string).trim();
    const password = formData.get("signin-password") as string;

    const { count, lockoutUntil: existingLockout } = getFailedAttempts(email);
    if (existingLockout > Date.now()) {
      setLockoutUntil(existingLockout);
      setError(`Too many failed attempts. Please try again in ${Math.ceil((existingLockout - Date.now()) / 1000)}s.`);
      return;
    }

    setIsLoading(true);
    const { error } = await signInWithPassword(email, password);

    if (error) {
      const nextCount = count + 1;
      if (nextCount >= MAX_SIGNIN_ATTEMPTS) {
        const until = Date.now() + LOCKOUT_DURATION_MS;
        setFailedAttempts(email, { count: 0, lockoutUntil: until });
        setLockoutUntil(until);
        setError(`Too many failed attempts. Your account sign-in is temporarily locked for ${LOCKOUT_DURATION_MS / 1000}s for security.`);
      } else {
        setFailedAttempts(email, { count: nextCount, lockoutUntil: 0 });
        const remaining = MAX_SIGNIN_ATTEMPTS - nextCount;
        setError(`${friendlyAuthError(error)} (${remaining} attempt${remaining === 1 ? "" : "s"} remaining)`);
      }
    } else {
      clearFailedAttempts(email);
      navigate(returnTo || '/');
    }
    setIsLoading(false);
  };

  const handleDetailsSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    resetMessages();

    const formData = new FormData(e.currentTarget);
    const email = (formData.get("signup-email") as string).trim();
    const password = formData.get("signup-password") as string;
    const name = (formData.get("signup-name") as string).trim();
    const mobile = (formData.get("signup-mobile") as string).trim().replace(/[\s().-]/g, "");
    const company = (formData.get("signup-company") as string).trim();
    const address = (formData.get("signup-address") as string).trim();
    const gst = ((formData.get("signup-gst") as string | null) ?? "").trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    const mobilePattern = role === "supplier" ? /^(?:\+91)?[6-9]\d{9}$/ : /^(?:\+[1-9]\d{6,14}|[6-9]\d{9})$/;
    const gstPattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid business email address.");
      setIsLoading(false);
      return;
    }

    if (!mobilePattern.test(mobile)) {
      setError(role === "supplier" ? "Enter an Indian mobile number." : "Include the country code, for example +49 151 12345678.");
      setIsLoading(false);
      return;
    }

    if (company.length < 2) {
      setError("Please enter a valid company name.");
      setIsLoading(false);
      return;
    }

    if (address.length < 10) {
      setError("Please enter a complete address (street, city, postcode and country).");
      setIsLoading(false);
      return;
    }

    if (role === "supplier" && !gstPattern.test(gst.toUpperCase())) {
      setError("Please enter a valid GST number (e.g. 22AAAAA0000A1Z5).");
      setIsLoading(false);
      return;
    }

    const { error } = await signUpWithDetails({
      email,
      password,
      name,
      company,
      mobile,
      address,
      gst: role === 'supplier' ? gst : undefined,
      role,
    });

    const isEmailDeliveryFailure = error?.toLowerCase().includes('confirmation email') || error?.toLowerCase().includes('sending email');

    if (error && !isEmailDeliveryFailure) {
      setError(friendlyAuthError(error));
      setIsLoading(false);
      return;
    }

    if (isEmailDeliveryFailure) {
      setMessage("Your account details were saved, but we couldn't send the verification email right now. If you have a code (e.g. from an admin), enter it below.");
    }

    setPendingEmail(email);
    setStep("verify");
    setResendCooldown(60);
    setIsLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    resetMessages();

    const { error } = await verifySignupOtp(pendingEmail, otp);

    if (error) {
      setError(error.toLowerCase().includes("expired") || error.toLowerCase().includes("invalid")
        ? "That code is invalid or has expired. Please request a new one."
        : friendlyAuthError(error));
      setIsLoading(false);
      return;
    }

    navigate(returnTo || '/');
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    resetMessages();
    const { error } = await resendOtp(pendingEmail);
    if (error) {
      setError(error);
    } else {
      setMessage("A new code has been sent to your email.");
      setResendCooldown(60);
    }
  };

  const stepTitle =
    step === "signin"
      ? "Welcome back"
      : step === "details"
      ? "Create your business account"
      : "Verify your email";

  const stepSubtitle =
    step === "signin"
      ? "Access your requests, quotations and orders."
      : step === "details"
      ? "Choose a buyer or supplier profile to get started."
      : `Enter the 8-digit code we sent to ${pendingEmail}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/40 to-accent/10 relative overflow-hidden">
      <div className="frame py-5 flex items-center justify-between"><Brand/><Link className="inline-link" to="/support">Get help</Link></div>
      {/* Main Content */}
      <div className="relative container mx-auto px-4 py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-0 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-hover">
          <div className="hidden lg:flex flex-col justify-between gap-8 p-10 bg-primary text-white">
            <div><p className="text-xs uppercase tracking-widest text-white/80 mb-5">Business account</p>
              <h1 className="font-serif text-5xl mb-4">{stepTitle}</h1><p>{stepSubtitle}</p>
            </div>
            <img className="rounded-lg" src="/industries/materials.webp" alt=""/>
          </div>

          {/* Right Side - Form */}
          <Card className="rounded-none lg:rounded-r-3xl border-0 shadow-none bg-card">
            <CardContent className="p-6 sm:p-10">
              {/* Mobile-only heading */}
              <div className="lg:hidden mb-6">
                <h1 className="text-2xl font-bold mb-1">{stepTitle}</h1>
                <p className="text-sm text-muted-foreground">{stepSubtitle}</p>
              </div>

              {step !== "signin" && (
                <div className="flex items-center gap-2 mb-6 text-xs font-semibold text-muted-foreground">
                  <span className={cn("flex items-center gap-1.5", step === "details" && "text-primary")}>
                    <span className={cn("h-5 w-5 rounded-full flex items-center justify-center text-[10px]", step === "details" ? "bg-primary text-white" : "bg-muted")}>1</span>
                    Your details
                  </span>
                  <span className="flex-1 h-px bg-border" />
                  <span className={cn("flex items-center gap-1.5", step === "verify" && "text-primary")}>
                    <span className={cn("h-5 w-5 rounded-full flex items-center justify-center text-[10px]", step === "verify" ? "bg-primary text-white" : "bg-muted")}>2</span>
                    Verify email
                  </span>
                </div>
              )}

              {step === "signin" && (
                <div className="grid grid-cols-2 gap-1.5 mb-8 p-1.5 bg-muted rounded-xl">
                  <Button type="button" className="w-full bg-primary text-white hover:shadow-gold border-0 font-bold">
                    Sign In
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full font-semibold"
                    onClick={() => {
                      setStep("details");
                      resetMessages();
                    }}
                  >
                    Sign Up
                  </Button>
                </div>
              )}

              {step === "details" && (
                <div className="grid grid-cols-2 gap-1.5 mb-8 p-1.5 bg-muted rounded-xl">
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full font-semibold"
                    onClick={() => {
                      setStep("signin");
                      resetMessages();
                    }}
                  >
                    Sign In
                  </Button>
                  <Button type="button" className="w-full bg-primary text-white hover:shadow-gold border-0 font-bold">
                    Sign Up
                  </Button>
                </div>
              )}

              {error && (
                <Alert className="mb-4" variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {message && (
                <Alert className="mb-4">
                  <AlertDescription>{message}</AlertDescription>
                </Alert>
              )}

              {/* Sign In Form */}
              {step === "signin" && (
                <form onSubmit={handleSignIn} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signin-email"
                        name="signin-email"
                        type="email"
                        placeholder="your.email@company.com"
                        className="pl-10 h-11 rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="signin-password">Password *</Label>
                      <Link to="/forgot-password" className="text-xs font-semibold text-primary hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signin-password"
                        name="signin-password"
                        type="password"
                        placeholder="Enter your password"
                        className="pl-10 h-11 rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading || lockoutRemaining > 0}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {lockoutRemaining > 0 ? `Try again in ${lockoutRemaining}s` : "Sign In to Your Account"}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground mt-6">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      className="text-primary font-bold hover:underline"
                      onClick={() => {
                        setStep("details");
                        resetMessages();
                      }}
                    >
                      Sign Up Now
                    </button>
                  </p>
                </form>
              )}

              {/* Details (Sign Up step 1) */}
              {step === "details" && (
                <form onSubmit={handleDetailsSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>I am a *</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRole("customer")}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-smooth",
                          role === "customer"
                            ? "border-primary bg-muted shadow-gold"
                            : "border-input hover:bg-muted"
                        )}
                      >
                        <ShoppingBag className={cn("h-6 w-6", role === "customer" ? "text-primary" : "text-muted-foreground")} />
                        <span className="text-sm font-semibold">Buyer</span>
                        <span className="text-xs text-muted-foreground">Procurement &amp; sourcing</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("supplier")}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-smooth",
                          role === "supplier"
                            ? "border-primary bg-muted shadow-gold"
                            : "border-input hover:bg-muted"
                        )}
                      >
                        <Factory className={cn("h-6 w-6", role === "supplier" ? "text-primary" : "text-muted-foreground")} />
                        <span className="text-sm font-semibold">Supplier</span>
                        <span className="text-xs text-muted-foreground">Manufacturer &amp; seller</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name">Full Name *</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-name"
                          name="signup-name"
                          type="text"
                          placeholder="John Doe"
                          className="pl-10 h-11 rounded-xl"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-mobile">Phone number *</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-mobile"
                          name="signup-mobile"
                          type="tel"
                          autoComplete="tel" placeholder={role === "supplier" ? "+91 98765 43210" : "+49 151 12345678"}
                          className="pl-10 h-11 rounded-xl"
                          maxLength={26}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Business Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-email"
                        name="signup-email"
                        type="email"
                        placeholder="your.email@company.com"
                        className="pl-10 h-11 rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-company">Company Name *</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-company"
                        name="signup-company"
                        type="text"
                        placeholder="Your Company Pvt Ltd"
                        className="pl-10 h-11 rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-address">
                      {role === "supplier" ? "Business Address *" : "Delivery Address *"}
                    </Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-address"
                        name="signup-address"
                        type="text"
                        placeholder="Street, City, State, PIN"
                        className="pl-10 h-11 rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  {role === "supplier" && (
                    <div className="space-y-2">
                      <Label htmlFor="signup-gst">GST Number *</Label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-gst"
                          name="signup-gst"
                          type="text"
                          placeholder="22AAAAA0000A1Z5"
                          className="pl-10 h-11 rounded-xl uppercase"
                          pattern="^[0-9]{2}[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}[1-9A-Za-z]{1}Z[0-9A-Za-z]{1}$"
                          title="Enter a valid 15-character GST number"
                          maxLength={15}
                          required
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-password"
                        name="signup-password"
                        type="password"
                        placeholder="Minimum 6 characters"
                        className="pl-10 h-11 rounded-xl"
                        required
                        minLength={6}
                      />
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 bg-muted/50 rounded-xl p-3">
                    <Checkbox
                      id="terms"
                      checked={agreedToTerms}
                      onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I agree to BUY FOR US's{" "}
                      <Link to="/terms" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline">Terms & Conditions</Link>
                      {" "}and{" "}
                      <Link to="/policy" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline">Privacy Policy</Link>
                    </label>
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isLoading || !agreedToTerms}
                  >
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Continue
                  </Button>

                  <p className="text-xs text-center text-muted-foreground mt-6">
                    Already have an account?{" "}
                    <button
                      type="button"
                      className="text-primary font-bold hover:underline"
                      onClick={() => {
                        setStep("signin");
                        resetMessages();
                      }}
                    >
                      Sign In
                    </button>
                  </p>
                </form>
              )}

              {/* Verify (Sign Up step 2) */}
              {step === "verify" && (
                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("details");
                      resetMessages();
                      setOtp("");
                    }}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="h-3 w-3" /> Change details
                  </button>

                  <div className="flex justify-center">
                    <InputOTP maxLength={8} value={otp} onChange={setOtp}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                        <InputOTPSlot index={6} />
                        <InputOTPSlot index={7} />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>

                  <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading || otp.length !== 8}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Verify &amp; Create Account
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Didn't get a code?{" "}
                    <button
                      type="button"
                      className={cn(
                        "font-semibold hover:underline",
                        resendCooldown > 0 ? "text-muted-foreground cursor-not-allowed" : "text-primary"
                      )}
                      onClick={handleResend}
                      disabled={resendCooldown > 0}
                    >
                      {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
                    </button>
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
