'use client';

import { useState, useCallback } from 'react';
import { Wand2, Sparkles, ArrowRight, Zap, Terminal, Shield, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

import ImageUploader from '@/components/ImageUploader';
import PromptInput from '@/components/PromptInput';
import SceneSelector from '@/components/SceneSelector';
import GenerationProgress from '@/components/GenerationProgress';
import ResultDisplay from '@/components/ResultDisplay';
import ApiKeyModal, { getStoredApiKey } from '@/components/ApiKeyModal';
import HistoryPanel from '@/components/HistoryPanel';
import { addToHistory } from '@/lib/storage';

export default function Home() {
  const { t, language, setLanguage } = useLanguage();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleImageSelect = useCallback((file: File, url: string) => {
    setUploadedFile(file);
    setPreviewUrl(url);
    setGeneratedImage(null);
    setErrorMsg(null);
  }, []);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        // Remove the data:xxx;base64, prefix
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedFile || !prompt.trim()) return;
    setIsGenerating(true);
    setGeneratedImage(null);
    setErrorMsg(null);

    try {
      const apiKey = getStoredApiKey();
      if (!apiKey) {
        setErrorMsg(t('error.no_key'));
        setIsGenerating(false);
        return;
      }

      const imageBase64 = await fileToBase64(uploadedFile);

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
        },
        body: JSON.stringify({ prompt, imageBase64 }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || `${t('error.gen_failed')} (${res.status})`);
        return;
      }

      setGeneratedImage(data.image);
      // Save to history
      addToHistory({
        imageUrl: data.image,
        prompt,
        sceneName: prompt.slice(0, 40),
      });
    } catch (err) {
      console.error('Generate error:', err);
      setErrorMsg(t('error.network'));
    } finally {
      setIsGenerating(false);
    }
  }, [uploadedFile, prompt, t]);

  const canGenerate = uploadedFile && prompt.trim() && !isGenerating;

  return (
    <div className="cyber-grid" style={{ width: '100%', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>

      {/* ===== Ambient Glow Blobs ===== */}
      <div style={{
        position: 'fixed', top: '-250px', right: '-150px', width: '600px', height: '600px',
        borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(0,240,255,0.08), transparent 70%)',
      }} />
      <div style={{
        position: 'fixed', bottom: '-200px', left: '-100px', width: '500px', height: '500px',
        borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(255,0,255,0.06), transparent 70%)',
      }} />
      <div style={{
        position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '400px', height: '400px', borderRadius: '50%', filter: 'blur(150px)', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(99,102,241,0.05), transparent 70%)',
      }} />

      {/* Scanline Overlay */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 999,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
      }} />

      {/* ===== Navbar ===== */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, height: '64px',
        background: 'rgba(10, 10, 26, 0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0, 240, 255, 0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div className="responsive-nav" style={{
          width: '100%', maxWidth: '1100px', margin: '0 auto', padding: '0 32px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #00f0ff, #b44aff)',
              padding: '8px', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(0,240,255,0.3)',
            }}>
              <Wand2 style={{ width: '18px', height: '18px', color: '#0a0a1a' }} />
            </div>
            <span style={{
              fontFamily: "'Orbitron', sans-serif", fontWeight: 900, fontSize: '18px',
              background: 'linear-gradient(90deg, #00f0ff, #b44aff)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              letterSpacing: '0.05em',
            }}>
              SCENEFORGE
            </span>
            <span style={{
              fontSize: '9px', fontWeight: 700, letterSpacing: '0.15em',
              color: '#00f0ff', background: 'rgba(0,240,255,0.08)',
              border: '1px solid rgba(0,240,255,0.2)', padding: '3px 10px',
              borderRadius: '4px', textTransform: 'uppercase',
              fontFamily: "'Orbitron', sans-serif",
            }}>
              {t('nav.beta')}
            </span>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '16px',
          }}>
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#6b6b8d', fontSize: '12px', fontWeight: 600,
                fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.05em',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#00f0ff'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#6b6b8d'; }}
            >
              <Globe style={{ width: '14px', height: '14px' }} />
              {language === 'zh' ? 'EN' : '中'}
            </button>

            <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)' }} />

            <HistoryPanel onSelectImage={(url) => setGeneratedImage(url)} />
            <ApiKeyModal />
          </div>
        </div>
      </nav>

      {/* ===== Main ===== */}
      <main className="responsive-main" style={{
        width: '100%', maxWidth: '1100px', margin: '0 auto',
        padding: '120px 32px 80px', position: 'relative', zIndex: 1,
      }}>
        {/* Hero */}
        <div className="animate-fade-in-up responsive-hero" style={{ textAlign: 'center', marginBottom: '56px' }}>
          {/* Status Bar */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '6px 16px', borderRadius: '6px',
            background: 'rgba(0,240,255,0.06)', border: '1px solid rgba(0,240,255,0.15)',
            marginBottom: '24px',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00f0ff', boxShadow: '0 0 8px #00f0ff', animation: 'neonPulse 2s ease-in-out infinite' }} />
            <span style={{ color: '#00f0ff', fontSize: '12px', fontWeight: 600, fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.1em' }}>
              {t('status.online')}
            </span>
            <span style={{ color: '#6b6b8d', fontSize: '12px' }}>·</span>
            <span style={{ color: '#6b6b8d', fontSize: '12px' }}>{t('status.ai_ready')}</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 900,
            lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '20px',
          }}>
            <span style={{ color: '#e4e4f0' }}>{t('hero.title.Product')}</span>
            <br />
            <span style={{
              background: 'linear-gradient(90deg, #00f0ff, #b44aff, #ff00ff)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 30px rgba(0,240,255,0.3))',
            }}>
              {t('hero.title.Scene')}
            </span>
          </h1>
          <p style={{
            fontSize: '16px', color: '#6b6b8d', maxWidth: '460px', margin: '0 auto', lineHeight: 1.8,
          }}>
            {t('hero.subtitle')}
            <br />
            {t('hero.subtitle2')} <span style={{ color: '#00f0ff' }}>{t('hero.subtitle_highlight')}</span>
          </p>
        </div>

        {generatedImage && previewUrl ? (
          <ResultDisplay originalImage={previewUrl} generatedImage={generatedImage} prompt={prompt} />
        ) : (
          <>
            {/* Row 1: Upload + Prompt side by side */}
            <div className="animate-fade-in-up animate-delay-1 responsive-row" style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px', alignItems: 'stretch',
            }}>
              {/* Left: Upload */}
              <div className="cyber-card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <span style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: '26px', height: '26px', borderRadius: '6px',
                    background: 'linear-gradient(135deg, #00f0ff, #b44aff)',
                    color: '#0a0a1a', fontSize: '12px', fontWeight: 800,
                    fontFamily: "'Orbitron', sans-serif",
                    boxShadow: '0 0 12px rgba(0,240,255,0.2)',
                  }}>01</span>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#e4e4f0', letterSpacing: '0.02em' }}>
                    {t('upload.title')}
                  </h3>
                  <span style={{ fontSize: '10px', color: '#6b6b8d', marginLeft: 'auto', fontFamily: "'Orbitron', sans-serif" }}>INPUT</span>
                </div>
                <ImageUploader onImageSelect={handleImageSelect} currentImage={previewUrl} />
              </div>

              {/* Right: Prompt */}
              <div className="cyber-card" style={{
                padding: '24px',
                opacity: uploadedFile ? 1 : 0.3,
                filter: uploadedFile ? 'none' : 'grayscale(1) blur(2px)',
                pointerEvents: uploadedFile ? 'auto' : 'none',
                transition: 'all 0.5s ease',
                display: 'flex', flexDirection: 'column',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <span style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: '26px', height: '26px', borderRadius: '6px',
                    background: 'linear-gradient(135deg, #ff00ff, #b44aff)',
                    color: '#0a0a1a', fontSize: '12px', fontWeight: 800,
                    fontFamily: "'Orbitron', sans-serif",
                    boxShadow: '0 0 12px rgba(255,0,255,0.2)',
                  }}>03</span>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#e4e4f0' }}>{t('prompt.title')}</h3>
                  <span style={{ fontSize: '10px', color: '#6b6b8d', marginLeft: 'auto', fontFamily: "'Orbitron', sans-serif" }}>CUSTOM</span>
                </div>
                <PromptInput value={prompt} onChange={setPrompt} disabled={!uploadedFile || isGenerating} />
              </div>
            </div>

            {/* Row 2: Scene Selector (full width) */}
            <div className="animate-fade-in-up animate-delay-2" style={{
              marginTop: '28px',
              opacity: uploadedFile ? 1 : 0.3,
              filter: uploadedFile ? 'none' : 'grayscale(1) blur(2px)',
              pointerEvents: uploadedFile ? 'auto' : 'none',
              transition: 'all 0.5s ease',
            }}>
              <div className="cyber-card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <span style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: '26px', height: '26px', borderRadius: '6px',
                    background: 'linear-gradient(135deg, #b44aff, #ff00ff)',
                    color: '#0a0a1a', fontSize: '12px', fontWeight: 800,
                    fontFamily: "'Orbitron', sans-serif",
                    boxShadow: '0 0 12px rgba(180,74,255,0.2)',
                  }}>02</span>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#e4e4f0' }}>{t('scene_selector.title')}</h3>
                  <span style={{ fontSize: '10px', color: '#6b6b8d', marginLeft: 'auto', fontFamily: "'Orbitron', sans-serif" }}>
                    {t('scene_selector.preset_info')}
                  </span>
                </div>
                <SceneSelector selectedScene={prompt} onSelect={(p) => setPrompt(p)} disabled={!uploadedFile || isGenerating} />
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div style={{
                textAlign: 'center', marginTop: '20px', padding: '14px 20px',
                borderRadius: '10px', background: 'rgba(255,60,60,0.08)',
                border: '1px solid rgba(255,60,60,0.2)', color: '#ff6b6b',
                fontSize: '13px', maxWidth: '500px', margin: '20px auto 0',
              }}>
                ⚠️ {errorMsg}
              </div>
            )}

            {/* Row 3: Generate Button */}
            <div className="animate-fade-in-up animate-delay-3" style={{ textAlign: 'center', marginTop: '40px' }}>
              <button
                onClick={handleGenerate}
                disabled={!canGenerate}
                className="btn-neon"
                style={{
                  width: '100%', maxWidth: '440px',
                  fontSize: '16px', padding: '20px 40px',
                  fontFamily: "'Orbitron', sans-serif",
                  letterSpacing: '0.08em',
                }}
              >
                {isGenerating ? (
                  <>
                    <Sparkles style={{ width: '20px', height: '20px', animation: 'spin 3s linear infinite' }} />
                    {t('btn.generating')}
                  </>
                ) : (
                  <>
                    <Wand2 style={{ width: '20px', height: '20px' }} />
                    {t('btn.generate')}
                    <ArrowRight style={{ width: '18px', height: '18px' }} />
                  </>
                )}
              </button>
            </div>
          </>
        )}

        {/* Loading Overlay */}
        {isGenerating && (
          <div style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(10,10,26,0.9)', backdropFilter: 'blur(16px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <GenerationProgress isGenerating={isGenerating} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        width: '100%', maxWidth: '1100px', margin: '0 auto', padding: '24px 32px',
        borderTop: '1px solid rgba(0,240,255,0.08)', position: 'relative', zIndex: 1,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        fontSize: '11px', color: '#4a4a6a',
      }}>
        {/* Footer content unchanged for now */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #00f0ff, #b44aff)',
            padding: '3px', borderRadius: '4px', display: 'flex',
          }}>
            <Wand2 style={{ width: '10px', height: '10px', color: '#0a0a1a' }} />
          </div>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 700, color: '#6b6b8d', fontSize: '10px', letterSpacing: '0.1em' }}>SCENEFORGE</span>
          <span>© 2026</span>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Shield style={{ width: '10px', height: '10px', color: '#00f0ff' }} />
            <span>{t('footer.secure')}</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e' }} />
            {t('footer.system_normal')}
          </span>
        </div>
      </footer>
    </div>
  );
}
