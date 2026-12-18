var CGameSingle = function(oData){

    CGameBase.call(this, oData);
    
    this._init();
    
};

CGameSingle.prototype = Object.create(CGameBase.prototype);

CGameSingle.prototype._init = function(){
    CGameBase.prototype._init();
    this._startGame();
};

CGameSingle.prototype._startGame = function(){
    this._oInterface.configureInfoPanel(true);
    
    this._setBoard();  
    this._initBoard();        
    this.setPieceDepth();

    new CMovesController(this._aCell);
    new CMovesControllerFaster(this._aCell);
    new CBoardStateController();

    this._oInterface.activePlayer(this._iCurPlayer);

    this._oAI = new CAI();
};

CGameSingle.prototype._setBoard = function(){
    var iLength = BOARD_LENGTH;
    var iNumCell = NUM_CELL;
    var iGridStart = -iLength/2;
    var iCellLength = CELL_LENGTH;
    var iCellStartPos = iGridStart + iCellLength/2;

    //Init Cell Position
    this._aCell = new Array();
    for(var i=0; i<iNumCell; i++){
        this._aCell[i] = new Array();
        for(var j=0; j<iNumCell; j++){                
            var iX = iCellStartPos +j*iCellLength;
            var iY = iCellStartPos +i*iCellLength;
            this._aCell[i][j] = new CCell(iX, iY, null, i, j, this._oBoardContainer, this._oPiecesContainer, this._oKnightContainer);
        }
    }
};

CGameSingle.prototype._movePiece = function(iRow, iCol){
    var oDestinationCell = this._aCell[iRow][iCol];
    this._oCellActive.move(oDestinationCell);

    if(oDestinationCell.getColor() !== null){
        oDestinationCell.eatUp();
    };
};

CGameSingle.prototype.onFinishMove = function(){
    this.setPieceDepth();

    ///////// CHECK IF A PAWN IS IN PROMOTION
    var oPawnPos = s_oBoardStateController.checkPromotion(this._aCell);

    if(oPawnPos === null){
        this.changeTurn();
    } else {
        /////SHOW PROMO PANEL;
        if(s_iGameType === MODE_HUMAN){
            new CPromoPanel(this._iCurPlayer, oPawnPos);
        } else {
            if(this._iCurPlayer === BLACK){
                this.changePiece(QUEEN, oPawnPos);
                this.changeTurn();
            } else {
                new CPromoPanel(this._iCurPlayer, oPawnPos);
            }
        }
    }
};

CGameSingle.prototype.changeTurn = function(){
    if(this._oMessage !== null){
        this._oMessage.removeAnimated();
    }
    this._bCheck = false;
    this._iPlayerState = PLAYER_STATE_WAIT;

    if(this._iCurPlayer === WHITE){
        this._iCurPlayer = BLACK;

        var bEndGame = this.checkGameState();

        if(s_iGameType === MODE_COMPUTER){
            this._playAI(bEndGame);
        }

    } else {
        this._iCurPlayer = WHITE;

        this.checkGameState();
    }

    this._oInterface.activePlayer(this._iCurPlayer);
};

CGameSingle.prototype.onExitPromoPanel = function(){
    this.changeTurn();
};

CGameSingle.prototype.unload = function(){
    this._bStartGame = false;

    this._oInterface.unload();
    if(this._oEndPanel !== null){
        this._oEndPanel.unload();
    }

    createjs.Tween.removeAllTweens();
    s_oStage.removeAllChildren();
};

CGameSingle.prototype.onExit = function(){
    $(s_oMain).trigger("end_session");
    $(s_oMain).trigger("show_interlevel_ad");

    s_oGame.unload();
    s_oMain.gotoMenu();
    
    s_oCrazyApiManager.showMidAds();
    s_oCrazyApiManager.addEventListener(ON_ADS_STARTED, function(){
        s_oMain.stopUpdate();
    }, this);
    s_oCrazyApiManager.addEventListener(ON_ADS_FINISHED, function(){
        s_oMain.startUpdate();
        s_oCrazyApiManager.hideLoadingPanel();
        
        s_oMain.gotoMenu();
    }, this);
    s_oCrazyApiManager.addEventListener(ON_ADS_ERROR, function(){
        s_oMain.startUpdate();
        
        setTimeout(function(){
            s_oCrazyApiManager.hideLoadingPanel();

            s_oMain.gotoMenu();
        },1000);
    }, this);
};

CGameSingle.prototype.setEndPanel = function(iWinner){  
    this._oEndPanel = new CEndPanel(s_oSpriteLibrary.getSprite('msg_box'));
    this._oEndPanel.setRestartBut(s_oGame.restartGame, s_oGame);
    this._oEndPanel.setCheckBut(s_oGame.checkBoard, s_oGame);
    this._oEndPanel.setHomeBut(s_oGame.onExit, s_oGame);

    if(iWinner === WHITE && s_iGameType === MODE_COMPUTER){
        s_oCrazyApiManager.setHappyTime();
    }

    setTimeout(function(){
        s_oGame._oEndPanel.show(iWinner, s_oGame._iBlackTime, s_oGame._iWhiteTime, s_oGame._iBlackScore, s_oGame._iWhiteScore);
        s_oGame._oInterface.setInfoVisible(false);
    }, 1000);
};