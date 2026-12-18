var CGameSingleWithBot = function(oData){

    CGameSingle.call(this, oData);

};

CGameSingleWithBot.prototype = Object.create(CGameSingle.prototype);

CGameSingleWithBot.prototype._startGame = function(){
    this._oInterface.configureInfoPanel(true);
    
    this._setBoard();  
    this._initBoard();        
    this.setPieceDepth();

    new CMovesController(this._aCell);
    new CMovesControllerFaster(this._aCell);
    new CBoardStateController();

    this._oInterface.activePlayer(this._iCurPlayer);

    this._oAI = new CAI();
    
    s_oInterface.setPlayersInfo(s_oNetworkManager.getPlayerNickname(), s_oNetworkManager.getBotName());
};

CGameSingleWithBot.prototype._playAI = function(bEndGame){
    if(!bEndGame){

        s_oGame._oThinking.show();
        var iNewMin = MIN_AI_THINKING +1000;
        var iNewMax = MAX_AI_THINKING + 1000;
        var iTimeThink = iNewMin + Math.random()*(iNewMax - iNewMin);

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

CGameSingleWithBot.prototype.setEndPanel = function(iWinner){  

    this._oEndPanel = new CEndPanel(s_oSpriteLibrary.getSprite('msg_box'));
    s_oGame._oEndPanel.show(iWinner, s_oGame._iBlackTime, s_oGame._iWhiteTime, s_oGame._iBlackScore, s_oGame._iWhiteScore);
    s_oGame._oInterface.setInfoVisible(false);
    
    this._oEndPanel.setRestartBut(s_oGame._onConfirmRematch, s_oGame);
    this._oEndPanel.setCheckBut(s_oGame.checkBoard, s_oGame);
    this._oEndPanel.setHomeBut(s_oGame.onExit, s_oGame);    
    
};

CGameSingleWithBot.prototype._onConfirmRematch = function(){   
    this._oEndPanel.unload();
    
    this._oEndPanel = new CMsgBox(TEXT_WAIT_OPPONENT);

    var iTime = randomFloatBetween(200, 2000);
    
    //////DECIDE IF BOT WANT REMATCH GAME. IT SETS THAT ACCEPT MORE FREQUENTLY THEN REFUSE
    var bRematchAcceptedFromBot = Math.random() > 0.33 ? true : false;
    
    //////SIMULATE THINKING
    if(bRematchAcceptedFromBot){
        if(Math.random()> 0.4){
            setTimeout(function(){
                s_oGame._rematch();
            }, iTime);
        } else {
            s_oGame._rematch();
        }
    }else {
        if(Math.random()> 0.4){
            setTimeout(function(){
                s_oGame.onBotRefuseRematch();
            }, iTime);
        } else {
            s_oGame.onBotRefuseRematch();
        }
    }
};

CGameSingleWithBot.prototype.onBotRefuseRematch = function(){ 
    this._oEndPanel.unload();
    
    this._oEndPanel = new CMsgBox(TEXT_OPPONENT_LEFT);
    this._oEndPanel.addButton(s_oSpriteLibrary.getSprite('but_yes'), ON_MOUSE_UP, this.onExit, this);
};

CGameSingleWithBot.prototype._rematch = function(){ 
    s_oGame.restartGame();
};