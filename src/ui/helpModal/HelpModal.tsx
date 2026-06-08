import useGame from '../../hooks/useGame';
import './style.css';

const HelpModal = () => {
  const { setModal, showBars, toggleBars } = useGame((state) => state);

  return (
    <div className="modal" onClick={() => setModal(false)}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-main">
          <div className="modal-text">
            Click on the SPIN button or press SPACE to spin.
          </div>
          <div className="modal-text">
            Sushi Charm only considers it a match if the sushi appear
            consecutively from left to right
          </div>
          <div className="modal-text">Click and drag to rotate the 3D view</div>
          <div id="paytable">
            <div className="modal-text">
              <img className="modal-image" src="./images/ebi.png" />
              <img className="modal-image" src="./images/ebi.png" />
              <img className="modal-image" src="./images/ebi.png" />
              <span> Pay 50 </span>
              <img className="modal-image" src="./images/coin.png" />
            </div>
            <div className="modal-text">
              <img className="modal-image" src="./images/maguro.png" />
              <img className="modal-image" src="./images/maguro.png" />
              <img className="modal-image" src="./images/maguro.png" />
              <span> Pay 20 </span>
              <img className="modal-image" src="./images/coin.png" />
            </div>
            <div className="modal-text">
              <img className="modal-image" src="./images/sake.png" />
              <img className="modal-image" src="./images/sake.png" />
              <img className="modal-image" src="./images/sake.png" />
              <span> Pay 15 </span>
              <img className="modal-image" src="./images/coin.png" />
            </div>
            <div className="modal-text">
              <img className="modal-image" src="./images/maki.png" />
              <img className="modal-image" src="./images/maki.png" />
              <img className="modal-image" src="./images/maki.png" />
              <span> Pay 5 </span>
              <img className="modal-image" src="./images/coin.png" />
            </div>
            <div className="modal-text">
              <img className="modal-image" src="./images/ebi.png" />
              <img className="modal-image" src="./images/ebi.png" />
              <span> Pay 40 </span>
              <img className="modal-image" src="./images/coin.png" />
            </div>
            <div className="modal-text">
              <img className="modal-image" src="./images/maguro.png" />
              <img className="modal-image" src="./images/maguro.png" />
              <span> Pay 10 </span>
              <img className="modal-image" src="./images/coin.png" />
            </div>
            <div className="modal-text">
              <img className="modal-image" src="./images/sake.png" />
              <img className="modal-image" src="./images/sake.png" />
              <span> Pay 5 </span>
              <img className="modal-image" src="./images/coin.png" />
            </div>
          </div>

          <button onClick={toggleBars}>
            {showBars ? 'Hide' : 'Show'} Bars
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;
