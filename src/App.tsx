import { Canvas } from '@react-three/fiber';
import GameInterface from './ui';
import Game from './components/Game';
import useGame from './hooks/useGame';

const App = () => {
  const { isMobile } = useGame((state) => state);

  return (
    <>
      <GameInterface />
      <div id="overlay"></div>
      <Canvas
        camera={{ fov: 75, position: [0, 0, isMobile ? 40 : 30] }}
        gl={{ alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Game />
      </Canvas>
    </>
  );
};

export default App;
