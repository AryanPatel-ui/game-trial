'use client';

import { useState, useEffect } from 'react';
import GameCanvas from './GameCanvas';
import SettingsPanel from './SettingsPanel';
import { useControlSettings } from './hooks/useControlSettings';
import type { ControlMapping } from './hooks/useControlSettings';
import type { MapTheme } from './types/map';

type MenuItem = 'menu' | 'game' | 'settings' | 'signin' | 'playmode' | 'mapselect';
type PlayMode = 'map' | 'storymode' | null;
type MapOption = MapTheme | null;

export default function GameMenu() {
  const [currentView, setCurrentView] = useState<MenuItem>('menu');
  const [selectedMode, setSelectedMode] = useState<PlayMode>(null);
  const [selectedMap, setSelectedMap] = useState<MapOption>(null);
  const { controls, isLoading } = useControlSettings();

  if (isLoading) {
    return (
      <div className="relative w-full h-dvh bg-gradient-to-b from-slate-950 via-indigo-950 to-black flex items-center justify-center font-mono overflow-hidden">
        <div className="text-cyan-400 text-xl relative z-10">LOADING...</div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 35%), radial-gradient(circle at 80% 18%, rgba(234, 179, 8, 0.14), transparent 34%), repeating-linear-gradient(0deg, rgba(255,255,255,0.04), rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px)',
          }}
        />
      </div>
    );
  }

  if (currentView === 'game') {
    return (
      <GameCanvas
        onBackToMenu={() => setCurrentView('menu')}
        customControls={controls}
        mapTheme={selectedMap ?? 'retro'}
      />
    );
  }

  if (currentView === 'signin') {
    return (
      <div className="relative w-full h-dvh bg-gradient-to-b from-slate-950 via-indigo-950 to-black flex items-center justify-center font-mono overflow-hidden">
        <div className="bg-gray-900/95 border-4 border-cyan-400 p-10 max-w-[1100px] w-full relative z-10">
          <div className="text-cyan-400 text-2xl font-bold mb-6 text-center">SIGN IN</div>
          
          <div className="space-y-4">
            <div>
              <label className="text-cyan-400 font-bold text-sm">USERNAME</label>
              <input
                type="text"
                className="w-full mt-2 bg-gray-800 border-2 border-cyan-400 text-cyan-400 px-3 py-2 font-mono"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="text-cyan-400 font-bold text-sm">PASSWORD</label>
              <input
                type="password"
                className="w-full mt-2 bg-gray-800 border-2 border-cyan-400 text-cyan-400 px-3 py-2 font-mono"
                placeholder="Enter password"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={() => setCurrentView('menu')}
              className="flex-1 py-3 bg-red-600 text-white font-bold hover:bg-red-500 active:bg-red-700 transition-colors border-2 border-red-600"
            >
              CANCEL
            </button>
            <button
              onClick={() => setCurrentView('menu')}
              className="flex-1 py-3 bg-cyan-400 text-black font-bold hover:bg-cyan-300 active:bg-cyan-500 transition-colors border-2 border-cyan-400"
            >
              ENTER
            </button>
          </div>
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 35%), radial-gradient(circle at 80% 18%, rgba(234, 179, 8, 0.14), transparent 34%), repeating-linear-gradient(0deg, rgba(255,255,255,0.04), rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px)',
          }}
        />
      </div>
    );
  }

  if (currentView === 'settings') {
    return <SettingsPanel onBack={() => setCurrentView('menu')} />;
  }

  if (currentView === 'playmode') {
    return (
      <div className="relative w-full h-dvh bg-gradient-to-b from-slate-950 via-indigo-950 to-black flex items-center justify-center font-mono overflow-hidden">
        <div className="bg-gray-900/95 border-4 border-yellow-400 p-8 max-w-md w-full relative z-10">
          <div className="text-yellow-400 text-3xl font-bold mb-8 text-center">SELECT MODE</div>

          <div className="space-y-3 mb-8">
            <button
              onClick={() => {
                setSelectedMode('map');
                setCurrentView('mapselect');
              }}
              className="w-full py-4 bg-cyan-400 text-black font-bold text-xl hover:bg-cyan-300 active:bg-cyan-500 transition-all border-2 border-cyan-400"
            >
              🗺 MAP
            </button>
            <button
              onClick={() => {
                setSelectedMode('storymode');
                setSelectedMap('retro');
                setCurrentView('game');
              }}
              className="w-full py-4 bg-green-400 text-black font-bold text-xl hover:bg-green-300 active:bg-green-500 transition-all border-2 border-green-400"
            >
              📖 STORYMODE
            </button>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setCurrentView('menu')}
              className="flex-1 py-3 bg-red-600 text-white font-bold hover:bg-red-500 active:bg-red-700 transition-colors border-2 border-red-600"
            >
              BACK
            </button>
          </div>

          {selectedMode && (
            <div className="text-center text-xs text-gray-400 mt-4">Mode: {selectedMode.toUpperCase()}</div>
          )}
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 35%), radial-gradient(circle at 80% 18%, rgba(234, 179, 8, 0.14), transparent 34%), repeating-linear-gradient(0deg, rgba(255,255,255,0.04), rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px)',
          }}
        />
      </div>
    );
  }

  if (currentView === 'mapselect') {
    return (
      <div className="relative w-full h-dvh bg-gradient-to-b from-slate-950 via-indigo-950 to-black flex items-center justify-center font-mono overflow-hidden">
        <div className="bg-gray-900/95 border-4 border-cyan-400 p-10 w-[980px] max-w-none relative z-10">
          <div className="text-cyan-400 text-3xl font-bold mb-8 text-center">SELECT MAP</div>

          <div className="flex items-center justify-center gap-4 mb-8">
            {(['city', 'future', 'jungle', 'snow', 'retro'] as const).map((map) => (
              <button
                key={map}
                onClick={() => {
                  setSelectedMap(map);
                  setCurrentView('game');
                }}
                className="w-40 h-40 shrink-0 rounded-xl bg-cyan-400 text-black font-bold text-lg hover:bg-cyan-300 active:bg-cyan-500 transition-all border-2 border-cyan-400"
              >
                {map.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setCurrentView('playmode')}
              className="w-72 py-3 bg-red-600 text-white font-bold hover:bg-red-500 active:bg-red-700 transition-colors border-2 border-red-600"
            >
              BACK
            </button>
          </div>

          {selectedMap && <div className="text-center text-xs text-gray-400 mt-4">Map: {selectedMap.toUpperCase()}</div>}
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 35%), radial-gradient(circle at 80% 18%, rgba(234, 179, 8, 0.14), transparent 34%), repeating-linear-gradient(0deg, rgba(255,255,255,0.04), rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px)',
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-dvh bg-gradient-to-b from-slate-950 via-indigo-950 to-black flex flex-col items-center justify-center font-mono overflow-hidden">
      {/* Retro CRT screen effect */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="bg-gray-950/95 border-8 border-gray-800 p-12 max-w-2xl relative z-10">
          {/* Game Title with pixelated effect */}
          <div className="text-center mb-12">
            <div className="text-yellow-400 text-5xl font-black mb-2 animate-pulse">
              COMBAT
            </div>
            <div className="text-cyan-400 text-3xl font-bold mb-4">ARENA</div>
            <div className="text-green-400 text-sm font-bold">PIXEL FIGHTER</div>
            <div className="border-t-2 border-b-2 border-yellow-400 mt-4 py-2">
              <div className="text-yellow-400 text-xs">READY PLAYER ONE</div>
            </div>
          </div>

          {/* Menu Options */}
          <div className="space-y-3 mb-8">
            <button
              onClick={() => setCurrentView('playmode')}
              className="w-full py-4 bg-cyan-400 text-black font-bold text-xl hover:bg-cyan-300 active:bg-cyan-500 transition-all border-3 border-cyan-400 transform hover:scale-105"
            >
              ▶ PLAY
            </button>

            <button
              onClick={() => setCurrentView('settings')}
              className="w-full py-4 bg-yellow-400 text-black font-bold text-xl hover:bg-yellow-300 active:bg-yellow-500 transition-all border-3 border-yellow-400 transform hover:scale-105"
            >
              ⚙ SETTINGS
            </button>

            <button
              onClick={() => setCurrentView('signin')}
              className="w-full py-4 bg-red-600 text-white font-bold text-xl hover:bg-red-500 active:bg-red-700 transition-all border-3 border-red-600 transform hover:scale-105"
            >
              ⚡ SIGN IN
            </button>
          </div>

          {/* Footer Info */}
          <div className="text-center text-xs border-t-2 border-gray-700 pt-4">
            <div className="text-gray-500 mb-2">
              Use ARROW KEYS to move • Z for melee • X for projectile
            </div>
            <div className="text-gray-600">
              PRESS R to restart • PRESS P to pause
            </div>
          </div>
        </div>
      </div>

      {/* Scanline effect */}
      <div className="fixed inset-0 pointer-events-none bg-repeat" style={{
        backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 35%), radial-gradient(circle at 80% 18%, rgba(234, 179, 8, 0.14), transparent 34%), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.15) 1px, transparent 1px, transparent 2px)',
        backgroundSize: '100% 2px'
      }} />
    </div>
  );
}
