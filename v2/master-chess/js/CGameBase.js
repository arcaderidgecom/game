var CGameBase = function(oData){
    this._bStartGame;
    this._bCheck;
    
    this._iPlayerState;
    this._iCurPlayer;
    this._iBlackTime;
    this._iWhiteTime;
    this._iBlackScore;
    this._iWhiteScore;
    this._iHistoryID;

    this._aCell;

    this._oInterface;
    this._oEndPanel = null;
    this._oBoardContainer;
    this._oInfoPanelContainer;
    this._oPiecesContainer;
    this._oKnightContainer;
    this._oMessage;
    this._oThinking;
    this._oBoard;
    this._oCellActive;
    this._oAI;
    
    SHOW_SCORE = oData.show_score;
    START_SCORE = oData.start_score;
    SCORE_DECREASE_PER_SECOND = oData.score_decrease_per_second;
    
};

CGameBase.prototype._init = function(){

    this._reset();
    
    this._oCellActive = null;
    this._oMessage = null;

    var oBg = createBitmap(s_oSpriteLibrary.getSprite('bg_game'));
    s_oStage.addChild(oBg); //Draws on canvas

    var iScale = 1.2;

    this._oBoardContainer = new createjs.Container();
    this._oBoardContainer.x = CANVAS_WIDTH/2;
    this._oBoardContainer.y = CANVAS_HEIGHT/2;
    this._oBoardContainer.scaleX = this._oBoardContainer.scaleY = iScale;
    s_oStage.addChild(this._oBoardContainer);

    this._oInfoPanelContainer = new createjs.Container();
    s_oStage.addChild(this._oInfoPanelContainer);

    this._oPiecesContainer = new createjs.Container();
    this._oPiecesContainer.x = CANVAS_WIDTH/2;
    this._oPiecesContainer.y = CANVAS_HEIGHT/2;
    this._oPiecesContainer.scaleX = this._oPiecesContainer.scaleY = iScale;
    s_oStage.addChild(this._oPiecesContainer);

    this._oKnightContainer = new createjs.Container();
    this._oKnightContainer.x = CANVAS_WIDTH/2;
    this._oKnightContainer.y = CANVAS_HEIGHT/2;
    this._oKnightContainer.scaleX = this._oKnightContainer.scaleY = iScale;
    s_oStage.addChild(this._oKnightContainer);

    this._oInterface = new CInterface(this._oInfoPanelContainer);    

    var oSprite = s_oSpriteLibrary.getSprite('board8');
    this._oBoard = new createBitmap(oSprite);
    this._oBoard.regX = oSprite.width/2;
    this._oBoard.regY = oSprite.height/2;
    this._oBoardContainer.addChild(this._oBoard);
    
    this._oThinking = new CThinking();
    
    s_oCrazyApiManager.setGamePlayStart(true);
};

CGameBase.prototype._reset = function(){
    this._bStartGame = true;
    this._bCheck = false;

    this._iPlayerState = PLAYER_STATE_WAIT;
    this._iCurPlayer = WHITE;
    this._iHistoryID = 0;
    this._iBlackTime = 0;
    this._iWhiteTime = 0;
    this._iBlackScore = START_SCORE;
    this._iWhiteScore = START_SCORE;
};

