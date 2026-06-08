import {
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useState,
  useCallback,
} from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useGame from '../hooks/useGame';
import segmentToSushi from '../utils/segmentToSushi';
import { calculateWin } from '../utils/calculateWin';
import { WHEEL_SEGMENT } from '../utils/constants';
import Reel from './Reel';
import Button from './Button';

interface ReelGroup extends THREE.Group {
  reelSegment?: number;
  reelSpinUntil?: number;
  reelStopSegment?: number;
  isSnapping?: boolean;
  targetRotationX?: number;
}

interface SlotMachineProps {
  value: (0 | 1 | 2 | 3 | 4 | 5 | 6 | 7)[];
}

const SlotMachine = forwardRef(({ value }: SlotMachineProps, ref) => {
  const {
    sushi0,
    sushi1,
    sushi2,
    setSushi0,
    setSushi1,
    setSushi2,
    setWin,
    phase,
    start,
    end,
    addSpin,
    appliedBet,
    updateCoins,
    validateBet,
  } = useGame((state) => state);

  const reelRefs = [
    useRef<ReelGroup>(null),
    useRef<ReelGroup>(null),
    useRef<ReelGroup>(null),
  ];

  const [, setStoppedReels] = useState(0);

  useEffect(() => {
    if (phase === 'idle' && sushi0 !== '' && sushi1 !== '' && sushi2 !== '') {
      const coinsWon = calculateWin(sushi0, sushi1, sushi2) * appliedBet;
      setWin(coinsWon);
      updateCoins(coinsWon);
      validateBet();
    }
  }, [
    phase,
    sushi0,
    sushi1,
    sushi2,
    appliedBet,
    setWin,
    updateCoins,
    validateBet,
  ]);

  const handleSpinAction = useCallback(() => {
    const currentState = useGame.getState();

    if (
      currentState.phase === 'spinning' ||
      currentState.coins < currentState.bet
    ) {
      return;
    }

    const currentBetAmount = currentState.bet;

    start(currentBetAmount);
    updateCoins(-currentBetAmount);
    addSpin();

    setWin(0);
    setStoppedReels(0);
    setSushi0('');
    setSushi1('');
    setSushi2('');

    const min = 10;
    const max = 35;
    const getRandomStopSegment = () =>
      Math.floor(Math.random() * (max - min + 1)) + min;

    for (let i = 0; i < 3; i++) {
      const reel = reelRefs[i].current;
      if (reel) {
        reel.rotation.x = 0;
        reel.reelSegment = 0;
        const stopSegment = getRandomStopSegment();
        reel.reelSpinUntil = stopSegment;
        reel.targetRotationX = stopSegment * WHEEL_SEGMENT;
        reel.isSnapping = false;
      }
    }
  }, [updateCoins, addSpin, setWin, start, setSushi0, setSushi1, setSushi2]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault();
        handleSpinAction();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleSpinAction]);

  useFrame(() => {
    for (let i = 0; i < reelRefs.length; i++) {
      const reel = reelRefs[i].current;
      if (
        !reel ||
        reel.reelSpinUntil === undefined ||
        reel.targetRotationX === undefined
      )
        continue;

      const rotationSpeed = 0.1;

      if (!reel.isSnapping) {
        if (reel.rotation.x < reel.targetRotationX - rotationSpeed) {
          reel.rotation.x += rotationSpeed;
          reel.reelSegment = Math.floor(reel.rotation.x / WHEEL_SEGMENT);
        } else {
          reel.isSnapping = true;
        }
      }

      if (reel.isSnapping) {
        reel.rotation.x = THREE.MathUtils.lerp(
          reel.rotation.x,
          reel.targetRotationX,
          0.2,
        );
        if (Math.abs(reel.rotation.x - reel.targetRotationX) < 0.01) {
          reel.rotation.x = reel.targetRotationX;
          const sushi = segmentToSushi(i, reel.reelSpinUntil);
          if (sushi) {
            if (i === 0) setSushi0(sushi);
            if (i === 1) setSushi1(sushi);
            if (i === 2) setSushi2(sushi);
          }
          reel.reelSpinUntil = undefined;
          reel.isSnapping = false;
          setStoppedReels((prev) => {
            const newStopped = prev + 1;
            if (newStopped === 3) {
              setTimeout(() => end(), 1000);
            }
            return newStopped;
          });
        }
      }
    }
  });

  useImperativeHandle(ref, () => ({ reelRefs }));

  const [buttonZ, setButtonZ] = useState(0);
  const [buttonY, setButtonY] = useState(-13);

  return (
    <>
      <Reel
        ref={reelRefs[0]}
        value={value[0]}
        map={0}
        position={[-7, 0, 0]}
        rotation={[0, 0, 0]}
        scale={[10, 10, 10]}
        reelSegment={1}
      />
      <Reel
        ref={reelRefs[1]}
        value={value[1]}
        map={1}
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
        scale={[10, 10, 10]}
        reelSegment={1}
      />
      <Reel
        ref={reelRefs[2]}
        value={value[2]}
        map={2}
        position={[7, 0, 0]}
        rotation={[0, 0, 0]}
        scale={[10, 10, 10]}
        reelSegment={1}
      />
      <Button
        scale={[0.055, 0.045, 0.045]}
        position={[0, buttonY, buttonZ]}
        rotation={[-Math.PI / 8, 0, 0]}
        onClick={(e) => {
          if (e.target instanceof HTMLElement) e.target.blur();
          handleSpinAction();
        }}
        onPointerDown={() => {
          setButtonZ(-1);
          setButtonY(-13.5);
        }}
        onPointerUp={() => {
          setButtonZ(0);
          setButtonY(-13);
        }}
      />
    </>
  );
});

export default SlotMachine;
