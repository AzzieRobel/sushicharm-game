import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { Sushi } from '../utils/enums';

const BET_TIERS = [1, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 500];

type State = {
  isMobile: boolean;
  setIsMobile: (value: boolean) => void;
  modal: boolean;
  setModal: (isOpen: boolean) => void;
  coins: number;
  updateCoins: (amount: number) => void;
  sushi0: Sushi | '';
  setSushi0: (sushi: Sushi | '') => void;
  sushi1: Sushi | '';
  setSushi1: (sushi: Sushi | '') => void;
  sushi2: Sushi | '';
  setSushi2: (sushi: Sushi | '') => void;
  showBars: boolean;
  toggleBars: () => void;
  bet: number;
  appliedBet: number;
  updateBet: (direction: number) => void;
  validateBet: () => void;
  win: number;
  setWin: (amount: number) => void;
  spins: number;
  addSpin: () => void;
  startTime: number;
  endTime: number;
  phase: 'idle' | 'spinning';
  start: (betAtLaunch: number) => void;
  end: () => void;
  firstTime: boolean;
  setFirstTime: (isFirstTime: boolean) => void;
};

const useGame = create<State>()(
  subscribeWithSelector((set) => ({
    isMobile: window.innerWidth < 768,
    setIsMobile: (value: boolean) => set(() => ({ isMobile: value })),
    modal: false,
    setModal: (isOpen: boolean) => set({ modal: isOpen }),
    coins: 1000,
    updateCoins: (amount: number) => {
      set((state) => ({ coins: state.coins + amount }));
    },
    sushi0: '',
    setSushi0: (sushi: Sushi | '') => set({ sushi0: sushi }),
    sushi1: '',
    setSushi1: (sushi: Sushi | '') => set({ sushi1: sushi }),
    sushi2: '',
    setSushi2: (sushi: Sushi | '') => set({ sushi2: sushi }),
    showBars: false,
    toggleBars: () => set((state) => ({ showBars: !state.showBars })),
    bet: 1,
    appliedBet: 1,
    updateBet: (direction: number) => {
      set((state) => {
        const currentIndex = BET_TIERS.indexOf(state.bet);
        const nextIndex = currentIndex + direction;
        if (nextIndex < 0 || nextIndex >= BET_TIERS.length) return {};
        const newBet = BET_TIERS[nextIndex];
        if (newBet > state.coins && direction > 0) return {};
        return { bet: newBet };
      });
    },
    validateBet: () => {
      set((state) => {
        if (state.bet > state.coins) {
          const affordableTiers = BET_TIERS.filter((t) => t <= state.coins);
          const currentBet =
            affordableTiers.length > 0
              ? affordableTiers[affordableTiers.length - 1]
              : BET_TIERS[0];
          return { bet: currentBet };
        }
        return {};
      });
    },
    win: 0,
    setWin: (amount: number) => set({ win: amount }),
    spins: 0,
    addSpin: () => set((state) => ({ spins: state.spins + 1 })),
    startTime: 0,
    endTime: 0,
    phase: 'idle',
    start: (betAtLaunch: number) => {
      set((state) => {
        if (state.phase === 'idle') {
          return {
            phase: 'spinning',
            startTime: Date.now(),
            appliedBet: betAtLaunch,
          };
        }
        return {};
      });
    },
    end: () => {
      set((state) => {
        if (state.phase === 'spinning') {
          return { phase: 'idle', endTime: Date.now() };
        }
        return {};
      });
    },
    firstTime: true,
    setFirstTime: (isFirstTime: boolean) => set({ firstTime: isFirstTime }),
  })),
);

export default useGame;
