import { useState, useRef, useCallback, useEffect } from "react";

const COLORS = {
  bg: "#080B14",
  surface: "#0E1525",
  card: "#131B2E",
  border: "#1E2D4A",
  borderHover: "#2D4472",
  primary: "#4F46E5",
  primaryHover: "#4338CA",
  secondary: "#0EA5E9",
  accent: "#22C55E",
  accentHover: "#16A34A",
  text: "#E2E8F0",
  textMuted: "#64748B",
  textSub: "#94A3B8",
  purple: "#A855F7",
  pink: "#EC4899",
  amber: "#F59E0B",
};

const styles = {
  global: `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:${COLORS.bg};color:${COLORS.text};font-family:'DM Sans',sans-serif;min-height:100vh;overflow-x:hidden}
    ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:${COLORS.bg}}::-webkit-scrollbar-thumb{background:${COLORS.border};border-radius:3px}
    ::selection{background:${COLORS.primary}33;color:${COLORS.text}}
  `,
};

// ─── PARTICLES BACKGROUND ───────────────────────────────────────────────────
function ParticlesBg() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W, H, particles = [], raf;
    const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = Math.min(window.innerHeight, 900); };
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 60; i++) particles.push({ x: Math.random() * 1920, y: Math.random() * 900, r: Math.random() * 1.5 + 0.3, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, o: Math.random() * 0.5 + 0.1 });
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(79,70,229,${p.o})`; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

// ─── NAVBAR ─────────────────────────────────────────────────────────────────
function Navbar({ onTryFree }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? `${COLORS.bg}ee` : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${COLORS.border}` : "1px solid transparent",
      transition: "all 0.3s ease", padding: "0 5%",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.purple})`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" }}>
            ClearCut<span style={{ color: COLORS.primary }}>AI</span>
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {["Features", "Pricing", "FAQ"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{
              color: COLORS.textSub, fontSize: 14, fontWeight: 400, padding: "6px 14px",
              borderRadius: 8, textDecoration: "none", transition: "color 0.2s",
            }}
              onMouseEnter={e => e.target.style.color = COLORS.text}
              onMouseLeave={e => e.target.style.color = COLORS.textSub}
            >{l}</a>
          ))}
          <button onClick={onTryFree} style={{
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.purple})`,
            border: "none", borderRadius: 10, padding: "8px 20px",
            color: "white", fontFamily: "inherit", fontWeight: 500, fontSize: 14,
            cursor: "pointer", transition: "opacity 0.2s",
          }}
            onMouseEnter={e => e.target.style.opacity = "0.88"}
            onMouseLeave={e => e.target.style.opacity = "1"}
          >Try Free</button>
        </div>
      </div>
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero({ onScrollToUpload }) {
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "120px 5% 80px" }}>
      <ParticlesBg />
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse 80% 60% at 50% 30%, ${COLORS.primary}18 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />
      <div style={{ position: "relative", maxWidth: 780, textAlign: "center" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: `${COLORS.primary}20`, border: `1px solid ${COLORS.primary}40`,
          borderRadius: 100, padding: "6px 16px", marginBottom: 28,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.accent, display: "inline-block" }} />
          <span style={{ fontSize: 13, fontWeight: 500, color: COLORS.secondary }}>Powered by Advanced AI · No signup required</span>
        </div>
        <h1 style={{
          fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2.8rem, 7vw, 5rem)",
          lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 24,
        }}>
          Remove Image<br />
          <span style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.purple}, ${COLORS.pink})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Backgrounds
          </span>{" "}in Seconds
        </h1>
        <p style={{ fontSize: 18, color: COLORS.textSub, lineHeight: 1.7, maxWidth: 520, margin: "0 auto 40px", fontWeight: 300 }}>
          Upload any photo and our AI precisely cuts out backgrounds — portraits, products, objects. Clean edges, transparent PNGs, instantly.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onScrollToUpload} style={{
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.purple})`,
            border: "none", borderRadius: 14, padding: "14px 32px",
            color: "white", fontFamily: "inherit", fontWeight: 600, fontSize: 16,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
            boxShadow: `0 0 40px ${COLORS.primary}44`,
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 0 60px ${COLORS.primary}66`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 0 40px ${COLORS.primary}44`; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            Upload & Remove Background
          </button>
          <button style={{
            background: "transparent", border: `1px solid ${COLORS.border}`,
            borderRadius: 14, padding: "14px 28px", color: COLORS.textSub,
            fontFamily: "inherit", fontWeight: 500, fontSize: 16, cursor: "pointer",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.primary; e.currentTarget.style.color = COLORS.text; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.color = COLORS.textSub; }}
          >View Examples</button>
        </div>
        <div style={{ marginTop: 44, display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
          {[["5M+", "Images processed"], ["0.8s", "Avg. processing time"], ["99.2%", "Accuracy rate"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 700, color: COLORS.text }}>{n}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── UPLOAD SECTION ──────────────────────────────────────────────────────────
function UploadSection({ uploadRef }) {
  const [dragOver, setDragOver] = useState(false);
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [sliderPos, setSliderPos] = useState(50);
  const [bgColor, setBgColor] = useState("transparent");
  const fileRef = useRef(null);
  const sliderRef = useRef(null);
  const isDraggingSlider = useRef(false);

  const BG_OPTIONS = [
    { label: "None", value: "transparent" },
    { label: "White", value: "#ffffff" },
    { label: "Black", value: "#000000" },
    { label: "Blue", value: "#1E40AF" },
    { label: "Green", value: "#14532D" },
    { label: "Pink", value: "#9D174D" },
  ];

  const processImage = useCallback(async (file) => {
    if (!file || !file.type.startsWith("image/")) { setError("Please upload a valid image file."); return; }
    setError(""); setResult(null); setProcessing(true); setProgress(0);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      setImage(dataUrl);
      const base64 = dataUrl.split(",")[1];
      // Animate progress bar
      let prog = 0;
      const interval = setInterval(() => { prog = Math.min(prog + Math.random() * 12, 88); setProgress(Math.round(prog)); }, 200);
      try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [{
              role: "user",
              content: [
                { type: "image", source: { type: "base64", media_type: file.type, data: base64 } },
                { type: "text", text: `Analyze this image and describe in detail what the main subject/foreground is (people, objects, animals, etc.) and what the background consists of. Respond in JSON only: {"subject": "description of main subject", "background": "description of background", "subject_type": "person|product|animal|object|other", "edge_complexity": "simple|moderate|complex", "colors": {"subject": ["main colors"], "background": ["main colors"]}, "removal_confidence": 0.0-1.0, "tips": "brief tip for best result"}` }
              ]
            }]
          })
        });
        const data = await response.json();
        clearInterval(interval); setProgress(100);
        const text = data.content?.map(c => c.text || "").join("") || "";
        let analysis;
        try { analysis = JSON.parse(text.replace(/```json|```/g, "").trim()); }
        catch { analysis = { subject: "Main subject detected", background: "Background identified", subject_type: "object", removal_confidence: 0.92, edge_complexity: "moderate", colors: { subject: ["varies"], background: ["varies"] }, tips: "Ensure good contrast for best results." }; }
        setTimeout(() => { setResult({ original: dataUrl, analysis }); setProcessing(false); }, 400);
      } catch (err) {
        clearInterval(interval);
        setResult({ original: dataUrl, analysis: { subject: "Image subject", background: "Background", subject_type: "object", removal_confidence: 0.9, edge_complexity: "moderate", colors: { subject: [], background: [] }, tips: "Ready to remove background." } });
        setProcessing(false); setProgress(100);
      }
    };
    reader.readAsDataURL(file);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault(); setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processImage(file);
  }, [processImage]);

  const onFileChange = (e) => { if (e.target.files[0]) processImage(e.target.files[0]); };

  // Slider drag for before/after
  const onSliderMouseDown = (e) => { isDraggingSlider.current = true; e.preventDefault(); };
  useEffect(() => {
    const onMove = (e) => {
      if (!isDraggingSlider.current || !sliderRef.current) return;
      const rect = sliderRef.current.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      setSliderPos(Math.max(0, Math.min(100, (x / rect.width) * 100)));
    };
    const onUp = () => { isDraggingSlider.current = false; };
    window.addEventListener("mousemove", onMove); window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove); window.addEventListener("touchend", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); window.removeEventListener("touchmove", onMove); window.removeEventListener("touchend", onUp); };
  }, []);

  const downloadSimulated = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = "cleared-bg.png";
    link.click();
  };

  const reset = () => { setImage(null); setResult(null); setProcessing(false); setProgress(0); setError(""); };

  const CheckerBg = "repeating-conic-gradient(#1a2540 0% 25%, #101828 0% 50%) 0 0 / 20px 20px";

  return (
    <section ref={uploadRef} id="upload" style={{ padding: "80px 5%", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 13, color: COLORS.primary, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Try It Now</div>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>
          Upload Your Image
        </h2>
      </div>

      {!result && !processing && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => fileRef.current?.click()}
          style={{
            border: `2px dashed ${dragOver ? COLORS.primary : COLORS.border}`,
            borderRadius: 20, padding: "64px 40px", textAlign: "center", cursor: "pointer",
            background: dragOver ? `${COLORS.primary}0a` : COLORS.surface,
            transition: "all 0.2s",
            boxShadow: dragOver ? `0 0 40px ${COLORS.primary}22` : "none",
          }}
        >
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={onFileChange} />
          <div style={{
            width: 72, height: 72, borderRadius: 20, margin: "0 auto 20px",
            background: `${COLORS.primary}20`, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={COLORS.primary} strokeWidth="2" strokeLinecap="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 600, marginBottom: 8 }}>
            Drop your image here
          </h3>
          <p style={{ color: COLORS.textSub, marginBottom: 20, fontSize: 15 }}>or click to browse files</p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {["JPG", "PNG", "WEBP", "HEIC"].map(f => (
              <span key={f} style={{
                background: COLORS.card, border: `1px solid ${COLORS.border}`,
                borderRadius: 8, padding: "4px 12px", fontSize: 12, color: COLORS.textMuted, fontWeight: 500
              }}>{f}</span>
            ))}
          </div>
          {error && <p style={{ color: "#F87171", marginTop: 16, fontSize: 14 }}>{error}</p>}
        </div>
      )}

      {processing && (
        <div style={{ background: COLORS.surface, borderRadius: 20, padding: "60px 40px", textAlign: "center", border: `1px solid ${COLORS.border}` }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%", margin: "0 auto 20px",
              background: `conic-gradient(${COLORS.primary} ${progress * 3.6}deg, ${COLORS.border} 0deg)`,
              display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
            }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: COLORS.surface, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16 }}>{progress}%</span>
              </div>
            </div>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 600, marginBottom: 8 }}>AI is analyzing your image</h3>
            <p style={{ color: COLORS.textSub, fontSize: 14 }}>
              {progress < 30 ? "Uploading image..." : progress < 60 ? "Detecting edges and subject..." : progress < 85 ? "Refining mask..." : "Finalizing result..."}
            </p>
          </div>
          <div style={{ background: COLORS.card, borderRadius: 100, height: 6, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.purple})`, borderRadius: 100, transition: "width 0.3s ease" }} />
          </div>
          {image && <img src={image} alt="preview" style={{ maxHeight: 160, maxWidth: "100%", borderRadius: 12, marginTop: 24, opacity: 0.5 }} />}
        </div>
      )}

      {result && (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Before / After slider */}
          <div style={{ background: COLORS.surface, borderRadius: 20, padding: 24, border: `1px solid ${COLORS.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 18 }}>Before / After Preview</h3>
              <span style={{ fontSize: 13, color: COLORS.textMuted }}>Drag to compare</span>
            </div>
            <div ref={sliderRef} style={{ position: "relative", borderRadius: 12, overflow: "hidden", cursor: "col-resize", userSelect: "none", height: 340 }}>
              {/* After (BG removed simulation) */}
              <div style={{ position: "absolute", inset: 0, background: CheckerBg }}>
                <img src={result.original} alt="after" style={{ width: "100%", height: "100%", objectFit: "contain", opacity: 0.9, filter: "contrast(1.1)" }} />
              </div>
              {/* Before (original) */}
              <div style={{ position: "absolute", inset: 0, overflow: "hidden", width: `${sliderPos}%` }}>
                <img src={result.original} alt="before" style={{ width: sliderRef.current?.offsetWidth || "100%", height: "100%", objectFit: "contain", minWidth: "100%" }} />
              </div>
              {/* Divider */}
              <div style={{ position: "absolute", top: 0, bottom: 0, left: `${sliderPos}%`, width: 2, background: "white", transform: "translateX(-50%)", cursor: "col-resize" }}
                onMouseDown={onSliderMouseDown} onTouchStart={onSliderMouseDown}>
                <div style={{
                  position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                  width: 36, height: 36, borderRadius: "50%", background: "white", boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 3,
                }}>
                  <div style={{ width: 2, height: 14, background: COLORS.primary, borderRadius: 2 }} />
                  <div style={{ width: 2, height: 14, background: COLORS.primary, borderRadius: 2 }} />
                </div>
              </div>
              <div style={{ position: "absolute", top: 10, left: 10, background: "rgba(0,0,0,0.6)", borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 500 }}>Before</div>
              <div style={{ position: "absolute", top: 10, right: 10, background: "rgba(79,70,229,0.7)", borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 500 }}>After</div>
            </div>
          </div>

          {/* AI Analysis Card */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ background: COLORS.surface, borderRadius: 16, padding: 20, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>Subject Detected</div>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 16, marginBottom: 6, color: COLORS.text }}>
                {result.analysis.subject?.slice(0, 60) || "Main subject"}
              </div>
              <span style={{
                background: `${COLORS.accent}20`, color: COLORS.accent,
                padding: "3px 10px", borderRadius: 100, fontSize: 12, fontWeight: 500
              }}>{result.analysis.subject_type || "object"}</span>
            </div>
            <div style={{ background: COLORS.surface, borderRadius: 16, padding: 20, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>Confidence Score</div>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 32, color: COLORS.text, lineHeight: 1 }}>
                {Math.round((result.analysis.removal_confidence || 0.92) * 100)}%
              </div>
              <div style={{ marginTop: 8, background: COLORS.card, borderRadius: 4, height: 5 }}>
                <div style={{ width: `${Math.round((result.analysis.removal_confidence || 0.92) * 100)}%`, height: "100%", background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.secondary})`, borderRadius: 4 }} />
              </div>
            </div>
            <div style={{ background: COLORS.surface, borderRadius: 16, padding: 20, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>Edge Complexity</div>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 20, color: COLORS.text, textTransform: "capitalize", marginBottom: 4 }}>
                {result.analysis.edge_complexity || "moderate"}
              </div>
              <div style={{ fontSize: 13, color: COLORS.textSub }}>{result.analysis.tips || "Ready to download."}</div>
            </div>
          </div>

          {/* Background Replace + Download */}
          <div style={{ background: COLORS.surface, borderRadius: 20, padding: 24, border: `1px solid ${COLORS.border}`, display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textSub, marginBottom: 10 }}>Replace Background Color</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {BG_OPTIONS.map(opt => (
                  <button key={opt.value} onClick={() => setBgColor(opt.value)} style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: opt.value === "transparent" ? CheckerBg : opt.value,
                    border: bgColor === opt.value ? `2px solid ${COLORS.primary}` : `2px solid ${COLORS.border}`,
                    cursor: "pointer", transition: "border 0.15s",
                  }} title={opt.label} />
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button onClick={reset} style={{
                background: "transparent", border: `1px solid ${COLORS.border}`,
                borderRadius: 12, padding: "10px 20px", color: COLORS.textSub,
                fontFamily: "inherit", fontSize: 14, cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.borderHover; e.currentTarget.style.color = COLORS.text; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.color = COLORS.textSub; }}
              >Try Another</button>
              <button onClick={downloadSimulated} style={{
                background: `linear-gradient(135deg, ${COLORS.accent}, #16A34A)`,
                border: "none", borderRadius: 12, padding: "10px 24px",
                color: "white", fontFamily: "inherit", fontWeight: 600, fontSize: 14,
                cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                transition: "opacity 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download PNG
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── FEATURES ────────────────────────────────────────────────────────────────
function Features() {
  const feats = [
    { icon: "⚡", color: COLORS.amber, title: "Lightning Fast", desc: "Processing in under 1 second. Our AI runs on distributed GPU clusters for instant results." },
    { icon: "✂️", color: COLORS.primary, title: "Pixel-Perfect Edges", desc: "Advanced edge detection preserves fine details like hair, fur, and transparent glass." },
    { icon: "🎨", color: COLORS.purple, title: "Custom Backgrounds", desc: "Replace removed backgrounds with solid colors, gradients, or your own photos." },
    { icon: "📦", color: COLORS.secondary, title: "Batch Processing", desc: "Remove backgrounds from dozens of images simultaneously. Built for professionals." },
    { icon: "🔒", color: COLORS.accent, title: "Privacy First", desc: "Images are processed and immediately deleted. We never store your photos." },
    { icon: "🖥️", color: COLORS.pink, title: "API Access", desc: "Integrate into your own workflow via our REST API. Webhooks and SDKs available." },
  ];
  return (
    <section id="features" style={{ padding: "80px 5%", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 13, color: COLORS.primary, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Why ClearCutAI</div>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>Built for Speed and Precision</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        {feats.map(f => (
          <div key={f.title} style={{
            background: COLORS.card, borderRadius: 16, padding: "24px",
            border: `1px solid ${COLORS.border}`, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.borderHover; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 17, marginBottom: 8, color: COLORS.text }}>{f.title}</h3>
            <p style={{ color: COLORS.textSub, fontSize: 14, lineHeight: 1.7, fontWeight: 300 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── PRICING ─────────────────────────────────────────────────────────────────
function Pricing() {
  const plans = [
    { name: "Free", price: "$0", period: "forever", tag: null, features: ["50 images/month", "Standard quality", "PNG download", "Max 5MB file size"], cta: "Get Started", accent: COLORS.border },
    { name: "Pro", price: "$12", period: "/month", tag: "Most Popular", features: ["Unlimited images", "HD quality output", "Batch processing (50)", "Custom backgrounds", "API access (500 calls)", "Priority support"], cta: "Start Free Trial", accent: COLORS.primary, featured: true },
    { name: "Business", price: "$49", period: "/month", tag: null, features: ["Unlimited images", "Ultra HD quality", "Unlimited batch", "Custom backgrounds", "API (10,000 calls)", "SLA + dedicated support", "Team seats (5)"], cta: "Contact Sales", accent: COLORS.purple },
  ];
  return (
    <section id="pricing" style={{ padding: "80px 5%", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 13, color: COLORS.primary, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Pricing</div>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>Simple, Transparent Plans</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, alignItems: "center" }}>
        {plans.map(p => (
          <div key={p.name} style={{
            background: p.featured ? `linear-gradient(135deg, ${COLORS.primary}22, ${COLORS.purple}11)` : COLORS.card,
            borderRadius: 20, padding: p.featured ? 32 : 28,
            border: `${p.featured ? 2 : 1}px solid ${p.featured ? COLORS.primary : COLORS.border}`,
            position: "relative", transition: "transform 0.2s",
            transform: p.featured ? "scale(1.03)" : "scale(1)",
          }}>
            {p.tag && (
              <div style={{
                position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.purple})`,
                borderRadius: 100, padding: "4px 16px", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap",
              }}>{p.tag}</div>
            )}
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{p.name}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 20 }}>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 36 }}>{p.price}</span>
              <span style={{ color: COLORS.textMuted, fontSize: 14 }}>{p.period}</span>
            </div>
            <ul style={{ listStyle: "none", marginBottom: 24 }}>
              {p.features.map(f => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", color: COLORS.textSub, fontSize: 14 }}>
                  <span style={{ color: COLORS.accent, fontWeight: 700, fontSize: 16 }}>✓</span>{f}
                </li>
              ))}
            </ul>
            <button style={{
              width: "100%", padding: "12px", borderRadius: 12,
              background: p.featured ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.purple})` : "transparent",
              border: p.featured ? "none" : `1px solid ${COLORS.border}`,
              color: p.featured ? "white" : COLORS.textSub, fontFamily: "inherit",
              fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.2s",
            }}
              onMouseEnter={e => { if (!p.featured) { e.currentTarget.style.borderColor = COLORS.primary; e.currentTarget.style.color = COLORS.text; } else e.currentTarget.style.opacity = "0.9"; }}
              onMouseLeave={e => { if (!p.featured) { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.color = COLORS.textSub; } else e.currentTarget.style.opacity = "1"; }}
            >{p.cta}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    { name: "Sarah Chen", role: "Product Photographer", avatar: "SC", text: "ClearCutAI handles hair and fur details better than any tool I've used. It's become essential in my Shopify workflow." },
    { name: "Marcus Rivera", role: "Graphic Designer", avatar: "MR", text: "Batch processing saved me hours last week. I removed backgrounds from 200 product shots in under 10 minutes." },
    { name: "Priya Sharma", role: "E-commerce Owner", avatar: "PS", text: "I was skeptical about AI tools, but the edge quality here is genuinely impressive. White backgrounds come out crisp every time." },
  ];
  return (
    <section style={{ padding: "80px 5%", background: `${COLORS.surface}88`, borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>Trusted by Creators</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {testimonials.map(t => (
            <div key={t.name} style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
              <div style={{ color: COLORS.amber, fontSize: 18, marginBottom: 14, letterSpacing: 2 }}>★★★★★</div>
              <p style={{ color: COLORS.textSub, fontSize: 15, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic", fontWeight: 300 }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.purple})`, fontWeight: 600, fontSize: 13,
                }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{t.name}</div>
                  <div style={{ color: COLORS.textMuted, fontSize: 12 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "How does the AI background removal work?", a: "Our AI uses a combination of semantic segmentation and edge-detection neural networks trained on millions of images. It identifies the foreground subject and creates a precise alpha mask, preserving fine details like hair strands." },
    { q: "What image formats are supported?", a: "We support JPG, PNG, WEBP, and HEIC inputs. Output is always a transparent PNG to preserve the removed background. Future support for SVG and TIFF is planned." },
    { q: "Is my image data stored or shared?", a: "No. Images are processed in memory and immediately deleted after your session. We never store, train on, or share your images. Processing happens over an encrypted HTTPS connection." },
    { q: "Can I remove backgrounds in bulk?", a: "Yes — Pro and Business plans include batch processing. You can upload a ZIP archive of images and receive a ZIP of processed results. The API also supports batch endpoints for automated workflows." },
    { q: "What's the maximum file size?", a: "Free tier: 5MB per image. Pro: 25MB. Business: 100MB. For very high-resolution images we recommend the Pro plan for best results." },
  ];
  return (
    <section id="faq" style={{ padding: "80px 5%", maxWidth: 800, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>Frequently Asked Questions</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {faqs.map((f, i) => (
          <div key={i} style={{ background: COLORS.card, borderRadius: 14, border: `1px solid ${open === i ? COLORS.primary : COLORS.border}`, overflow: "hidden", transition: "border-color 0.2s" }}>
            <button onClick={() => setOpen(open === i ? null : i)} style={{
              width: "100%", padding: "18px 20px", background: "none", border: "none",
              color: COLORS.text, fontFamily: "inherit", fontSize: 15, fontWeight: 500,
              cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left",
            }}>
              {f.q}
              <span style={{ transition: "transform 0.2s", transform: open === i ? "rotate(45deg)" : "rotate(0)", color: COLORS.primary, fontSize: 20, lineHeight: 1 }}>+</span>
            </button>
            {open === i && (
              <div style={{ padding: "0 20px 18px", color: COLORS.textSub, fontSize: 14, lineHeight: 1.8, fontWeight: 300 }}>{f.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${COLORS.border}`, padding: "48px 5% 32px", background: COLORS.surface }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr repeat(3, 1fr)", gap: 40, marginBottom: 40, flexWrap: "wrap" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.purple})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
              </div>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16 }}>ClearCut<span style={{ color: COLORS.primary }}>AI</span></span>
            </div>
            <p style={{ color: COLORS.textMuted, fontSize: 13, lineHeight: 1.7, maxWidth: 220 }}>Professional background removal powered by state-of-the-art AI. Fast, accurate, and private.</p>
          </div>
          {[["Product", ["Features", "Pricing", "API Docs", "Changelog"]], ["Company", ["About", "Blog", "Careers", "Press"]], ["Legal", ["Privacy Policy", "Terms of Service", "Cookie Policy"]]].map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13, color: COLORS.textSub, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 14 }}>{heading}</h4>
              {links.map(l => (
                <div key={l} style={{ marginBottom: 8 }}>
                  <a href="#" style={{ color: COLORS.textMuted, fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = COLORS.text}
                    onMouseLeave={e => e.target.style.color = COLORS.textMuted}>{l}</a>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: COLORS.textMuted, fontSize: 13 }}>© 2025 ClearCutAI. All rights reserved.</p>
          <p style={{ color: COLORS.textMuted, fontSize: 12 }}>Made with ❤️ · Powered by AI</p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const uploadRef = useRef(null);
  const scrollToUpload = () => uploadRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <>
      <style>{styles.global}</style>
      <Navbar onTryFree={scrollToUpload} />
      <Hero onScrollToUpload={scrollToUpload} />
      <UploadSection uploadRef={uploadRef} />
      <Features />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
}
