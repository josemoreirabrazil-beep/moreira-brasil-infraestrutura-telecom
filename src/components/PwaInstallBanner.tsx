import React, { useEffect, useState } from 'react';

export function PwaInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    const dismissed = sessionStorage.getItem('pwa_banner_dismissed');
    if (isStandalone || dismissed) return;

    const userAgent = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIos(iosDevice);
    setIsVisible(true);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsVisible(false);
      }
      setDeferredPrompt(null);
    } else {
      setShowInstructions((prev) => !prev);
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('pwa_banner_dismissed', 'true');
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        width: '92%',
        maxWidth: '460px',
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        border: '1px solid #334155',
        borderRadius: '14px',
        padding: '16px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.45)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#38bdf8', marginBottom: '4px' }}>
            App Moreira Brasil Disponível
          </div>
          <p style={{ fontSize: '13px', color: '#cbd5e1', margin: 0, lineHeight: 1.4 }}>
            Instale nosso aplicativo no seu celular ou computador para acesso rápido ao catálogo e simulador B2B.
          </p>
        </div>
        <button
          onClick={handleClose}
          aria-label="Fechar aviso"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#94a3b8',
            fontSize: '18px',
            cursor: 'pointer',
            padding: '0 4px',
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button
          onClick={handleInstallClick}
          style={{
            flex: 1,
            backgroundColor: '#0284c7',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '9px 14px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {deferredPrompt ? 'Baixar App Agora' : 'Como Instalar'}
        </button>
        {deferredPrompt && (
          <button
            onClick={() => setShowInstructions((prev) => !prev)}
            style={{
              backgroundColor: '#1e293b',
              color: '#e2e8f0',
              border: '1px solid #334155',
              borderRadius: '8px',
              padding: '9px 12px',
              fontSize: '12px',
              cursor: 'pointer',
            }}
          >
            Instruções
          </button>
        )}
      </div>

      {showInstructions && (
        <div
          style={{
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: '1px solid #1e293b',
            fontSize: '12px',
            color: '#cbd5e1',
            lineHeight: 1.5,
          }}
        >
          {isIos ? (
            <div>
              <strong style={{ color: '#f8fafc' }}>No iPhone / iPad (Safari):</strong>
              <ol style={{ margin: '4px 0 0 18px', padding: 0 }}>
                <li>Toque no ícone <strong>Compartilhar</strong> (quadrado com seta para cima) na barra inferior.</li>
                <li>Role para baixo e toque em <strong>Adicionar à Tela de Início</strong>.</li>
                <li>Confirme tocando em <strong>Adicionar</strong> no canto superior direito.</li>
              </ol>
            </div>
          ) : (
            <div>
              <strong style={{ color: '#f8fafc' }}>No Android ou Computador (Chrome/Edge):</strong>
              <ol style={{ margin: '4px 0 0 18px', padding: 0 }}>
                <li>Toque no menu <strong>⋮</strong> (canto superior direito) ou no ícone de instalação na barra de endereço.</li>
                <li>Selecione <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.</li>
                <li>Confirme em <strong>Instalar</strong>.</li>
              </ol>
            </div>
          )}
        </div>
      )}
    </div>
  );
}