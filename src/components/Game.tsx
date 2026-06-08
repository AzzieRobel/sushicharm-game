import { useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from '@react-three/drei';
import Lights from './Lights';
import SlotMachine from './SlotMachine';
import Bars from './Bars';
import useGame from '../hooks/useGame';

const Game = () => {
  const { showBars } = useGame((state) => state);

  const slotMachineRef = useRef<THREE.Group | null>(null);

  return (
    <>
      <OrbitControls />
      <Lights />
      {showBars && <Bars />}
      <SlotMachine ref={slotMachineRef} value={[1, 2, 3]} />
    </>
  );
};

export default Game;