CGameBase.prototype._initBoard = function(){   
    for(var i=0; i<NUM_CELL; i++){
        this._aCell[1][i].createPiece(this._iHistoryID, BLACK,PAWN);
    };
    for(var i=0; i<NUM_CELL; i++){
        this._aCell[6][i].createPiece(this._iHistoryID, WHITE,PAWN);
    };
    this._aCell[0][0].createPiece(this._iHistoryID, BLACK,ROOK);
    this._aCell[0][7].createPiece(this._iHistoryID, BLACK,ROOK);
    this._aCell[7][0].createPiece(this._iHistoryID, WHITE,ROOK);
    this._aCell[7][7].createPiece(this._iHistoryID, WHITE,ROOK);

    this._aCell[0][1].createPiece(this._iHistoryID, BLACK,KNIGHT);
    this._aCell[0][6].createPiece(this._iHistoryID, BLACK,KNIGHT);
    this._aCell[7][1].createPiece(this._iHistoryID, WHITE,KNIGHT);
    this._aCell[7][6].createPiece(this._iHistoryID, WHITE,KNIGHT);

    this._aCell[0][2].createPiece(this._iHistoryID, BLACK,BISHOP);
    this._aCell[0][5].createPiece(this._iHistoryID, BLACK,BISHOP);
    this._aCell[7][2].createPiece(this._iHistoryID, WHITE,BISHOP);
    this._aCell[7][5].createPiece(this._iHistoryID, WHITE,BISHOP);

    this._aCell[0][3].createPiece(this._iHistoryID, BLACK,QUEEN);
    this._aCell[0][4].createPiece(this._iHistoryID, BLACK,KING);
    this._aCell[7][3].createPiece(this._iHistoryID, WHITE,QUEEN);
    this._aCell[7][4].createPiece(this._iHistoryID, WHITE,KING);
};



CGameBase.prototype._playAI = function(bEndGame){
    if(!bEndGame){

        s_oGame._oThinking.show();
        var iTimeThink = MIN_AI_THINKING + Math.random()*(MAX_AI_THINKING - MIN_AI_THINKING);

        var oMove = this._oAI.getMove();

        if(oMove !== null){
            setTimeout(function(){
                s_oGame._oThinking.hide();
                s_oGame.cellClicked(oMove.sourcerow, oMove.sourcecol);
                s_oGame.cellClicked(oMove.destrow, oMove.destcol);
            }, iTimeThink);
        }
    }
};

CGameBase.prototype.cellClicked = function(iRow, iCol){
//this.gameOver(WHITE);
    switch(this._iPlayerState){
        case PLAYER_STATE_WAIT:{
                this._disableAllThreat();
                if(this._aCell[iRow][iCol].getColor() !== null && this._aCell[iRow][iCol].getColor() !== this._iCurPlayer){
                    return;
                }
                this._selectPiece(iRow, iCol);

                break;
        }
        case PLAYER_STATE_SELECTED:{
                if( this._oCellActive.getLogicPos().row === iRow &&  this._oCellActive.getLogicPos().col === iCol ){
                    //////// DESELECT PIECE
                    this._deselectPiece();
                } else if(this._aCell[iRow][iCol].getColor() === this._iCurPlayer) {
                    //////// SELECT ANOTHER PIECE
                    this._deselectPiece();
                    this._selectPiece(iRow, iCol);

                } else if(this._aCell[iRow][iCol].isHighlight()){
                    /////// MOVE OR EAT PIECE
                    this._checkLegalMove(iRow, iCol);

                } else {
                    //////// DESELECT PIECE
                    this._deselectPiece();
                }
                playSound("click",1,false);
                break;
        }
        case PLAYER_STATE_MOVING:{
                break;
        }
    }
};    

CGameBase.prototype._checkLegalMove = function(iRow, iCol){
    var aNextMovesBoard = s_oBoardStateController.copyBoard(this._aCell);
    s_oBoardStateController.moveCopiedPiece(aNextMovesBoard, this._oCellActive.getLogicPos().row, this._oCellActive.getLogicPos().col, iRow, iCol);

    var aThreatList = s_oBoardStateController.findAllChecks(this._iCurPlayer, aNextMovesBoard);

    if(aThreatList.length === 0){
        var iSpecialMoveType = s_oBoardStateController.getSpecialMoves(this._oCellActive.getLogicPos().row, this._oCellActive.getLogicPos().col, iRow, iCol, this._aCell);
        switch(iSpecialMoveType){
            case BOARD_SPECIAL_CASTLING_RIGHT:{
                    var oRightRook = this._aCell[this._oCellActive.getLogicPos().row][7];
                    var oDestinationCell = this._aCell[this._oCellActive.getLogicPos().row][5];

                    oRightRook.shift(oDestinationCell);
                    break;
            }
            case BOARD_SPECIAL_CASTLING_LEFT:{
                    var oLeftRook = this._aCell[this._oCellActive.getLogicPos().row][0];
                    var oDestinationCell = this._aCell[this._oCellActive.getLogicPos().row][3];

                    oLeftRook.shift(oDestinationCell);
                    break;
            }
            case BOARD_SPECIAL_ENPASSANT:{
                    var oPawnToPass = this._aCell[this._oCellActive.getLogicPos().row][iCol];

                    oPawnToPass.eatUp();
                    oPawnToPass.setPiece(null);
                    break;
            }
        }

        this._oCellActive.setActive(false);
        this._movePiece(iRow, iCol);
        this._deselectPiece();
        this._iPlayerState = PLAYER_STATE_MOVING;
    }else {
        this._disableAllThreat();
        for(var i=0; i<aThreatList.length; i++){
            this._aCell[aThreatList[i].getLogicPos().row][aThreatList[i].getLogicPos().col].threat(true);
        }
    }
};



