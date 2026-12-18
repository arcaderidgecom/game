var CGameMulti = function(oData){

    this._oCurMoveToSend = null;
    this._oRemotePromoMove = null;

    CGameBase.call(this, oData);
    
    this._init();
    
};

CGameMulti.prototype = Object.create(CGameBase.prototype);

CGameMulti.prototype._init = function(){
    CGameBase.prototype._init();
    this._startGame();
};

CGameMulti.prototype._startGame = function(){
    this._oInterface.configureInfoPanel(s_oNetworkManager.isUserA());
    
    if(!s_oNetworkManager.isUserA()){
        this._oThinking.show();
        this._oBoard.rotation = 180;
        s_oInterface.setPlayersInfo(s_oNetworkManager.getEnemyNickname(), s_oNetworkManager.getPlayerNickname());
        
    } else {
        s_oInterface.setPlayersInfo(s_oNetworkManager.getPlayerNickname(), s_oNetworkManager.getEnemyNickname());
    }

    this._setBoard();   
    this._initBoard();        
    this.setPieceDepth();

    new CMovesController(this._aCell);
    new CMovesControllerFaster(this._aCell);
    new CBoardStateController();

    this._oInterface.activePlayer(this._iCurPlayer);
    
    
    
    s_oNetworkManager.addEventListener(ON_DISCONNECTION, this.playerDisconnectedFromGame);
    
};

CGameMulti.prototype._setBoard = function(){
    var iLength = BOARD_LENGTH;
    var iNumCell = NUM_CELL;
    var iGridStart = -iLength/2;
    var iCellLength = CELL_LENGTH;
    var iCellStartPos = iGridStart + iCellLength/2;

    this._aCell = new Array();


    //Init Cell Position
    if(s_oNetworkManager.isUserA()){    ////wHITE BOT SIDE
        for(var i=0; i<iNumCell; i++){
            this._aCell[i] = new Array();
            for(var j=0; j<iNumCell; j++){                
                var iX = iCellStartPos +j*iCellLength;
                var iY = iCellStartPos +i*iCellLength;
                this._aCell[i][j] = new CCell(iX, iY, null, i, j, this._oBoardContainer, this._oPiecesContainer, this._oKnightContainer);
            }
        }
    } else {                            ////wHITE TOP SIDE
        var iGridStart = iLength/2;
        var iCellStartPos = iGridStart - iCellLength/2;
        for(var i=0; i<iNumCell; i++){
            this._aCell[i] = new Array();
            for(var j=0; j<iNumCell; j++){                
                var iX = iCellStartPos -j*iCellLength;
                var iY = iCellStartPos -i*iCellLength;
                this._aCell[i][j] = new CCell(iX, iY, null, i, j, this._oBoardContainer, this._oPiecesContainer, this._oKnightContainer);
            }
        }
    }
};

CGameMulti.prototype.changeTurn = function(){
    if(this._oMessage !== null){
        this._oMessage.removeAnimated();
    }
    this._bCheck = false;
    this._iPlayerState = PLAYER_STATE_WAIT;

    this._oRemotePromoMove = null;
    this._oCurMoveToSend = null;

    if(this._iCurPlayer === WHITE){
        this._iCurPlayer = BLACK;
        
        if(s_oNetworkManager.isUserA()){
           this._oThinking.show();
        } else {
            this._oThinking.hide();
        }
        
    } else {
        this._iCurPlayer = WHITE;
        
        if(s_oNetworkManager.isUserA()){
           this._oThinking.hide();
        } else {
            this._oThinking.show();
        }
    }

    this._disableAllHighlight();

    this.checkGameState();

    this._oInterface.activePlayer(this._iCurPlayer);
};

