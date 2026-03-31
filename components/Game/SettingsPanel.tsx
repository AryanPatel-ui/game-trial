'use client';

import { useState } from 'react';
import { useControlSettings, type ControlMapping } from './hooks/useControlSettings';

interface SettingsPanelProps {
  onBack: () => void;
}

type SettingsSection = 'menu' | 'controls' | 'characters';

export default function SettingsPanel({ onBack }: SettingsPanelProps) {
  const { controls, updateControl, resetToDefaults, DEFAULT_CONTROLS } = useControlSettings();
  const [listeningFor, setListeningFor] = useState<keyof ControlMapping | null>(null);
  const [tempControls, setTempControls] = useState<ControlMapping>(controls);
  const [activeSection, setActiveSection] = useState<SettingsSection>('menu');

  const handleKeyCapture = (action: keyof ControlMapping, e: React.KeyboardEvent) => {
    e.preventDefault();
    const key = e.key.toLowerCase();
    
    // Don't allow space to be captured as it would prevent interaction
    if (key === ' ') return;
    
    setTempControls(prev => ({ ...prev, [action]: key }));
    updateControl(action, key);
    setListeningFor(null);
  };

  const getKeyDisplay = (key: string): string => {
    if (key === ' ') return 'SPACE';
    if (key === 'arrowleft') return 'LEFT';
    if (key === 'arrowright') return 'RIGHT';
    if (key === 'arrowup') return 'UP';
    if (key === 'arrowdown') return 'DOWN';
    return key.toUpperCase();
  };

  const controlLabels: { [K in keyof ControlMapping]: string } = {
    moveLeft: 'Move Left',
    moveRight: 'Move Right',
    jump: 'Jump',
    meleeAttack: 'Melee Attack',
    projectileAttack: 'Projectile Attack',
    restart: 'Restart Game',
    pause: 'Pause Game',
  };

  return (
    <div className="relative w-full h-dvh bg-gradient-to-b from-slate-950 via-indigo-950 to-black flex items-center justify-center font-mono overflow-hidden">
      <div className="bg-gray-900/95 border-4 border-yellow-400 p-8 max-w-xl w-full max-h-[100dvh] overflow-y-auto relative z-10">
        {activeSection === 'menu' && (
          <>
            <div className="text-yellow-400 text-3xl font-bold mb-8 text-center">SETTINGS</div>

            <div className="space-y-4 mb-8">
              <button
                onClick={() => setActiveSection('controls')}
                className="w-full py-4 bg-cyan-400 text-black font-bold text-lg hover:bg-cyan-300 active:bg-cyan-500 transition-colors border-2 border-cyan-400"
              >
                CONTROLS
              </button>

              <button
                onClick={() => setActiveSection('characters')}
                className="w-full py-4 bg-purple-400 text-black font-bold text-lg hover:bg-purple-300 active:bg-purple-500 transition-colors border-2 border-purple-400"
              >
                CHARACTERS
              </button>
            </div>

            <button
              onClick={onBack}
              className="w-full py-3 bg-yellow-400 text-black font-bold hover:bg-yellow-300 active:bg-yellow-500 transition-colors border-2 border-yellow-400"
            >
              BACK
            </button>
          </>
        )}

        {activeSection === 'controls' && (
          <>
            <div className="text-yellow-400 text-3xl font-bold mb-8 text-center">CONTROLS</div>

            <div className="space-y-4 mb-8">
              {(Object.keys(controlLabels) as Array<keyof ControlMapping>).map((action) => (
                <div
                  key={action}
                  className={`border-2 border-yellow-400 p-4 flex items-center justify-between transition-colors ${
                    listeningFor === action ? 'bg-yellow-400 bg-opacity-20' : ''
                  }`}
                >
                  <div className="text-yellow-400 font-bold">{controlLabels[action]}</div>
                  <button
                    onClick={() => setListeningFor(action)}
                    onKeyDown={(e) => handleKeyCapture(action, e)}
                    className={`px-4 py-2 font-bold border-2 transition-all ${
                      listeningFor === action
                        ? 'border-yellow-400 bg-yellow-400 text-black animate-pulse'
                        : 'border-cyan-400 bg-cyan-400 text-black hover:bg-cyan-300'
                    }`}
                    autoFocus={listeningFor === action}
                  >
                    {listeningFor === action ? 'PRESS KEY...' : getKeyDisplay(tempControls[action])}
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  resetToDefaults();
                  setTempControls(DEFAULT_CONTROLS);
                  setListeningFor(null);
                }}
                className="flex-1 py-3 bg-orange-500 text-white font-bold hover:bg-orange-400 active:bg-orange-600 transition-colors border-2 border-orange-500"
              >
                RESET
              </button>
              <button
                onClick={() => {
                  setActiveSection('menu');
                  setListeningFor(null);
                }}
                className="flex-1 py-3 bg-yellow-400 text-black font-bold hover:bg-yellow-300 active:bg-yellow-500 transition-colors border-2 border-yellow-400"
              >
                BACK
              </button>
            </div>
          </>
        )}

        {activeSection === 'characters' && (
          <>
            <div className="text-yellow-400 text-3xl font-bold mb-6 text-center">CHARACTERS</div>
            <div className="border-2 border-purple-400 bg-purple-400/10 p-5 text-purple-200 font-bold text-center mb-8">
              Character customization will be available here.
            </div>
            <button
              onClick={() => setActiveSection('menu')}
              className="w-full py-3 bg-yellow-400 text-black font-bold hover:bg-yellow-300 active:bg-yellow-500 transition-colors border-2 border-yellow-400"
            >
              BACK
            </button>
          </>
        )}
      </div>

      {/* Scanline effect */}
      <div className="fixed inset-0 pointer-events-none bg-repeat" style={{
        backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 35%), radial-gradient(circle at 80% 18%, rgba(234, 179, 8, 0.14), transparent 34%), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.15) 1px, transparent 1px, transparent 2px)',
        backgroundSize: '100% 2px'
      }} />
    </div>
  );
}