CGameBase.prototype._selectPiece = function(iRow, iCol){
    this._oCellActive = this._aCell[iRow][iCol];
    this._oCellActive.setActive(true);
    var aMovesList = s_oMovesController.getMovesList(iRow, iCol, this._aCell);
    for(var i=0; i<aMovesList.length; i++){
        this._aCell[aMovesList[i].row][aMovesList[i].col].highlight(true);
    }
    this._iPlayerState = PLAYER_STATE_SELECTED;

    playSound("click",1,false);
};

CGameBase.prototype._deselectPiece = function(){
    s_oGame._disableAllHighlight();
    s_oGame._oCellActive.setActive(false);
    s_oGame._oCellActive = null;
    s_oGame._iPlayerState = PLAYER_STATE_WAIT;
};

CGameBase.prototype.checkGameState = function(){
    ////PREVIOUSLY FIND IF KING IS UNDER CHECK, WE NEED TO KNOW THAT BECAUSE
    ////CASTLING MOVES RULE NEED TO KNOW 
    this._bCheck = s_oBoardStateController.kingInCheck(this._iCurPlayer, this._aCell);
    
    var iCheckState =  s_oBoardStateController.getState(this._iCurPlayer, this._aCell);
    var bEndGame = false;

    switch(iCheckState){
        case BOARD_STATE_STALEMATE:{
                this.gameOver(DRAW);
                this._oMessage = new CMessage(this._iCurPlayer, TEXT_STALEMATE);
                bEndGame = true;
                break;
        }
        case BOARD_STATE_CHECK:{
                this._bCheck = true;
                var aThreatList = s_oBoardStateController.findAllChecks(this._iCurPlayer, this._aCell);
                for(var i=0; i<aThreatList.length; i++){
                    this._aCell[aThreatList[i].getLogicPos().row][aThreatList[i].getLogicPos().col].threat(true);
                }
                this._oMessage = new CMessage(this._iCurPlayer, TEXT_CHECK);
                break;
        }
        case BOARD_STATE_CHECKMATE:{
                var iWinner = s_oBoardStateController.getOtherOpponent(this._iCurPlayer);
                this._oMessage = new CMessage(this._iCurPlayer, TEXT_CHECKMATE);
                this.gameOver(iWinner);
                bEndGame = true;
                break;
        }
    }

    return bEndGame;
};        

CGameBase.prototype.setPieceDepth = function(){
    var aPiecesList = new Array();
    for(var i=0; i<this._oPiecesContainer.children.length; i++){
        var oPiece = this._oPiecesContainer.children[i];
        aPiecesList.push({height:oPiece.y, piece:oPiece});
    };
    aPiecesList.sort(this.compareHeight);

    var iCurDepth = 0;
    for(var i=0; i<this._oPiecesContainer.children.length; i++){
        this._oPiecesContainer.setChildIndex(aPiecesList[i].piece, iCurDepth++);
    }
};

CGameBase.prototype.compareHeight = function(a,b) {
    if (a.height < b.height)
       return -1;
    if (a.height > b.height)
      return 1;
    return 0;
};