CGameMulti.prototype._movePiece = function(iRow, iCol){
    var iCurCellType = this._oCellActive.getType();
    
    var oDestinationCell = this._aCell[iRow][iCol];
    
    this._oCurMoveToSend = {sourcerow: this._oCellActive.getLogicPos().row, sourcecol: this._oCellActive.getLogicPos().col, destrow: iRow, destcol: iCol};
    
    this._oCellActive.move(oDestinationCell);

    if(oDestinationCell.getColor() !== null){
        oDestinationCell.eatUp();
    };
    
    
    var bPromo = false;
    if( (iRow === 0 || iRow === 7) && iCurCellType === PAWN){
        bPromo = true;
    }
    if(!bPromo){
        var oJSONData = {};
        oJSONData[MSG_MOVE] = this._oCurMoveToSend;

        s_oNetworkManager.sendMsg(MSG_MOVE, JSON.stringify(oJSONData));
    }
    
};

CGameMulti.prototype.remoteMovePiece = function(oRemoteMove){
    var oCellSource = {row: oRemoteMove.sourcerow, col: oRemoteMove.sourcecol};
    var oCellDest = {row: oRemoteMove.destrow, col: oRemoteMove.destcol};
    if(oRemoteMove.promo_piece_type){
        this._oRemotePromoMove = {cell: oCellDest, type:oRemoteMove.promo_piece_type};
    }
    
    
    //////// DO SPECIAL MOVES
    var iSpecialMoveType = s_oBoardStateController.getSpecialMoves(oCellSource.row, oCellSource.col, oCellDest.row, oCellDest.col, this._aCell);
    switch(iSpecialMoveType){
        case BOARD_SPECIAL_CASTLING_RIGHT:{
                var oRightRook = this._aCell[oCellSource.row][7];
                var oDestinationCell = this._aCell[oCellSource.row][5];

                oRightRook.shift(oDestinationCell);
                break;
        }
        case BOARD_SPECIAL_CASTLING_LEFT:{
                var oLeftRook = this._aCell[oCellSource.row][0];
                var oDestinationCell = this._aCell[oCellSource.row][3];

                oLeftRook.shift(oDestinationCell);
                break;
        }
        case BOARD_SPECIAL_ENPASSANT:{
                var oPawnToPass = this._aCell[oCellSource.row][oCellDest.col];

                oPawnToPass.eatUp();
                oPawnToPass.setPiece(null);
                break;
        }
    }
    
    
    
    ////// MOVE PIECE NORMALLY
    var oDestinationCell = this._aCell[oCellDest.row][oCellDest.col];
    var oSourceCell = this._aCell[oCellSource.row][oCellSource.col];
    oSourceCell.move(oDestinationCell);

    if(oDestinationCell.getColor() !== null){
        oDestinationCell.eatUp();
    };
};

