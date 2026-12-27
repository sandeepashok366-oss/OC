import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import "./AuthPage.css";
import { useNavigate, useLocation } from "react-router-dom";

const CARD_W = 980;
const CARD_H = 550;
const ROWS = 36;

/* Animation settings (inhe badal kar feel tune karein) */
const DURATION = 1100; // ms: ek swap kitni der chalega
const SPREAD = 0.14; // 0..1: travel ke dauran edge kitna curve hoga

/* Start offsets (0..1) per row: one gentle bow down the edge, so it curves
 * as it travels but never goes ragged. The bow's phase is new each time, so
 * no two swaps lead with the same part, yet every one stays calm.
 */
function rowOffsets(rows) {
  const a = Math.random() * Math.PI * 2;

  // Har row ke liye sinusoidal wave pattern
  const raw = Array.from({ length: rows }, (_, i) => Math.sin(a + i * 0.13));
  const lo = Math.min(...raw);
  const hi = Math.max(...raw);

  // Values ko 0 aur 1 ke beech normalize karo
  return raw.map((v) => (hi === lo ? 0.5 : (v - lo) / (hi - lo)));
}

const easeInOut = (x) => 0.5 - Math.cos(Math.PI * x) / 2;

/* Smooth quadratic path builder through points */
function buildSmoothSegment(pts, reverse = false) {
  const list = reverse ? [...pts].reverse() : pts;
  if (list.length < 2) return "";

  let d = `L ${list[0].x.toFixed(2)} ${list[0].y.toFixed(2)}`;

  for (let i = 1; i < list.length - 1; i++) {
    const curr = list[i];
    const next = list[i + 1];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    d += ` Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`;
  }

  const last = list[list.length - 1];
  d += ` L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
  return d;
}


function buildLiquidPath(rows) {
  const rightPts = [];
  const leftPts = [];

  // Panel travel from left (login) to right (signup)
  const travel = 740;
  const baseLeft = -230;
  const baseRight = 470;
  const bow = 75;

  for (let i = 0; i < ROWS; i++) {
    const v = i / (ROWS - 1); 
    const y = v * CARD_H;
    const q = rows[i];


    const offset = Math.sin(Math.PI * v) * (1 - 2 * q) * bow;
    const x = q * travel + offset;

    rightPts.push({ x: x + baseRight, y });
    leftPts.push({ x: x + baseLeft, y });
  }

  const topR = rightPts[0];
  const topL = leftPts[0];
  const botL = leftPts[ROWS - 1];

  let d = `M ${topL.x.toFixed(2)} 0 L ${topR.x.toFixed(2)} 0 `;
  d += buildSmoothSegment(rightPts, false) + " ";
  d += `L ${botL.x.toFixed(2)} ${CARD_H} `;
  d += buildSmoothSegment(leftPts, true) + " Z";

  return d;
}

export default function AuthPage({isModal=false,onClose}) {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSignup, setIsSignup] = useState(location.pathname === "/signup");

  const cardRef = useRef(null);
  const clipPathRef = useRef(null);
  const pathVisualRef = useRef(null);

  
  const rowsRef = useRef(
    new Array(ROWS).fill(location.pathname === "/signup" ? 1 : 0)
  );

  useEffect(() => {
    if (isModal) return;
    setIsSignup(location.pathname === "/signup");
  }, [location.pathname, isModal]);

  
  useLayoutEffect(() => {
    const target = isSignup ? 1 : 0;
    const from = rowsRef.current.slice();
    let frame;

    const draw = (rows, energy) => {
      rowsRef.current = rows;
      const d = buildLiquidPath(rows);
      clipPathRef.current?.setAttribute("d", d);
      pathVisualRef.current?.setAttribute("d", d);

      const t = rows.reduce((sum, q) => sum + q, 0) / rows.length;
      cardRef.current?.style.setProperty("--t", t.toFixed(4));
      cardRef.current?.style.setProperty("--raw-t", t.toFixed(4));
      cardRef.current?.style.setProperty("--energy", energy.toFixed(3));
    };

    draw(from, 0);
    if (from.every((q) => q === target)) return;

    const offsets = rowOffsets(ROWS);
    const start = performance.now();

    const tick = (now) => {
      const p = Math.max(0, Math.min(1, (now - start) / DURATION));

      const rows = from.map((q, i) => {
        const local = (p - offsets[i] * SPREAD) / (1 - SPREAD);
        const eased = easeInOut(Math.max(0, Math.min(1, local)));
        return q + (target - q) * eased;
      });

      draw(rows, p < 1 ? Math.sin(Math.PI * p) : 0);
      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isSignup]);

  const switchMode = (toSignup) => {
    if (toSignup === isSignup) return;

    setIsSignup(toSignup);

    if (!isModal) {
      navigate(toSignup ? "/signup" : "/login");
    }
  };

  const goToSignup = (e) => {
    e.preventDefault();
    switchMode(true);
  };

  const goToLogin = (e) => {
    e.preventDefault();
    switchMode(false);
  };

  /* Login states */
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  /* Signup states */
  const [fullName, setFullName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [showSignupPass, setShowSignupPass] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log({ loginEmail, loginPassword, rememberMe });
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    console.log({ fullName, signupEmail, signupPassword });
  };

  return (
    <div
  className={`auth-page ${isModal ? "auth-modal" : ""}`}
  onClick={(e) => {
    if (isModal && e.target === e.currentTarget && onClose) {
      onClose();
    }
  }}
>
      <div
        ref={cardRef}
        className={`auth-card ${isSignup ? "signup-mode" : "login-mode"}`}
      >
        {isModal && (
  <button
    type="button"
    className="auth-close-btn"
    onClick={onClose}
    aria-label="Close auth popup"
  >
    ✕
  </button>
)}
        {/* ================= SVG LIQUID DEFINITIONS ================= */}
        <svg className="liquid-defs" width="0" height="0" aria-hidden="true">
          <defs>
            <clipPath id="liquid-blue-clip" clipPathUnits="userSpaceOnUse">
              <path ref={clipPathRef} d="" />
            </clipPath>
          </defs>
        </svg>

        {/* ================= LOGIN FORM PANEL (RIGHT) ================= */}
        <div className="auth-form-panel login-panel">
          <div className="form-inner">
            <div className="form-header">
              <h3>Sign in</h3>
              <p>Use your email to get back to your DemoShop account.</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="signin-form">
              <div className="input-box">
                <span className="input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <div className="input-content">
                  <label htmlFor="login-email">Email address</label>
                  <input
                    id="login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@demoshop.com"
                    required
                  />
                </div>
              </div>

              <div className="input-box">
                <span className="input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <div className="input-content">
                  <label htmlFor="login-password">Password</label>
                  <input
                    id="login-password"
                    type={showLoginPass ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <button
                  type="button"
                  className="show-pass-btn"
                  onClick={() => setShowLoginPass((p) => !p)}
                >
                  {showLoginPass ? "HIDE" : "SHOW"}
                </button>
              </div>

              <div className="form-options">
                <label className="remember-check">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <button type="button" className="forgot-link">
                  Forgot password?
                </button>
              </div>

              <button type="submit" className="submit-btn">
                Sign in
              </button>

              

             

              <p className="signup-text">
                Don&apos;t have an account?{" "}
                <button type="button" className="link-btn" onClick={goToSignup}>
                  Sign up
                </button>
              </p>
            </form>
          </div>
        </div>

        {/* ================= SIGNUP FORM PANEL (LEFT) ================= */}
        <div className="auth-form-panel signup-panel">
          <div className="form-inner">
            <h1 className="title">Create account</h1>
            <p className="subtitle">
              It takes a minute. Start shopping in seconds.
            </p>

            <form onSubmit={handleSignupSubmit} className="form">
              <div className="input-group active-outline">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
                </svg>
                <input
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="input-group filled">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <input
                  type="email"
                  placeholder="Email address"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group filled">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 018 0v3" />
                </svg>
                <input
                  type={showSignupPass ? "text" : "password"}
                  placeholder="Password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="show-btn"
                  onClick={() => setShowSignupPass((p) => !p)}
                >
                  {showSignupPass ? "Hide" : "Show"}
                </button>
              </div>

              <button type="submit" className="submit-btn signup-submit">
                Create DemoShop account
              </button>
            </form>

            <p className="signin-text">
              Already have an account?{" "}
              <button type="button" className="link-btn" onClick={goToLogin}>
                Sign in
              </button>
            </p>
          </div>
        </div>

        {/* ================= LIQUID BLUE LAYER ================= */}
        <div className="blue-liquid-wrap">
          <div className="blue-liquid-layer">
            {/* Subtle shine */}
            <div className="liquid-shine" />

            {/* Brand */}
            <div className="brand-logo">
              <span>DEMOSHOP</span>
            </div>

            {/* Login Text */}
            <div className="blue-content blue-login">
              <h1>WELCOME BACK</h1>
              <h2>YOUR STORE, IN ONE PLACE</h2>
              <p>
                Deals, orders and wishlist stay where you left them. Sign in and
                pick up right where you stopped shopping.
              </p>
            </div>

            {/* Signup Text */}
            <div className="blue-content blue-signup">
              <h2 className="hero-title">WELCOME, SHOPPER</h2>
              <p className="hero-subtitle">YOUR STORE, IN ONE PLACE</p>
              <p className="hero-desc">
                Create a free account to unlock exclusive deals, save items to
                your wishlist, and track your orders from checkout to doorstep.
              </p>
            </div>

            {/* 3D Spheres */}
            <div className="sphere sphere-1"></div>
            <div className="sphere sphere-2"></div>
            <div className="sphere sphere-3"></div>
          </div>
        </div>

        {/* Optional visible SVG outline glow for liquid edge */}
        <svg
          className="liquid-outline-svg"
          viewBox={`0 0 ${CARD_W} ${CARD_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path ref={pathVisualRef} d="" />
        </svg>
      </div>
    </div>
  );
}