CGameBase.prototype.getCells = function(){
    return this._aCell;
};

CGameBase.prototype.restartGame = function () {
    s_oGame._oEndPanel.unload();
    
    this._oCellActive = null;
    s_oGame._disableAllHighlight();
    
    this._reset();
    
    for(var i=0; i<NUM_CELL; i++){
        for(var j=0; j<NUM_CELL; j++){    
            this._aCell[i][j].removePiece();
        }   
    }
    
    this._initBoard();
    
    s_oGame._oInterface.resetInfo();
    
    s_oGame._oInterface.setInfoVisible(true);
    
    s_oGame._oInterface.activePlayer(this._iCurPlayer);
    
    if(this._oMessage){
        this._oMessage.unload();
    }
    
    s_oCrazyApiManager.setGamePlayStart(true);
   
};        

CGameBase.prototype.checkBoard = function () {
    s_oGame._oEndPanel.hide();
};

CGameBase.prototype.pauseGame = function(bVal){
    this._bStartGame = !bVal;
};



CGameBase.prototype._disableAllHighlight = function(){
    if(this._oCellActive !== null){
        this._oCellActive.setActive(false);
    }

    for(var i = 0; i < NUM_CELL; i++) {
        for(var j = 0; j < NUM_CELL; j++) {
            this._aCell[i][j].highlight(false);   
            this._aCell[i][j].threat(false);
        }
    }
};

CGameBase.prototype._disableAllThreat = function(){
    for(var i = 0; i < NUM_CELL; i++) {
        for(var j = 0; j < NUM_CELL; j++) {   
            this._aCell[i][j].threat(false);
        }
    }
};

CGameBase.prototype.setAllVisible = function(bVal){
    for(var i = 0; i < NUM_CELL; i++) {
        for(var j = 0; j < NUM_CELL; j++) {
            this._aCell[i][j].setVisible(bVal);   
        }
    }      
};

CGameBase.prototype.isCheck = function(){
    return this._bCheck;
};

CGameBase.prototype.changePiece = function(szPiece, oPawnPos){
    var oCell = this._aCell[oPawnPos.row][oPawnPos.col];
    oCell.changePiece(this._iCurPlayer, szPiece);
};

CGameBase.prototype.getNewHistoryID = function(){
    return ++this._iHistoryID;
};

CGameBase.prototype.getLastHistoryID = function(){
    return this._iHistoryID;
};

CGameBase.prototype._onExitHelp = function () {
     this._bStartGame = true;
};

CGameBase.prototype.gameOver = function(iWinner){  
    this._bStartGame = false;

    this._oThinking.hide();

    if(iWinner === WHITE){
        this._iBlackScore = 0;

    } else if(iWinner === BLACK) {
        this._iWhiteScore = 0;

    } else if(iWinner === DRAW){
        this._iBlackScore = 0;
        this._iWhiteScore = 0;
    }

    this.setEndPanel(iWinner);
    
    s_oCrazyApiManager.setGamePlayStart(false);
};

CGameBase.prototype.update = function(){
    if(this._bStartGame){
        if(this._oThinking !== null){
            this._oThinking.update();
        }

        this.setPieceDepth();

        if(this._iCurPlayer === WHITE){
            
            this._iWhiteTime += s_iTimeElaps;
            this._oInterface.refreshWhiteTime(this._iWhiteTime);

            this._iWhiteScore -= (SCORE_DECREASE_PER_SECOND * s_iTimeElaps)/1000;
            if(this._iWhiteScore < 0){
                this._iWhiteScore = 0;
            }
            this._oInterface.refreshWhiteScore(Math.floor(this._iWhiteScore));
        } else {
            this._iBlackTime += s_iTimeElaps;
            this._oInterface.refreshBlackTime(this._iBlackTime);

            this._iBlackScore -= (SCORE_DECREASE_PER_SECOND * s_iTimeElaps)/1000 ;
            if(this._iBlackScore < 0){
                this._iBlackScore = 0;
            }
            this._oInterface.refreshBlackScore(Math.floor(this._iBlackScore));

        }
    }

};
