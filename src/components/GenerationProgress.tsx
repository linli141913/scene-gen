'use client';

import { useState, useEffect } from 'react';
import { Search, Scissors, LayoutTemplate, Lightbulb, Sparkles } from 'lucide-react';

const STEPS = [
    { label: '扫描产品数据...', icon: Search, duration: 800 },
    { label: '智能边缘检测...', icon: Scissors, duration: 1000 },
    { label: '构建虚拟场景...', icon: LayoutTemplate, duration: 1200 },
    { label: '渲染光影效果...', icon: Lightbulb, duration: 1000 },
    { label: '合成最终输出...', icon: Sparkles, duration: 1000 },
];

export default function GenerationProgress({ isGenerating }: { isGenerating: boolean }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!isGenerating) { setCurrentStep(0); setProgress(0); return; }
        let step = 0;
        const runStep = () => {
            if (step >= STEPS.length) return;
            setCurrentStep(step);
            setProgress(((step + 1) / STEPS.length) * 100);
            step++;
            setTimeout(runStep, STEPS[step - 1].duration);
        };
        runStep();
    }, [isGenerating]);

    if (!isGenerating) return null;

    const StepIcon = STEPS[currentStep]?.icon || Sparkles;

    return (
        <div style={{
            width: '340px', padding: '32px',
            background: 'rgba(15,15,35,0.9)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(0,240,255,0.15)', borderRadius: '16px',
            textAlign: 'center',
            boxShadow: '0 0 40px rgba(0,240,255,0.08)',
        }}>
            {/* Icon */}
            <div style={{
                width: '56px', height: '56px', borderRadius: '14px', margin: '0 auto 20px',
                background: 'linear-gradient(135deg, rgba(0,240,255,0.1), rgba(180,74,255,0.1))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 20px rgba(0,240,255,0.1)',
                animation: 'float 2s ease-in-out infinite',
            }}>
                <StepIcon style={{ width: '24px', height: '24px', color: '#00f0ff' }} />
            </div>

            <p style={{ fontSize: '14px', fontWeight: 600, color: '#e4e4f0', marginBottom: '6px' }}>
                {STEPS[currentStep]?.label}
            </p>
            <p style={{ fontSize: '11px', color: '#6b6b8d', fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.1em' }}>
                STEP {currentStep + 1} / {STEPS.length}
            </p>

            {/* Progress Bar */}
            <div style={{
                marginTop: '24px', height: '4px', borderRadius: '2px',
                background: 'rgba(0,240,255,0.08)', overflow: 'hidden',
            }}>
                <div style={{
                    height: '100%', borderRadius: '2px',
                    background: 'linear-gradient(90deg, #00f0ff, #b44aff)',
                    width: `${progress}%`,
                    transition: 'width 0.5s ease-out',
                    boxShadow: '0 0 10px rgba(0,240,255,0.4)',
                }} />
            </div>

            {/* Step Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
                {STEPS.map((_, i) => (
                    <span key={i} style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: i <= currentStep ? '#00f0ff' : 'rgba(0,240,255,0.15)',
                        boxShadow: i <= currentStep ? '0 0 8px #00f0ff' : 'none',
                        transition: 'all 0.3s',
                    }} />
                ))}
            </div>
        </div>
    );
}
