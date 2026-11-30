import { Mic, Cpu, Activity, ShieldCheck, AudioLines, Grid3X3, BarChart3 } from 'lucide-react';

export default function ProjectVisuals({ project, isModal = false }) {
  const heightStyle = isModal ? { minHeight: 220 } : { minHeight: 168 };

  switch (project.visualType) {
    case 'kural':
      return (
        <div
          style={{
            ...heightStyle,
            display: 'grid',
            gridTemplateColumns: '1fr 1.15fr',
            gap: 12,
            alignItems: 'center',
            padding: 14,
            background: 'rgba(4, 19, 27, 0.52)',
            border: '1px solid rgba(56, 228, 255, 0.18)',
            borderRadius: 2,
          }}
        >
          {/* Voice-first soundwave & mic */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: 'rgba(56, 228, 255, 0.14)',
                  border: '1px solid rgba(56, 228, 255, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#38e4ff',
                }}
              >
                <Mic size={17} strokeWidth={1.75} />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 28 }}>
                {[0.5, 0.9, 0.65, 1, 0.45, 0.85, 0.55, 0.75].map((h, i) => (
                  <span
                    key={i}
                    className="eq-bar"
                    style={{
                      width: 3,
                      height: `${Math.round(h * 26)}px`,
                      background: '#38e4ff',
                      borderRadius: 2,
                      animationDelay: `${i * 0.12}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div
              style={{
                padding: '8px 10px',
                background: 'rgba(255,255,255,0.05)',
                borderLeft: '2px solid #38e4ff',
                fontSize: '0.72rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.4,
              }}
            >
              Conversational study flow — ask doubts naturally by voice.
            </div>
          </div>

          {/* Framed real screenshot */}
          <div
            style={{
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.16)',
              boxShadow: '0 10px 24px rgba(0,0,0,0.4)',
              background: '#ffffff',
            }}
          >
            <img
              src={project.previewImage}
              alt="KuralAI conversational learning interface preview"
              style={{ width: '100%', height: isModal ? 190 : 140, objectFit: 'cover', objectPosition: 'top', display: 'block' }}
            />
          </div>
        </div>
      );

    case 'nexora':
      return (
        <div
          style={{
            ...heightStyle,
            padding: 14,
            background: 'rgba(4, 19, 27, 0.58)',
            border: '1px solid rgba(56, 228, 255, 0.18)',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#8be9f8' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Cpu size={13} strokeWidth={1.75} />
              LOCAL-FIRST CORE
            </span>
            <span>MULTI-AGENT</span>
          </div>

          {/* Architecture Node Graph */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, alignItems: 'center' }}>
            {['Voice I/O', 'Coordinator', 'Task Agent'].map((node, idx) => (
              <div
                key={node}
                style={{
                  padding: '10px 6px',
                  textAlign: 'center',
                  borderRadius: 2,
                  background: idx === 1 ? 'rgba(56, 228, 255, 0.14)' : 'rgba(255,255,255,0.05)',
                  border: idx === 1 ? '1px solid rgba(56, 228, 255, 0.45)' : '1px solid rgba(255,255,255,0.1)',
                  fontSize: '0.7rem',
                  color: idx === 1 ? '#dff9ff' : 'var(--text-secondary)',
                  fontWeight: 500,
                }}
              >
                {node}
              </div>
            ))}
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', paddingTop: 4, borderTop: '1px dashed rgba(255,255,255,0.12)' }}>
            &gt; desktop.listen() → route(intent) → execute
          </div>
        </div>
      );

    case 'credit':
      return (
        <div
          style={{
            ...heightStyle,
            padding: 14,
            background: 'rgba(4, 19, 27, 0.56)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#8be9f8' }}>
              <BarChart3 size={13} strokeWidth={1.75} />
              RISK CLASSIFICATION
            </span>
            <span>TABULAR ML</span>
          </div>

          {/* Conceptual Feature Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7, margin: '8px 0' }}>
            {[
              { label: 'Debt-to-Income', width: '78%' },
              { label: 'Payment History', width: '90%' },
              { label: 'Credit Utilization', width: '62%' },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
                  <span>{item.label}</span>
                  <span className="font-mono-tech" style={{ color: '#38e4ff' }}>Feature</span>
                </div>
                <div style={{ height: 5, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ width: item.width, height: '100%', background: '#38e4ff' }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <span className="tag-chip" style={{ fontSize: '0.66rem' }}>Low Risk</span>
            <span className="tag-chip" style={{ fontSize: '0.66rem' }}>Review</span>
            <span className="tag-chip" style={{ fontSize: '0.66rem' }}>High Risk</span>
          </div>
        </div>
      );

    case 'speech':
      return (
        <div
          style={{
            ...heightStyle,
            padding: 14,
            background: 'rgba(4, 19, 27, 0.56)',
            border: '1px solid rgba(56, 228, 255, 0.16)',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#8be9f8' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <AudioLines size={13} strokeWidth={1.75} />
              ACOUSTIC SPECTROGRAM
            </span>
            <span>NN CLASSIFIER</span>
          </div>

          {/* Waveform + Spectrogram Bands */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3, height: 56, padding: '6px 0' }}>
            {[24, 42, 18, 50, 34, 48, 22, 39, 52, 28, 44, 20, 36, 46, 30, 22].map((val, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: `${val}px`,
                  borderRadius: 1,
                  background: idx % 3 === 0 ? '#38e4ff' : 'rgba(45, 212, 191, 0.55)',
                }}
              />
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {['Neutral', 'Happy', 'Calm', 'Sad'].map((emo) => (
              <span key={emo} className="tag-chip" style={{ fontSize: '0.66rem' }}>
                {emo}
              </span>
            ))}
          </div>
        </div>
      );

    case 'disease':
      return (
        <div
          style={{
            ...heightStyle,
            padding: 14,
            background: 'rgba(4, 19, 27, 0.56)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#8be9f8' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Activity size={13} strokeWidth={1.75} />
              CLINICAL FEATURE MATRIX
            </span>
            <span>HEALTHCARE ML</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '8px 0' }}>
            {['Structured Inputs', 'Feature Scaling', 'Model Inference', 'Diagnostic Class'].map((step, i) => (
              <div
                key={step}
                style={{
                  padding: '8px 9px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 2,
                  fontSize: '0.68rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span className="font-mono-tech" style={{ color: '#38e4ff', marginRight: 5 }}>
                  0{i + 1}
                </span>
                {step}
              </div>
            ))}
          </div>

          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            Structured medical dataset classification pipeline
          </div>
        </div>
      );

    case 'handwritten':
      return (
        <div
          style={{
            ...heightStyle,
            padding: 14,
            background: 'rgba(4, 19, 27, 0.56)',
            border: '1px solid rgba(56, 228, 255, 0.16)',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#8be9f8' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Grid3X3 size={13} strokeWidth={1.75} />
              CNN FEATURE MAPS
            </span>
            <span>VISION</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, margin: '8px 0' }}>
            {/* Stylized 5x5 pixel character 'A' */}
            <div
              aria-hidden="true"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 10px)',
                gap: 2,
                padding: 6,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {[
                0, 1, 1, 1, 0,
                1, 0, 0, 0, 1,
                1, 1, 1, 1, 1,
                1, 0, 0, 0, 1,
                1, 0, 0, 0, 1,
              ].map((on, i) => (
                <span
                  key={i}
                  style={{
                    width: 10,
                    height: 10,
                    background: on ? '#38e4ff' : 'rgba(255,255,255,0.08)',
                    borderRadius: 1,
                  }}
                />
              ))}
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                Conv2D → MaxPool → Dense
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {['A', 'K', 'R', '7'].map((ch, idx) => (
                  <span
                    key={ch}
                    className="font-display"
                    style={{
                      width: 28,
                      height: 28,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 2,
                      background: idx === 0 ? 'rgba(56, 228, 255, 0.2)' : 'rgba(255,255,255,0.06)',
                      border: idx === 0 ? '1px solid #38e4ff' : '1px solid rgba(255,255,255,0.12)',
                      fontSize: '0.95rem',
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'brandguard':
    default:
      return (
        <div
          style={{
            ...heightStyle,
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: 12,
            alignItems: 'center',
            padding: 14,
            background: 'rgba(4, 19, 27, 0.56)',
            border: '1px solid rgba(56, 228, 255, 0.18)',
            borderRadius: 2,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#38e4ff', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
              <ShieldCheck size={14} strokeWidth={1.75} />
              WECODERS ROUND 2
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Brand safety workspace concept for checking marketing copy against configured brand rules.
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="tag-chip" style={{ fontSize: '0.66rem' }}>Rule Checker</span>
              <span className="tag-chip" style={{ fontSize: '0.66rem' }}>Review Queue</span>
            </div>
          </div>

          <div
            style={{
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.16)',
              boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
            }}
          >
            <img
              src={project.previewImage}
              alt="BrandGuardAI content checker workspace preview"
              style={{ width: '100%', height: isModal ? 190 : 140, objectFit: 'cover', objectPosition: 'top', display: 'block' }}
            />
          </div>
        </div>
      );
  }
}
