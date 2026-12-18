function CCreditsPanel(){
    
    var _oBg;
    var _oButLogo;
    var _oButExit;
    var _oMsgText;
    var _oFade;
    var _oListener;
    var _oHitArea;
    
    var _oLink;
    
    var _pStartPosExit;
    
    var _oContainer;
    
    this._init = function(){
        _oFade = new createjs.Shape();
        _oFade.graphics.beginFill("black").drawRect(/*-CANVAS_WIDTH/2,-CANVAS_HEIGHT/2*/0,0,CANVAS_WIDTH,CANVAS_HEIGHT);
        _oFade.alpha = 0;
        s_oStage.addChild(_oFade);
        new createjs.Tween.get(_oFade).to({alpha:0.7},500);
        
        var oSpriteMsgBox = s_oSpriteLibrary.getSprite('msg_box');
        _oContainer = new createjs.Container();
        _oContainer.x = CANVAS_WIDTH/2;
        _oContainer.y = CANVAS_HEIGHT + oSpriteMsgBox.height/2; 
        s_oStage.addChild(_oContainer);

        
        _oBg = createBitmap(oSpriteMsgBox);
        _oBg.regX = oSpriteMsgBox.width/2;
        _oBg.regY = oSpriteMsgBox.height/2;
        //_oBg.y = CANVAS_HEIGHT/2;
        _oContainer.addChild(_oBg);
        
        _oHitArea = new createjs.Shape();
        _oHitArea.graphics.beginFill("#0f0f0f").drawRect(-CANVAS_WIDTH/2,-CANVAS_HEIGHT/2, CANVAS_WIDTH, CANVAS_HEIGHT);
        _oHitArea.alpha = 0.01;
        _oListener = _oHitArea.on("click", function(){});
        _oContainer.addChild(_oHitArea);
                
        var oSprite = s_oSpriteLibrary.getSprite('but_exit');
        _pStartPosExit = {x: 1000 -CANVAS_WIDTH/2, y: 610 -CANVAS_HEIGHT/2};
        _oButExit = new CGfxButton(_pStartPosExit.x, _pStartPosExit.y, oSprite, _oContainer);
        _oButExit.addEventListener(ON_MOUSE_UP, this.unload, this);

        var oDeveloped = new createjs.Text(TEXT_DEVELOPED,"30px "+PRIMARY_FONT, "#ffffff");
        oDeveloped.y = -oSprite.height/2 -180;
        oDeveloped.textAlign = "center";
        oDeveloped.textBaseline = "middle";
        oDeveloped.lineWidth = 300;
        _oContainer.addChild(oDeveloped);

        var oSprite = s_oSpriteLibrary.getSprite('logo_ctl');
        var oLogoCTL = createBitmap(oSprite);
        //oLogoCTL.on("click",this._onLogoButRelease);
        oLogoCTL.regX = oSprite.width/2;
        oLogoCTL.regY = oSprite.height/2;
        oLogoCTL.y = -120;
        _oContainer.addChild(oLogoCTL);
        

        var oBrought = new createjs.Text(TEXT_BROUGHT,"30px "+PRIMARY_FONT, "#ffffff");
        oBrought.y = 30;
        oBrought.textAlign = "center";
        oBrought.textBaseline = "middle";
        oBrought.lineWidth = 500;
        _oContainer.addChild(oBrought);
        
        var oSprite = s_oSpriteLibrary.getSprite('cg_logo');
        var oLogoCG = createBitmap(oSprite);
        //oLogoCG.on("click",this._onLogoButRelease);
        oLogoCG.regX = oSprite.width/2;
        oLogoCG.regY = oSprite.height/2;
        oLogoCG.y = 120;
        _oContainer.addChild(oLogoCG);
        
	new createjs.Tween.get(_oContainer).to({y:CANVAS_HEIGHT/2},1000, createjs.Ease.backOut);	
    };
    
    this.unload = function(){
        _oHitArea.off("click", _oListener);
        
        _oButExit.unload(); 
        _oButExit = null;
        
        s_oStage.removeChild(_oFade);
        s_oStage.removeChild(_oContainer);
    };
    
    this._onLogoButRelease = function(){
        window.open("http://www.codethislab.com/index.php?&l=en","_blank");
    };
    
    this._init();
    
    
};


