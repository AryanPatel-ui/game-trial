import GameMenu from '@/components/Game/GameMenu';

export const metadata = {
  title: 'Combat Arena - Pixel Fighter',
  description: 'A retro pixel-art 1v1 combat game. Fight against the computer AI with melee and projectile attacks!',
};

export default function Home() {
  return <GameMenu />;
}
