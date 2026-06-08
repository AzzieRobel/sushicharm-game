import useGame from '../hooks/useGame';
import HelpModal from './helpModal/HelpModal';
import HelpButton from './helpButton/HelpButton';
import useAnimatedNumber from '../hooks/useAnimatedNumber';
import './style.css';

const GameInterface = () => {
  const { modal, coins, win, bet, phase, updateBet } = useGame(
    (state) => state,
  );
  const animatedCoins = useAnimatedNumber(coins);
  return (
    <>
      <HelpButton />
      {modal && <HelpModal />}

      <div id="logo-section">
        <img className="logo" src="./images/logo.png" alt="" />
      </div>

      <div className="interface">
        <div className="coins-section">
          <div className="coins-number">{animatedCoins}</div>
          <img className="coins-image" src="./images/coin.png" />
        </div>

        <div className="bet-section">
          <div className="bet-label">BET</div>
          <div className="bet-amount">{bet}</div>
          <div id="bet-controls" className={phase === 'idle' ? '' : 'hidden'}>
            <div
              id="increase-bet"
              className="bet-control"
              onClick={() => updateBet(1)}
            >
              +
            </div>
            <div
              id="decrease-bet"
              className="bet-control"
              onClick={() => updateBet(-1)}
            >
              -
            </div>
          </div>
        </div>

        <div className="win-section">
          <div className="win-label">WIN </div>
          <div className="win-amount">{win}</div>
        </div>
      </div>
    </>
  );
};

export default GameInterface;