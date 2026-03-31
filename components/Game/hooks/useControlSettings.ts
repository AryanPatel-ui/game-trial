import { useState, useEffect } from 'react';

export interface ControlMapping {
  moveLeft: string;
  moveRight: string;
  jump: string;
  meleeAttack: string;
  projectileAttack: string;
  restart: string;
  pause: string;
}

const DEFAULT_CONTROLS: ControlMapping = {
  moveLeft: 'arrowleft',
  moveRight: 'arrowright',
  jump: ' ',
  meleeAttack: 'z',
  projectileAttack: 'x',
  restart: 'r',
  pause: 'p',
};

export function useControlSettings() {
  const [controls, setControls] = useState<ControlMapping>(DEFAULT_CONTROLS);
  const [isLoading, setIsLoading] = useState(true);

  // Load controls from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('gameControls');
    if (saved) {
      try {
        setControls(JSON.parse(saved));
      } catch (e) {
        setControls(DEFAULT_CONTROLS);
      }
    }
    setIsLoading(false);
  }, []);

  const updateControl = (action: keyof ControlMapping, key: string) => {
    const newControls = { ...controls, [action]: key };
    setControls(newControls);
    localStorage.setItem('gameControls', JSON.stringify(newControls));
  };

  const resetToDefaults = () => {
    setControls(DEFAULT_CONTROLS);
    localStorage.setItem('gameControls', JSON.stringify(DEFAULT_CONTROLS));
  };

  return {
    controls,
    updateControl,
    resetToDefaults,
    isLoading,
    DEFAULT_CONTROLS,
  };
}