CGameMulti.prototype.onFinishMove = function(){
    //////ONENDMOVEMENTCB CHECKPIECEPROMO
    if(this._oRemotePromoMove !== null){
        this.changePiece(this._oRemotePromoMove.type, this._oRemotePromoMove.cell);
    }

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

CGameMulti.prototype.onExitPromoPanel = function(szPieceType){
    
    this._oCurMoveToSend.promo_piece_type = szPieceType;
    
    trace(this._oCurMoveToSend)
    
    var oJSONData = {};
    oJSONData[MSG_MOVE] = this._oCurMoveToSend;

    s_oNetworkManager.sendMsg(MSG_MOVE, JSON.stringify(oJSONData));
    
    this.changeTurn();
};

CGameMulti.prototype.unload = function(){
    this._bStartGame = false;

    this._oInterface.unload();
    if(this._oEndPanel !== null){
        this._oEndPanel.unload();
    }

    createjs.Tween.removeAllTweens();
    s_oStage.removeAllChildren();
    
    s_oNetworkManager.addEventListener(ON_DISCONNECTION, function(){});
};

CGameMulti.prototype.onExit = function(){
    $(s_oMain).trigger("end_session");
    $(s_oMain).trigger("show_interlevel_ad");

    s_oGame.unload();
    s_oMain.gotoMenu();
    
    s_oNetworkManager.disconnect();
    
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

CGameMulti.prototype.checkBoard = function(){ 
    
    var oClickPanel = new createjs.Shape();
    oClickPanel.graphics.beginFill("rgba(0,0,0,0.4)").drawRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    oClickPanel.on("click", s_oGame.returnToEndPanel, s_oGame, true, oClickPanel);
    s_oStage.addChild(oClickPanel);
    
    this._oEndPanel.hide();
};

CGameMulti.prototype.returnToEndPanel = function(evt, oClickPanel){ 
    s_oStage.removeChild(oClickPanel);
    this._oEndPanel.reShow();
};

CGameMulti.prototype.setEndPanel = function(iWinner){  
    var bWinnerUserA = false;
    if(iWinner === WHITE){
        if(s_oNetworkManager.isUserA()){
            bWinnerUserA = true;
        }
    } else{
        if(!s_oNetworkManager.isUserA()){
            bWinnerUserA = true;
        }
    }
    
    if(iWinner === WHITE && s_oNetworkManager.isUserA()){
        s_oCrazyApiManager.setHappyTime();
    }
    
    if(iWinner === BLACK && !s_oNetworkManager.isUserA()){
        s_oCrazyApiManager.setHappyTime();
    }
    
    s_oNetworkManager.sendMsg(MSG_END_MATCH, bWinnerUserA);
    
    this._oEndPanel = new CEndPanel(s_oSpriteLibrary.getSprite('msg_box'));
    s_oGame._oEndPanel.show(iWinner, s_oGame._iBlackTime, s_oGame._iWhiteTime, s_oGame._iBlackScore, s_oGame._iWhiteScore);
    s_oGame._oInterface.setInfoVisible(false);
        
    
};

CGameMulti.prototype.showRematchQuestion = function(){ 
    this._oEndPanel.setRestartBut(s_oGame._onConfirmRematch, s_oGame);
    this._oEndPanel.setCheckBut(s_oGame.checkBoard, s_oGame);
    this._oEndPanel.setHomeBut(s_oGame.onExit, s_oGame);
};

CGameMulti.prototype._onConfirmRematch = function(){ 
    this._oEndPanel.unload();
    
    this._oEndPanel = new CMsgBox(TEXT_WAIT_OPPONENT);
    
    s_oNetworkManager.sendMsg(MSG_ACCEPT_REMATCH, "");    
};

CGameMulti.prototype.onOpponentRefuseRematch = function(){ 
    this._oEndPanel.unload();
    
    this._oEndPanel = new CMsgBox(TEXT_OPPONENT_LEFT);
    this._oEndPanel.addButton(s_oSpriteLibrary.getSprite('but_home'), ON_MOUSE_UP, this.onExit, this);
    this._oEndPanel.addButton(s_oSpriteLibrary.getSprite('but_show'), ON_MOUSE_UP, this.checkBoard, this);
};



CGameMulti.prototype.onOpponentAcceptRematch = function(){ 
    if(!s_oNetworkManager.isUserA()){
        this._oThinking.show();
    }
    
    s_oGame.restartGame();
};

CGameMulti.prototype.playerDisconnectedFromGame = function(){
    if(this._oEndPanel){
        this._oEndPanel.unload();
    }

    this._oEndPanel = new CMsgBox(TEXT_OPPONENT_LEFT);
    this._oEndPanel.addButton(s_oSpriteLibrary.getSprite('but_yes'), ON_MOUSE_UP, this.onExit, this);
    
    s_oNetworkManager.sendMsg(MSG_DISCONNECTION, "");
};

CGameMulti.prototype.opponentLeftTheGame = function(){
    this._oEndPanel = new CMsgBox(TEXT_OPPONENT_LEFT);
    this._oEndPanel.addButton(s_oSpriteLibrary.getSprite('but_yes'), ON_MOUSE_UP, this.onExit, this);

    if(s_oNetworkManager.isUserA()){
        this._oEndPanel.setExplMsg(TEXT_WINS.format(WHITE));
    } else {
        this._oEndPanel.setExplMsg(TEXT_WINS.format(BLACK));
    }
};