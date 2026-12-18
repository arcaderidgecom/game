const DEFAULT_WIDTH = 800
const DEFAULT_HEIGHT = 600
const MAX_WIDTH = 1400
const MAX_HEIGHT = 600
let SCALE_MODE = 'SMOOTH'
var Phaser;
var level;
var pageNo = 0;
var firstTime = true;
var bgmusic;
var isMuted = false;
var isMuted1 = false;
var i = 0;
var sno = 0;
var loadFinish = false
var soundMuted = false

var gameName = 'monster-girls-back-to-school';


var soundcheck = false
var soundstart = 0
var soundcheck1 = true

function pauseGame() {
    soundstart = 1


    game.scene.scenes[pageNo].scene.pause()
    if (soundcheck) {
        soundstart = 1
        if (!isMuted) {
            music.pause()
            soundmute.setFrame(1)
        }
        if (!isMuted1) {
            soundcheck1 = isMuted1
            isMuted1 = true
            clicksound.pause()
            clickmute.setFrame(1)
        }

    }
}

function resumeGame() {
    soundstart = 0
    game.scene.scenes[pageNo].scene.resume()
    if (soundcheck) {
        soundstart = 0
        if (!isMuted) {
            music.resume()
            soundmute.setFrame(0)
        } else {
            music.pause()
            soundmute.setFrame(1)
        }
        if (!soundcheck1) {
            soundcheck1 = true
            isMuted1 = false
            if (!isMuted1) {
                clicksound.resume()
                clickmute.setFrame(0)
            } else {
                clicksound.pause()
                clickmute.setFrame(1)
            }
        }
    }
}

var bootstate = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function bootstate() {
        Phaser.Scene.call(this, {
            key: 'bootstate'
        });
    },
    preload: function () {
        pageNo = 0
        this.cameras.main.setBackgroundColor('#FFFFFF')

        this.load.image('lpbar', 'assets/loader/loaderprogress.png');
        this.load.image('bgloader', 'assets/loader/loaderbackground.png');
        this.load.image('loaderbarbg', 'assets/loader/loaderbarbg.png');
        this.load.image('loaderplay', 'assets/loader/play.png');
        this.load.image('loadermask', 'assets/loader/loadermask.png');
        this.load.image('loadermaskbg', 'assets/loader/loadermaskbg.png');


    },

    create: function () {
        loadFile()
        this.cameras.main.setBackgroundColor('#FFFFFF')
        this.scene.start('initialloader');
    }
});

function saveFile() {
    var file = {
        level: level,
        darr1: [darr1[0], darr1[1], darr1[2], darr1[3], darr1[4], darr1[5], darr1[6], darr1[7], darr1[8], darr1[9], darr1[10], darr1[11], darr1[12]],
        darr2: [darr2[0], darr2[1], darr2[2], darr2[3], darr2[4], darr2[5], darr2[6], darr2[7], darr2[8], darr2[9], darr2[10], darr2[11], darr2[12]],
        darr3: [darr3[0], darr3[1], darr3[2], darr3[3], darr3[4], darr3[5], darr3[6], darr3[7], darr3[8], darr3[9], darr3[10], darr3[11], darr3[12]],
        darr4: [darr4[0], darr4[1], darr4[2], darr4[3], darr4[4], darr4[5], darr4[6], darr4[7], darr4[8], darr4[9], darr4[10], darr4[11], darr4[12]],
        darr5: [darr5[0], darr5[1], darr5[2], darr5[3], darr5[4], darr5[5], darr5[6], darr5[7], darr5[8], darr5[9], darr5[10], darr5[11], darr5[12]],
        darr6: [darr6[0], darr6[1], darr6[2], darr6[3], darr6[4], darr6[5], darr6[6], darr6[7], darr6[8], darr6[9], darr6[10], darr6[11], darr6[12]]

    };
    localStorage.setItem('monster-girls-back-to-school', JSON.stringify(file));
};
var file;
var level;

function loadFile() {
    file = JSON.parse(localStorage.getItem('monster-girls-back-to-school'));
    if (file == null) {
        level = 1;
    } else {
        level = parseInt(file.level);
        darr1 = [file.darr1[0], file.darr1[1], file.darr1[2], file.darr1[3], file.darr1[4], file.darr1[5], file.darr1[6], file.darr1[7], file.darr1[8], file.darr1[9], file.darr1[10], file.darr1[11], file.darr1[12]];
        darr2 = [file.darr2[0], file.darr2[1], file.darr2[2], file.darr2[3], file.darr2[4], file.darr2[5], file.darr2[6], file.darr2[7], file.darr2[8], file.darr2[9], file.darr2[10], file.darr2[11], file.darr2[12]];
        darr3 = [file.darr3[0], file.darr3[1], file.darr3[2], file.darr3[3], file.darr3[4], file.darr3[5], file.darr3[6], file.darr3[7], file.darr3[8], file.darr3[9], file.darr3[10], file.darr3[11], file.darr3[12]];
        darr4 = [file.darr4[0], file.darr4[1], file.darr4[2], file.darr4[3], file.darr4[4], file.darr4[5], file.darr4[6], file.darr4[7], file.darr4[8], file.darr4[9], file.darr4[10], file.darr4[11], file.darr4[12]];
        darr5 = [file.darr5[0], file.darr5[1], file.darr5[2], file.darr5[3], file.darr5[4], file.darr5[5], file.darr5[6], file.darr5[7], file.darr5[8], file.darr5[9], file.darr5[10], file.darr5[11], file.darr5[12]];
        darr6 = [file.darr6[0], file.darr6[1], file.darr6[2], file.darr6[3], file.darr6[4], file.darr6[5], file.darr6[6], file.darr6[7], file.darr6[8], file.darr6[9], file.darr6[10], file.darr6[11], file.darr6[12]];


    }

};
var barvalue = [0]
var initialloader = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function initialloader() {
        Phaser.Scene.call(this, {
            key: 'initialloader'
        });
    },
    preload: function () {
        pageNo = 1
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }

        this.cameras.main.setBounds(0, 0, world.width, world.height)

        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false


        loade = this.add.image(0, 0, 'bgloader').setOrigin(0, 0)
        loaderbarbg = this.add.image(safeArea.x + 403, 396, 'loaderbarbg').setOrigin(0.5, 0.5)
        
        lpbar1 = this.add.sprite(safeArea.x + 45, 396, 'lpbar').setOrigin(0.5, 0.5)
        loadermask = this.add.sprite(safeArea.x + 403, 400, 'loadermask').setOrigin(0.5, 0.5).setVisible(false);
        mask = loadermask.createBitmapMask();
        mask.alpha = 0
        lpbar1.setMask(mask);
        loadermaskbg = this.add.sprite(safeArea.x + 407, 396, 'loadermaskbg').setOrigin(0.5, 0.5).setVisible(false);

        loaderplay = this.add.image(safeArea.x + 404, 405.5, 'loaderplay').setOrigin(0.5, 0.5).setInteractive({
            useHandCursor: true,
            pixelPerfect: true
        })
        loaderplay.visible = false
        this.load.on('progress', function (value) {
            lpbar1.x = safeArea.x + (45 + parseInt(parseFloat(value / 1) * 358));
        });


        this.load.on('complete', function () {
            loaderbarbg.visible = false
            lpbar1.visible = false
            if (pageNo == 1) {
                loaderplay.visible = true
                loaderplay.on('pointerover', function () {
                    loaderplay.setScale(1.05)
                }, this);
                loaderplay.on('pointerout', function () {
                    loaderplay.setScale(1)
                }, this);
                loaderplay.once('pointerdown', function () {
                    this.scene.scene.stop('initialloader')
                    game.scene.start('titlescreen');
                }, this);
            } else {
                loadFinish = true;
            }
        });


        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()


            loadermask.x = safeArea.x + 226
            loaderbarbg.x = safeArea.x + 403
            loaderplay.x = safeArea.x + 404
            loadermask.x = safeArea.x + 403
            loadermaskbg.x = safeArea.x + 407


        })
        resize()





        //audio
        this.load.audio('boden', ['assets/audio/bmusic.mp3', 'assets/audio/bmusic.ogg']);
        this.load.audio('clickss', ['assets/audio/click.mp3', 'assets/audio/click.ogg']);
        this.load.audio('glitter', ['assets/audio/glitter.mp3', 'assets/audio/glitter.ogg']);
        this.load.audio('dollin', ['assets/audio/dollin.mp3', 'assets/audio/dollin.ogg']);
        this.load.audio('itemclick', ['assets/audio/itemclick.mp3', 'assets/audio/itemclick.ogg']);
        this.load.audio('unlockss', ['assets/audio/unlock.mp3', 'assets/audio/unlock.ogg']);
        this.load.audio('complete', ['assets/audio/complete.mp3', 'assets/audio/complete.ogg']);
        this.load.audio('setclick', ['assets/audio/setclick.mp3', 'assets/audio/setclick.ogg']);
        this.load.audio('bubble', ['assets/audio/bubble.mp3', 'assets/audio/bubble.ogg']);
        //button


        this.load.spritesheet('play', 'assets/buttons/play.png', {
            frameWidth: 139,
            frameHeight: 146
        });
        this.load.spritesheet('save2', 'assets/buttons/save.png', {
            frameWidth: 139,
            frameHeight: 146
        });
        this.load.spritesheet('replay2', 'assets/buttons/replay.png', {
            frameWidth: 139,
            frameHeight: 146
        });
        this.load.spritesheet('done2', 'assets/buttons/done.png', {
            frameWidth: 140,
            frameHeight: 146
        });
        this.load.spritesheet('next2', 'assets/buttons/next.png', {
            frameWidth: 140,
            frameHeight: 146
        });


        this.load.image('settings', 'assets/buttons/settings.png');

        this.load.image('titlebody1', 'assets/titlescreen/doll1/body.png')
        this.load.spritesheet('titleeblink1', 'assets/titlescreen/doll1/eblink.png', {
            frameWidth: 90,
            frameHeight: 48
        });
        this.load.image('titlehair1', 'assets/titlescreen/doll1/hair.png');

        //        doll2
        this.load.image('titlebody2', 'assets/titlescreen/doll2/body.png')
        this.load.spritesheet('titleeblink2', 'assets/titlescreen/doll2/eblink.png', {
            frameWidth: 100,
            frameHeight: 42
        });
        this.load.image('titlehair2', 'assets/titlescreen/doll2/hair.png');

        //        doll3

        this.load.image('titlebody3', 'assets/titlescreen/doll3/body.png')
        this.load.spritesheet('titleeblink3', 'assets/titlescreen/doll3/eblink.png', {
            frameWidth: 102,
            frameHeight: 39
        });
        this.load.image('titlehair3', 'assets/titlescreen/doll3/hair.png');

        //        doll4

        this.load.image('titlebody4', 'assets/titlescreen/doll4/body.png')
        this.load.spritesheet('titleeblink4', 'assets/titlescreen/doll4/eblink.png', {
            frameWidth: 107,
            frameHeight: 51
        });
        this.load.image('titlehair4', 'assets/titlescreen/doll4/hair.png');

        //          doll5

        this.load.image('titlebody5', 'assets/titlescreen/doll5/body.png')
        this.load.spritesheet('titleeblink5', 'assets/titlescreen/doll5/eblink.png', {
            frameWidth: 109,
            frameHeight: 43
        });
        this.load.image('titlehair5', 'assets/titlescreen/doll5/hair.png');
        //        doll6
        this.load.image('titlebody6', 'assets/titlescreen/doll6/body.png')
        this.load.spritesheet('titleeblink6', 'assets/titlescreen/doll6/eblink.png', {
            frameWidth: 103,
            frameHeight: 46
        });
        this.load.image('titlehair6', 'assets/titlescreen/doll6/hair.png');



        //        doll7


        //settings
        this.load.image('settingbackground', 'assets/setting/background.png')
  
        this.load.spritesheet('clickmute', 'assets/setting/clickmute.png', {
            frameWidth: 70,
            frameHeight: 66
        });
        this.load.spritesheet('soundmute', 'assets/setting/soundmute.png', {
            frameWidth: 69,
            frameHeight: 68
        });
    

        //storyline
        this.load.image('storylinebackground', 'assets/storyline/background.jpg');


        this.load.image('sbubble1', 'assets/storyline/sbubble1.png');
        this.load.image('sbubble2', 'assets/storyline/sbubble2.png');
        this.load.image('sbubble3', 'assets/storyline/sbubble3.png');
        this.load.image('sbubble4', 'assets/storyline/sbubble4.png');
        this.load.image('storydoll1', 'assets/storyline/doll1.png');
        this.load.image('storydoll2', 'assets/storyline/doll2.png');
        this.load.image('storydoll3', 'assets/storyline/doll3.png');
        this.load.image('storydoll4', 'assets/storyline/doll4.png');

        //levelselect

        this.load.image('levelselectbackground', 'assets/levelselect/background.jpg');

        this.load.spritesheet('handindication', 'assets/levelselect/handindication.png', {
            frameWidth: 102,
            frameHeight: 85
        });
        this.load.spritesheet('level1', 'assets/levelselect/level1.png', {
            frameWidth: 203,
            frameHeight: 280
        });
        this.load.spritesheet('level2', 'assets/levelselect/level2.png', {
            frameWidth: 200,
            frameHeight: 291
        });
        this.load.spritesheet('level3', 'assets/levelselect/level3.png', {
            frameWidth: 206,
            frameHeight: 274
        });
        this.load.spritesheet('level4', 'assets/levelselect/level4.png', {
            frameWidth: 201,
            frameHeight: 268
        });
        this.load.spritesheet('level5', 'assets/levelselect/level5.png', {
            frameWidth: 200,
            frameHeight: 291
        });
        this.load.spritesheet('level6', 'assets/levelselect/level6.png', {
            frameWidth: 204,
            frameHeight: 278
        });

        this.load.spritesheet('stargilter', 'assets/levelselect/stargilter.png', {
            frameWidth: 247,
            frameHeight: 251
        });
        this.load.spritesheet('dressgliter', 'assets/level1/dressgliter.png', {
            frameWidth: 229,
            frameHeight: 560
        });

        this.load.spritesheet('dollgliter', 'assets/level1/dollgliter.png', {
            frameWidth: 283,
            frameHeight: 516
        });
        //level1

        this.load.image('camerabg', 'assets/level1/camerabg.png');



        //level1
        this.load.image('level1background', 'assets/level1/background.jpg');
        this.load.image('level1back', 'assets/level1/back.png');
        this.load.image('level1delete', 'assets/level1/delete.png');
        this.load.image('level1camera', 'assets/level1/camera.png');



        this.load.spritesheet('level1lable', 'assets/level1/lable.png', {
            frameWidth: 198,
            frameHeight: 51
        });
        this.load.image('level1panel', 'assets/level1/panelpad.png');
        this.load.spritesheet('level1dots', 'assets/level1/dots.png', {
            frameWidth: 74,
            frameHeight: 44
        });
        this.load.spritesheet('level1dots1', 'assets/level1/dots1.png', {
            frameWidth: 111,
            frameHeight: 53
        });
        this.load.image('levelselectmark', 'assets/level1/selectmark.png');
        this.load.image('level1top1', 'assets/level1/top1.png');
        this.load.image('level1top2', 'assets/level1/top2.png');
        this.load.image('level1top3', 'assets/level1/top3.png');
        this.load.image('level1top4', 'assets/level1/top4.png');
        this.load.image('level1top5', 'assets/level1/top5.png');
        this.load.image('level1top6', 'assets/level1/top6.png');
        this.load.image('level1top7', 'assets/level1/top7.png');
        this.load.image('level1top8', 'assets/level1/top8.png');
        this.load.image('level1top9', 'assets/level1/top9.png');
        this.load.image('level1top10', 'assets/level1/top10.png');
        this.load.image('level1top11', 'assets/level1/top11.png');
        this.load.image('level1top12', 'assets/level1/top12.png');




        this.load.image('level1bottom1', 'assets/level1/bottom1.png');
        this.load.image('level1bottom2', 'assets/level1/bottom2.png');
        this.load.image('level1bottom3', 'assets/level1/bottom3.png');
        this.load.image('level1bottom4', 'assets/level1/bottom4.png');
        this.load.image('level1bottom5', 'assets/level1/bottom5.png');
        this.load.image('level1bottom6', 'assets/level1/bottom6.png');
        this.load.image('level1bottom7', 'assets/level1/bottom7.png');
        this.load.image('level1bottom8', 'assets/level1/bottom8.png');
        this.load.image('level1bottom9', 'assets/level1/bottom9.png');
        this.load.image('level1bottom10', 'assets/level1/bottom10.png');
        this.load.image('level1bottom11', 'assets/level1/bottom11.png');
        this.load.image('level1bottom12', 'assets/level1/bottom12.png');


        this.load.image('level1chain1', 'assets/level1/chain1.png');
        this.load.image('level1chain2', 'assets/level1/chain2.png');
        this.load.image('level1chain3', 'assets/level1/chain3.png');
        this.load.image('level1chain4', 'assets/level1/chain4.png');
        this.load.image('level1chain5', 'assets/level1/chain5.png');
        this.load.image('level1chain6', 'assets/level1/chain6.png');



        this.load.image('level1acc1', 'assets/level1/acc1.png');
        this.load.image('level1acc2', 'assets/level1/acc2.png');
        this.load.image('level1acc3', 'assets/level1/acc3.png');
        this.load.image('level1acc4', 'assets/level1/acc4.png');
        this.load.image('level1acc5', 'assets/level1/acc5.png');
        this.load.image('level1acc6', 'assets/level1/acc6.png');



        this.load.image('level1over1', 'assets/level1/over1.png');
        this.load.image('level1over2', 'assets/level1/over2.png');
        this.load.image('level1over3', 'assets/level1/over3.png');
        this.load.image('level1over4', 'assets/level1/over4.png');
        this.load.image('level1over5', 'assets/level1/over5.png');
        this.load.image('level1over6', 'assets/level1/over6.png');
        this.load.image('level1over7', 'assets/level1/over7.png');
        this.load.image('level1over8', 'assets/level1/over8.png');




        this.load.image('level1bag1', 'assets/level1/bag1.png');
        this.load.image('level1bag2', 'assets/level1/bag2.png');
        this.load.image('level1bag3', 'assets/level1/bag3.png');
        this.load.image('level1bag4', 'assets/level1/bag4.png');
        this.load.image('level1bag5', 'assets/level1/bag5.png');
        this.load.image('level1bag6', 'assets/level1/bag6.png');


        this.load.image('level1hat1', 'assets/level1/headacc1.png');
        this.load.image('level1hat2', 'assets/level1/headacc2.png');
        this.load.image('level1hat3', 'assets/level1/headacc3.png');
        this.load.image('level1hat4', 'assets/level1/headacc4.png');
        this.load.image('level1hat5', 'assets/level1/headacc5.png');
        this.load.image('level1hat6', 'assets/level1/headacc6.png');
        this.load.image('level1hat7', 'assets/level1/headacc7.png');
        this.load.image('level1hat8', 'assets/level1/headacc8.png');



        this.load.image('level1hair1', 'assets/level1/hair1.png');
        this.load.image('level1hair2', 'assets/level1/hair2.png');
        this.load.image('level1hair3', 'assets/level1/hair3.png');
        this.load.image('level1hair4', 'assets/level1/hair4.png');
        this.load.image('level1hair5', 'assets/level1/hair5.png');
        this.load.image('level1hair6', 'assets/level1/hair6.png');
        this.load.image('level1hair7', 'assets/level1/hair7.png');
        this.load.image('level1hair8', 'assets/level1/hair8.png');

        this.load.image('level1stock1', 'assets/level1/stok1.png');
        this.load.image('level1stock2', 'assets/level1/stok2.png');
        this.load.image('level1stock3', 'assets/level1/stok3.png');
        this.load.image('level1stock4', 'assets/level1/stok4.png');
        this.load.image('level1stock5', 'assets/level1/stok5.png');
        this.load.image('level1stock6', 'assets/level1/stok6.png');
        this.load.image('level1stock7', 'assets/level1/stok7.png');
        this.load.image('level1stock8', 'assets/level1/stok8.png');




        this.load.image('level1stud1', 'assets/level1/stud1.png');
        this.load.image('level1stud2', 'assets/level1/stud2.png');
        this.load.image('level1stud3', 'assets/level1/stud3.png');
        this.load.image('level1stud4', 'assets/level1/stud4.png');
        this.load.image('level1stud5', 'assets/level1/stud5.png');
        this.load.image('level1stud6', 'assets/level1/stud6.png');



        this.load.image('level1glass1', 'assets/level1/glass1.png');
        this.load.image('level1glass2', 'assets/level1/glass2.png');
        this.load.image('level1glass3', 'assets/level1/glass3.png');
        this.load.image('level1glass4', 'assets/level1/glass4.png');
        this.load.image('level1glass5', 'assets/level1/glass5.png');
        this.load.image('level1glass6', 'assets/level1/glass6.png');





        this.load.image('larrow', 'assets/level1/arrow.png');


        this.load.spritesheet('level1cat1', 'assets/level1/cat1.png', {
            frameWidth: 102,
            frameHeight: 88
        });
        this.load.spritesheet('level1cat2', 'assets/level1/cat2.png', {
            frameWidth: 104,
            frameHeight: 108
        });
        this.load.spritesheet('level1cat3', 'assets/level1/cat3.png', {
            frameWidth: 101,
            frameHeight: 107
        });
        this.load.spritesheet('level1cat4', 'assets/level1/cat4.png', {
            frameWidth: 100,
            frameHeight: 95
        });
        this.load.spritesheet('level1cat5', 'assets/level1/cat5.png', {
            frameWidth: 96,
            frameHeight: 95
        });
        this.load.spritesheet('level1cat6', 'assets/level1/cat6.png', {
            frameWidth: 98,
            frameHeight: 93
        });
        this.load.spritesheet('level1cat7', 'assets/level1/cat7.png', {
            frameWidth: 103,
            frameHeight: 93
        });
        this.load.spritesheet('level1cat8', 'assets/level1/cat8.png', {
            frameWidth: 102,
            frameHeight: 104
        });
        this.load.spritesheet('level1cat9', 'assets/level1/cat9.png', {
            frameWidth: 101,
            frameHeight: 91
        });
        this.load.spritesheet('level1cat10', 'assets/level1/cat10.png', {
            frameWidth: 116,
            frameHeight: 94
        });
        this.load.spritesheet('level1cat11', 'assets/level1/cat11.png', {
            frameWidth: 90,
            frameHeight: 96
        });
        //level2
        this.load.image('level2background', 'assets/level2/background.jpg');
        this.load.image('level2top1', 'assets/level2/top1.png');
        this.load.image('level2top2', 'assets/level2/top2.png');
        this.load.image('level2top3', 'assets/level2/top3.png');
        this.load.image('level2top4', 'assets/level2/top4.png');
        this.load.image('level2top5', 'assets/level2/top5.png');
        this.load.image('level2top6', 'assets/level2/top6.png');
        this.load.image('level2top7', 'assets/level2/top7.png');
        this.load.image('level2top8', 'assets/level2/top8.png');
        this.load.image('level2top9', 'assets/level2/top9.png');
        this.load.image('level2top10', 'assets/level2/top10.png');
        this.load.image('level2top11', 'assets/level2/top11.png');
        this.load.image('level2top12', 'assets/level2/top12.png');




        this.load.image('level2bottom1', 'assets/level2/bottom1.png');
        this.load.image('level2bottom2', 'assets/level2/bottom2.png');
        this.load.image('level2bottom3', 'assets/level2/bottom3.png');
        this.load.image('level2bottom4', 'assets/level2/bottom4.png');
        this.load.image('level2bottom5', 'assets/level2/bottom5.png');
        this.load.image('level2bottom6', 'assets/level2/bottom6.png');
        this.load.image('level2bottom7', 'assets/level2/bottom7.png');
        this.load.image('level2bottom8', 'assets/level2/bottom8.png');
        this.load.image('level2bottom9', 'assets/level2/bottom9.png');
        this.load.image('level2bottom10', 'assets/level2/bottom10.png');
        this.load.image('level2bottom11', 'assets/level2/bottom11.png');
        this.load.image('level2bottom12', 'assets/level2/bottom12.png');


        this.load.image('level2chain1', 'assets/level2/chain1.png');
        this.load.image('level2chain2', 'assets/level2/chain2.png');
        this.load.image('level2chain3', 'assets/level2/chain3.png');
        this.load.image('level2chain4', 'assets/level2/chain4.png');
        this.load.image('level2chain5', 'assets/level2/chain5.png');
        this.load.image('level2chain6', 'assets/level2/chain6.png');







        this.load.image('level2over1', 'assets/level2/over1.png');
        this.load.image('level2over2', 'assets/level2/over2.png');
        this.load.image('level2over3', 'assets/level2/over3.png');
        this.load.image('level2over4', 'assets/level2/over4.png');
        this.load.image('level2over5', 'assets/level2/over5.png');
        this.load.image('level2over6', 'assets/level2/over6.png');
        this.load.image('level2over7', 'assets/level2/over7.png');
        this.load.image('level2over8', 'assets/level2/over8.png');



        this.load.image('level2acc1', 'assets/level2/acc1.png');
        this.load.image('level2acc2', 'assets/level2/acc2.png');
        this.load.image('level2acc3', 'assets/level2/acc3.png');
        this.load.image('level2acc4', 'assets/level2/acc4.png');
        this.load.image('level2acc5', 'assets/level2/acc5.png');
        this.load.image('level2acc6', 'assets/level2/acc6.png');


        this.load.image('level2bag1', 'assets/level2/bag1.png');
        this.load.image('level2bag2', 'assets/level2/bag2.png');
        this.load.image('level2bag3', 'assets/level2/bag3.png');
        this.load.image('level2bag4', 'assets/level2/bag4.png');
        this.load.image('level2bag5', 'assets/level2/bag5.png');
        this.load.image('level2bag6', 'assets/level2/bag6.png');




        this.load.image('level2hair1', 'assets/level2/hair1.png');
        this.load.image('level2hair2', 'assets/level2/hair2.png');
        this.load.image('level2hair3', 'assets/level2/hair3.png');
        this.load.image('level2hair4', 'assets/level2/hair4.png');
        this.load.image('level2hair5', 'assets/level2/hair5.png');
        this.load.image('level2hair6', 'assets/level2/hair6.png');
        this.load.image('level2hair7', 'assets/level2/hair7.png');
        this.load.image('level2hair8', 'assets/level2/hair8.png');




        this.load.image('level2stud1', 'assets/level2/stud1.png');
        this.load.image('level2stud2', 'assets/level2/stud2.png');
        this.load.image('level2stud3', 'assets/level2/stud3.png');
        this.load.image('level2stud4', 'assets/level2/stud4.png');
        this.load.image('level2stud5', 'assets/level2/stud5.png');
        this.load.image('level2stud6', 'assets/level2/stud6.png');



        this.load.image('level2glass1', 'assets/level2/glass1.png');
        this.load.image('level2glass2', 'assets/level2/glass2.png');
        this.load.image('level2glass3', 'assets/level2/glass3.png');
        this.load.image('level2glass4', 'assets/level2/glass4.png');
        this.load.image('level2glass5', 'assets/level2/glass5.png');
        this.load.image('level2glass6', 'assets/level2/glass6.png');









        //level3
        this.load.image('level3background', 'assets/level3/background.jpg');
        this.load.image('level3top1', 'assets/level3/top1.png');
        this.load.image('level3top2', 'assets/level3/top2.png');
        this.load.image('level3top3', 'assets/level3/top3.png');
        this.load.image('level3top4', 'assets/level3/top4.png');
        this.load.image('level3top5', 'assets/level3/top5.png');
        this.load.image('level3top6', 'assets/level3/top6.png');
        this.load.image('level3top7', 'assets/level3/top7.png');
        this.load.image('level3top8', 'assets/level3/top8.png');
        this.load.image('level3top9', 'assets/level3/top9.png');
        this.load.image('level3top10', 'assets/level3/top10.png');
        this.load.image('level3top11', 'assets/level3/top11.png');
        this.load.image('level3top12', 'assets/level3/top12.png');




        this.load.image('level3bottom1', 'assets/level3/bottom1.png');
        this.load.image('level3bottom2', 'assets/level3/bottom2.png');
        this.load.image('level3bottom3', 'assets/level3/bottom3.png');
        this.load.image('level3bottom4', 'assets/level3/bottom4.png');
        this.load.image('level3bottom5', 'assets/level3/bottom5.png');
        this.load.image('level3bottom6', 'assets/level3/bottom6.png');
        this.load.image('level3bottom7', 'assets/level3/bottom7.png');
        this.load.image('level3bottom8', 'assets/level3/bottom8.png');
        this.load.image('level3bottom9', 'assets/level3/bottom9.png');
        this.load.image('level3bottom10', 'assets/level3/bottom10.png');
        this.load.image('level3bottom11', 'assets/level3/bottom11.png');
        this.load.image('level3bottom12', 'assets/level3/bottom12.png');


        this.load.image('level3chain1', 'assets/level3/chain1.png');
        this.load.image('level3chain2', 'assets/level3/chain2.png');
        this.load.image('level3chain3', 'assets/level3/chain3.png');
        this.load.image('level3chain4', 'assets/level3/chain4.png');
        this.load.image('level3chain5', 'assets/level3/chain5.png');
        this.load.image('level3chain6', 'assets/level3/chain6.png');







        this.load.image('level3over1', 'assets/level3/over1.png');
        this.load.image('level3over2', 'assets/level3/over2.png');
        this.load.image('level3over3', 'assets/level3/over3.png');
        this.load.image('level3over4', 'assets/level3/over4.png');
        this.load.image('level3over5', 'assets/level3/over5.png');
        this.load.image('level3over6', 'assets/level3/over6.png');
        this.load.image('level3over7', 'assets/level3/over7.png');
        this.load.image('level3over8', 'assets/level3/over8.png');



        this.load.image('level3acc1', 'assets/level3/acc1.png');
        this.load.image('level3acc2', 'assets/level3/acc2.png');
        this.load.image('level3acc3', 'assets/level3/acc3.png');
        this.load.image('level3acc4', 'assets/level3/acc4.png');
        this.load.image('level3acc5', 'assets/level3/acc5.png');
        this.load.image('level3acc6', 'assets/level3/acc6.png');


        this.load.image('level3bag1', 'assets/level3/bag1.png');
        this.load.image('level3bag2', 'assets/level3/bag2.png');
        this.load.image('level3bag3', 'assets/level3/bag3.png');
        this.load.image('level3bag4', 'assets/level3/bag4.png');
        this.load.image('level3bag5', 'assets/level3/bag5.png');
        this.load.image('level3bag6', 'assets/level3/bag6.png');




        this.load.image('level3hair1', 'assets/level3/hair1.png');
        this.load.image('level3hair2', 'assets/level3/hair2.png');
        this.load.image('level3hair3', 'assets/level3/hair3.png');
        this.load.image('level3hair4', 'assets/level3/hair4.png');
        this.load.image('level3hair5', 'assets/level3/hair5.png');
        this.load.image('level3hair6', 'assets/level3/hair6.png');
        this.load.image('level3hair7', 'assets/level3/hair7.png');
        this.load.image('level3hair8', 'assets/level3/hair8.png');




        this.load.image('level3stud1', 'assets/level3/stud1.png');
        this.load.image('level3stud2', 'assets/level3/stud2.png');
        this.load.image('level3stud3', 'assets/level3/stud3.png');
        this.load.image('level3stud4', 'assets/level3/stud4.png');
        this.load.image('level3stud5', 'assets/level3/stud5.png');
        this.load.image('level3stud6', 'assets/level3/stud6.png');



        this.load.image('level3glass1', 'assets/level3/glass1.png');
        this.load.image('level3glass2', 'assets/level3/glass2.png');
        this.load.image('level3glass3', 'assets/level3/glass3.png');
        this.load.image('level3glass4', 'assets/level3/glass4.png');
        this.load.image('level3glass5', 'assets/level3/glass5.png');
        this.load.image('level3glass6', 'assets/level3/glass6.png');





        //level4
        this.load.image('level4background', 'assets/level4/background.jpg');
        this.load.image('level4top1', 'assets/level4/top1.png');
        this.load.image('level4top2', 'assets/level4/top2.png');
        this.load.image('level4top3', 'assets/level4/top3.png');
        this.load.image('level4top4', 'assets/level4/top4.png');
        this.load.image('level4top5', 'assets/level4/top5.png');
        this.load.image('level4top6', 'assets/level4/top6.png');
        this.load.image('level4top7', 'assets/level4/top7.png');
        this.load.image('level4top8', 'assets/level4/top8.png');
        this.load.image('level4top9', 'assets/level4/top9.png');
        this.load.image('level4top10', 'assets/level4/top10.png');
        this.load.image('level4top11', 'assets/level4/top11.png');
        this.load.image('level4top12', 'assets/level4/top12.png');

        this.load.image('level4glass1', 'assets/level4/glass1.png');
        this.load.image('level4glass2', 'assets/level4/glass2.png');
        this.load.image('level4glass3', 'assets/level4/glass3.png');
        this.load.image('level4glass4', 'assets/level4/glass4.png');
        this.load.image('level4glass5', 'assets/level4/glass5.png');
        this.load.image('level4glass6', 'assets/level4/glass6.png');


        this.load.image('level4chain1', 'assets/level4/chain1.png');
        this.load.image('level4chain2', 'assets/level4/chain2.png');
        this.load.image('level4chain3', 'assets/level4/chain3.png');
        this.load.image('level4chain4', 'assets/level4/chain4.png');
        this.load.image('level4chain5', 'assets/level4/chain5.png');
        this.load.image('level4chain6', 'assets/level4/chain6.png');

        this.load.image('level4over1', 'assets/level4/over1.png');
        this.load.image('level4over2', 'assets/level4/over2.png');
        this.load.image('level4over3', 'assets/level4/over3.png');
        this.load.image('level4over4', 'assets/level4/over4.png');
        this.load.image('level4over5', 'assets/level4/over5.png');
        this.load.image('level4over6', 'assets/level4/over6.png');
        this.load.image('level4over7', 'assets/level4/over7.png');
        this.load.image('level4over8', 'assets/level4/over8.png');

        this.load.image('level4acc1', 'assets/level4/acc1.png');
        this.load.image('level4acc2', 'assets/level4/acc2.png');
        this.load.image('level4acc3', 'assets/level4/acc3.png');
        this.load.image('level4acc4', 'assets/level4/acc4.png');
        this.load.image('level4acc5', 'assets/level4/acc5.png');
        this.load.image('level4acc6', 'assets/level4/acc6.png');

        this.load.image('level4bag1', 'assets/level4/bag1.png');
        this.load.image('level4bag2', 'assets/level4/bag2.png');
        this.load.image('level4bag3', 'assets/level4/bag3.png');
        this.load.image('level4bag4', 'assets/level4/bag4.png');
        this.load.image('level4bag5', 'assets/level4/bag5.png');
        this.load.image('level4bag6', 'assets/level4/bag6.png');

        this.load.image('level4stud1', 'assets/level4/stud1.png');
        this.load.image('level4stud2', 'assets/level4/stud2.png');
        this.load.image('level4stud3', 'assets/level4/stud3.png');
        this.load.image('level4stud4', 'assets/level4/stud4.png');
        this.load.image('level4stud5', 'assets/level4/stud5.png');
        this.load.image('level4stud6', 'assets/level4/stud6.png');




        this.load.image('level4bottom1', 'assets/level4/bottom1.png');
        this.load.image('level4bottom2', 'assets/level4/bottom2.png');
        this.load.image('level4bottom3', 'assets/level4/bottom3.png');
        this.load.image('level4bottom4', 'assets/level4/bottom4.png');
        this.load.image('level4bottom5', 'assets/level4/bottom5.png');
        this.load.image('level4bottom6', 'assets/level4/bottom6.png');
        this.load.image('level4bottom7', 'assets/level4/bottom7.png');
        this.load.image('level4bottom8', 'assets/level4/bottom8.png');
        this.load.image('level4bottom9', 'assets/level4/bottom9.png');
        this.load.image('level4bottom10', 'assets/level4/bottom10.png');
        this.load.image('level4bottom11', 'assets/level4/bottom11.png');
        this.load.image('level4bottom12', 'assets/level4/bottom12.png');



        this.load.image('level4hair1', 'assets/level4/hair1.png');
        this.load.image('level4hair2', 'assets/level4/hair2.png');
        this.load.image('level4hair3', 'assets/level4/hair3.png');
        this.load.image('level4hair4', 'assets/level4/hair4.png');
        this.load.image('level4hair5', 'assets/level4/hair5.png');
        this.load.image('level4hair6', 'assets/level4/hair6.png');
        this.load.image('level4hair7', 'assets/level4/hair7.png');
        this.load.image('level4hair8', 'assets/level4/hair8.png');

        //level5

        this.load.image('level5background', 'assets/level5/background.jpg');
        this.load.image('level5top1', 'assets/level5/top1.png');
        this.load.image('level5top2', 'assets/level5/top2.png');
        this.load.image('level5top3', 'assets/level5/top3.png');
        this.load.image('level5top4', 'assets/level5/top4.png');
        this.load.image('level5top5', 'assets/level5/top5.png');
        this.load.image('level5top6', 'assets/level5/top6.png');
        this.load.image('level5top7', 'assets/level5/top7.png');
        this.load.image('level5top8', 'assets/level5/top8.png');
        this.load.image('level5top9', 'assets/level5/top9.png');
        this.load.image('level5top10', 'assets/level5/top10.png');
        this.load.image('level5top11', 'assets/level5/top11.png');
        this.load.image('level5top12', 'assets/level5/top12.png');




        this.load.image('level5bottom1', 'assets/level5/bottom1.png');
        this.load.image('level5bottom2', 'assets/level5/bottom2.png');
        this.load.image('level5bottom3', 'assets/level5/bottom3.png');
        this.load.image('level5bottom4', 'assets/level5/bottom4.png');
        this.load.image('level5bottom5', 'assets/level5/bottom5.png');
        this.load.image('level5bottom6', 'assets/level5/bottom6.png');
        this.load.image('level5bottom7', 'assets/level5/bottom7.png');
        this.load.image('level5bottom8', 'assets/level5/bottom8.png');
        this.load.image('level5bottom9', 'assets/level5/bottom9.png');
        this.load.image('level5bottom10', 'assets/level5/bottom10.png');
        this.load.image('level5bottom11', 'assets/level5/bottom11.png');
        this.load.image('level5bottom12', 'assets/level5/bottom12.png');

        this.load.image('level5over1', 'assets/level5/over1.png');
        this.load.image('level5over2', 'assets/level5/over2.png');
        this.load.image('level5over3', 'assets/level5/over3.png');
        this.load.image('level5over4', 'assets/level5/over4.png');
        this.load.image('level5over5', 'assets/level5/over5.png');
        this.load.image('level5over6', 'assets/level5/over6.png');
        this.load.image('level5over7', 'assets/level5/over7.png');
        this.load.image('level5over8', 'assets/level5/over8.png');


        this.load.image('level5glass1', 'assets/level5/glass1.png');
        this.load.image('level5glass2', 'assets/level5/glass2.png');
        this.load.image('level5glass3', 'assets/level5/glass3.png');
        this.load.image('level5glass4', 'assets/level5/glass4.png');
        this.load.image('level5glass5', 'assets/level5/glass5.png');
        this.load.image('level5glass6', 'assets/level5/glass6.png');


        this.load.image('level5chain1', 'assets/level5/chain1.png');
        this.load.image('level5chain2', 'assets/level5/chain2.png');
        this.load.image('level5chain3', 'assets/level5/chain3.png');
        this.load.image('level5chain4', 'assets/level5/chain4.png');
        this.load.image('level5chain5', 'assets/level5/chain5.png');
        this.load.image('level5chain6', 'assets/level5/chain6.png');

        this.load.image('level5acc1', 'assets/level5/acc1.png');
        this.load.image('level5acc2', 'assets/level5/acc2.png');
        this.load.image('level5acc3', 'assets/level5/acc3.png');
        this.load.image('level5acc4', 'assets/level5/acc4.png');
        this.load.image('level5acc5', 'assets/level5/acc5.png');
        this.load.image('level5acc6', 'assets/level5/acc6.png');

        this.load.image('level5bag1', 'assets/level5/bag1.png');
        this.load.image('level5bag2', 'assets/level5/bag2.png');
        this.load.image('level5bag3', 'assets/level5/bag3.png');
        this.load.image('level5bag4', 'assets/level5/bag4.png');
        this.load.image('level5bag5', 'assets/level5/bag5.png');
        this.load.image('level5bag6', 'assets/level5/bag6.png');

        this.load.image('level5stud1', 'assets/level5/stud1.png');
        this.load.image('level5stud2', 'assets/level5/stud2.png');
        this.load.image('level5stud3', 'assets/level5/stud3.png');
        this.load.image('level5stud4', 'assets/level5/stud4.png');
        this.load.image('level5stud5', 'assets/level5/stud5.png');
        this.load.image('level5stud6', 'assets/level5/stud6.png');



        this.load.image('level5hair1', 'assets/level5/hair1.png');
        this.load.image('level5hair2', 'assets/level5/hair2.png');
        this.load.image('level5hair3', 'assets/level5/hair3.png');
        this.load.image('level5hair4', 'assets/level5/hair4.png');
        this.load.image('level5hair5', 'assets/level5/hair5.png');
        this.load.image('level5hair6', 'assets/level5/hair6.png');
        this.load.image('level5hair7', 'assets/level5/hair7.png');
        this.load.image('level5hair8', 'assets/level5/hair8.png');

        //level6

        this.load.image('level6background', 'assets/level6/background.jpg');
        this.load.image('level6top1', 'assets/level6/top1.png');
        this.load.image('level6top2', 'assets/level6/top2.png');
        this.load.image('level6top3', 'assets/level6/top3.png');
        this.load.image('level6top4', 'assets/level6/top4.png');
        this.load.image('level6top5', 'assets/level6/top5.png');
        this.load.image('level6top6', 'assets/level6/top6.png');
        this.load.image('level6top7', 'assets/level6/top7.png');
        this.load.image('level6top8', 'assets/level6/top8.png');
        this.load.image('level6top9', 'assets/level6/top9.png');
        this.load.image('level6top10', 'assets/level6/top10.png');
        this.load.image('level6top11', 'assets/level6/top11.png');
        this.load.image('level6top12', 'assets/level6/top12.png');

        this.load.image('level6glass1', 'assets/level6/glass1.png');
        this.load.image('level6glass2', 'assets/level6/glass2.png');
        this.load.image('level6glass3', 'assets/level6/glass3.png');
        this.load.image('level6glass4', 'assets/level6/glass4.png');
        this.load.image('level6glass5', 'assets/level6/glass5.png');
        this.load.image('level6glass6', 'assets/level6/glass6.png');


        this.load.image('level6chain1', 'assets/level6/chain1.png');
        this.load.image('level6chain2', 'assets/level6/chain2.png');
        this.load.image('level6chain3', 'assets/level6/chain3.png');
        this.load.image('level6chain4', 'assets/level6/chain4.png');
        this.load.image('level6chain5', 'assets/level6/chain5.png');
        this.load.image('level6chain6', 'assets/level6/chain6.png');

        this.load.image('level6acc1', 'assets/level6/acc1.png');
        this.load.image('level6acc2', 'assets/level6/acc2.png');
        this.load.image('level6acc3', 'assets/level6/acc3.png');
        this.load.image('level6acc4', 'assets/level6/acc4.png');
        this.load.image('level6acc5', 'assets/level6/acc5.png');
        this.load.image('level6acc6', 'assets/level6/acc6.png');

        this.load.image('level6bag1', 'assets/level6/bag1.png');
        this.load.image('level6bag2', 'assets/level6/bag2.png');
        this.load.image('level6bag3', 'assets/level6/bag3.png');
        this.load.image('level6bag4', 'assets/level6/bag4.png');
        this.load.image('level6bag5', 'assets/level6/bag5.png');
        this.load.image('level6bag6', 'assets/level6/bag6.png');

        this.load.image('level6stud1', 'assets/level6/stud1.png');
        this.load.image('level6stud2', 'assets/level6/stud2.png');
        this.load.image('level6stud3', 'assets/level6/stud3.png');
        this.load.image('level6stud4', 'assets/level6/stud4.png');
        this.load.image('level6stud5', 'assets/level6/stud5.png');
        this.load.image('level6stud6', 'assets/level6/stud6.png');



        this.load.image('level6bottom1', 'assets/level6/bottom1.png');
        this.load.image('level6bottom2', 'assets/level6/bottom2.png');
        this.load.image('level6bottom3', 'assets/level6/bottom3.png');
        this.load.image('level6bottom4', 'assets/level6/bottom4.png');
        this.load.image('level6bottom5', 'assets/level6/bottom5.png');
        this.load.image('level6bottom6', 'assets/level6/bottom6.png');
        this.load.image('level6bottom7', 'assets/level6/bottom7.png');
        this.load.image('level6bottom8', 'assets/level6/bottom8.png');
        this.load.image('level6bottom9', 'assets/level6/bottom9.png');
        this.load.image('level6bottom10', 'assets/level6/bottom10.png');
        this.load.image('level6bottom11', 'assets/level6/bottom11.png');
        this.load.image('level6bottom12', 'assets/level6/bottom12.png');

        this.load.image('level6over1', 'assets/level6/over1.png');
        this.load.image('level6over2', 'assets/level6/over2.png');
        this.load.image('level6over3', 'assets/level6/over3.png');
        this.load.image('level6over4', 'assets/level6/over4.png');
        this.load.image('level6over5', 'assets/level6/over5.png');
        this.load.image('level6over6', 'assets/level6/over6.png');
        this.load.image('level6over7', 'assets/level6/over7.png');
        this.load.image('level6over8', 'assets/level6/over8.png');


        this.load.image('level6hair1', 'assets/level6/hair1.png');
        this.load.image('level6hair2', 'assets/level6/hair2.png');
        this.load.image('level6hair3', 'assets/level6/hair3.png');
        this.load.image('level6hair4', 'assets/level6/hair4.png');
        this.load.image('level6hair5', 'assets/level6/hair5.png');
        this.load.image('level6hair6', 'assets/level6/hair6.png');
        this.load.image('level6hair7', 'assets/level6/hair7.png');
        this.load.image('level6hair8', 'assets/level6/hair8.png');



        assetcall()


        function assetcall() {
            if (level == 2) {
                game.scene.scenes[pageNo].load.spritesheet('dracbacc', 'assets/level2/doll/bacc.png', {
                    frameWidth: 162,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbbag', 'assets/level2/doll/bbag.png', {
                    frameWidth: 164,
                    frameHeight: 164
                });

                game.scene.scenes[pageNo].load.spritesheet('dracbhair', 'assets/level2/doll/bhair.png', {
                    frameWidth: 258,
                    frameHeight: 352
                });
                game.scene.scenes[pageNo].load.image('dracbody', 'assets/level2/doll/body.png');
                game.scene.scenes[pageNo].load.image('drachead', 'assets/level2/doll/head.png');
                game.scene.scenes[pageNo].load.image('drachand', 'assets/level2/doll/hand.png');

                game.scene.scenes[pageNo].load.image('dracebrow', 'assets/level2/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('draceyetop', 'assets/level2/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('draceye', 'assets/level2/doll/eye.png');
                game.scene.scenes[pageNo].load.image('draclips', 'assets/level2/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('draceblink', 'assets/level2/doll/eblink.png', {
                    frameWidth: 95,
                    frameHeight: 46
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottomshade', 'assets/level2/doll/bottomshade.png', {
                    frameWidth: 170,
                    frameHeight: 228
                });
                game.scene.scenes[pageNo].load.spritesheet('dractopshade', 'assets/level2/doll/topshade.png', {
                    frameWidth: 243,
                    frameHeight: 211
                });
                game.scene.scenes[pageNo].load.spritesheet('dracovershade', 'assets/level2/doll/overshade.png', {
                    frameWidth: 191,
                    frameHeight: 224
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstock', 'assets/level2/doll/stock.png', {
                    frameWidth: 191,
                    frameHeight: 362
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottom', 'assets/level2/doll/bottom.png', {
                    frameWidth: 218,
                    frameHeight: 375
                });
                game.scene.scenes[pageNo].load.spritesheet('dractop', 'assets/level2/doll/top.png', {
                    frameWidth: 196,
                    frameHeight: 175
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbag', 'assets/level2/doll/bag.png', {
                    frameWidth: 172,
                    frameHeight: 255
                });
                game.scene.scenes[pageNo].load.spritesheet('dracover', 'assets/level2/doll/over.png', {
                    frameWidth: 212,
                    frameHeight: 227
                });
                game.scene.scenes[pageNo].load.spritesheet('drachtop', 'assets/level2/doll/htop.png', {
                    frameWidth: 78,
                    frameHeight: 164
                });
                game.scene.scenes[pageNo].load.spritesheet('drachover', 'assets/level2/doll/hover.png', {
                    frameWidth: 113,
                    frameHeight: 189
                });
                //        game.scene.scenes[pageNo].load.spritesheet('dracmacc', 'assets/level2/doll/macc.png', {
                //            frameWidth: 135,
                //            frameHeight: 150
                //        });
                game.scene.scenes[pageNo].load.spritesheet('dracchain', 'assets/level2/doll/chain.png', {
                    frameWidth: 79,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('drachair', 'assets/level2/doll/hair.png', {
                    frameWidth: 241,
                    frameHeight: 240
                });
                game.scene.scenes[pageNo].load.spritesheet('dracacc', 'assets/level2/doll/acc.png', {
                    frameWidth: 154,
                    frameHeight: 363
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstud', 'assets/level2/doll/stud.png', {
                    frameWidth: 176,
                    frameHeight: 95
                });
                game.scene.scenes[pageNo].load.spritesheet('draccacc', 'assets/level2/doll/cacc.png', {
                    frameWidth: 183,
                    frameHeight: 145
                });
                game.scene.scenes[pageNo].load.spritesheet('dracglass', 'assets/level2/doll/glass.png', {
                    frameWidth: 128,
                    frameHeight: 83
                });
                game.scene.scenes[pageNo].load.spritesheet('dracfbag', 'assets/level2/doll/fbag.png', {
                    frameWidth: 110,
                    frameHeight: 85
                });

            } else if (level == 3) {
                game.scene.scenes[pageNo].load.spritesheet('dracbacc', 'assets/level2/doll/bacc.png', {
                    frameWidth: 162,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbbag', 'assets/level2/doll/bbag.png', {
                    frameWidth: 164,
                    frameHeight: 164
                });

                game.scene.scenes[pageNo].load.spritesheet('dracbhair', 'assets/level2/doll/bhair.png', {
                    frameWidth: 258,
                    frameHeight: 352
                });
                game.scene.scenes[pageNo].load.image('dracbody', 'assets/level2/doll/body.png');
                game.scene.scenes[pageNo].load.image('drachead', 'assets/level2/doll/head.png');
                game.scene.scenes[pageNo].load.image('drachand', 'assets/level2/doll/hand.png');

                game.scene.scenes[pageNo].load.image('dracebrow', 'assets/level2/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('draceyetop', 'assets/level2/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('draceye', 'assets/level2/doll/eye.png');
                game.scene.scenes[pageNo].load.image('draclips', 'assets/level2/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('draceblink', 'assets/level2/doll/eblink.png', {
                    frameWidth: 95,
                    frameHeight: 46
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottomshade', 'assets/level2/doll/bottomshade.png', {
                    frameWidth: 170,
                    frameHeight: 228
                });
                game.scene.scenes[pageNo].load.spritesheet('dractopshade', 'assets/level2/doll/topshade.png', {
                    frameWidth: 243,
                    frameHeight: 211
                });
                game.scene.scenes[pageNo].load.spritesheet('dracovershade', 'assets/level2/doll/overshade.png', {
                    frameWidth: 191,
                    frameHeight: 224
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstock', 'assets/level2/doll/stock.png', {
                    frameWidth: 191,
                    frameHeight: 362
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottom', 'assets/level2/doll/bottom.png', {
                    frameWidth: 218,
                    frameHeight: 375
                });
                game.scene.scenes[pageNo].load.spritesheet('dractop', 'assets/level2/doll/top.png', {
                    frameWidth: 196,
                    frameHeight: 175
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbag', 'assets/level2/doll/bag.png', {
                    frameWidth: 172,
                    frameHeight: 255
                });
                game.scene.scenes[pageNo].load.spritesheet('dracover', 'assets/level2/doll/over.png', {
                    frameWidth: 212,
                    frameHeight: 227
                });
                game.scene.scenes[pageNo].load.spritesheet('drachtop', 'assets/level2/doll/htop.png', {
                    frameWidth: 78,
                    frameHeight: 164
                });
                game.scene.scenes[pageNo].load.spritesheet('drachover', 'assets/level2/doll/hover.png', {
                    frameWidth: 113,
                    frameHeight: 189
                });
                //        game.scene.scenes[pageNo].load.spritesheet('dracmacc', 'assets/level2/doll/macc.png', {
                //            frameWidth: 135,
                //            frameHeight: 150
                //        });
                game.scene.scenes[pageNo].load.spritesheet('dracchain', 'assets/level2/doll/chain.png', {
                    frameWidth: 79,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('drachair', 'assets/level2/doll/hair.png', {
                    frameWidth: 241,
                    frameHeight: 240
                });
                game.scene.scenes[pageNo].load.spritesheet('dracacc', 'assets/level2/doll/acc.png', {
                    frameWidth: 154,
                    frameHeight: 363
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstud', 'assets/level2/doll/stud.png', {
                    frameWidth: 176,
                    frameHeight: 95
                });
                game.scene.scenes[pageNo].load.spritesheet('draccacc', 'assets/level2/doll/cacc.png', {
                    frameWidth: 183,
                    frameHeight: 145
                });
                game.scene.scenes[pageNo].load.spritesheet('dracglass', 'assets/level2/doll/glass.png', {
                    frameWidth: 128,
                    frameHeight: 83
                });
                game.scene.scenes[pageNo].load.spritesheet('dracfbag', 'assets/level2/doll/fbag.png', {
                    frameWidth: 110,
                    frameHeight: 85
                });

                game.scene.scenes[pageNo].load.spritesheet('clawbacc', 'assets/level3/doll/bacc.png', {
                    frameWidth: 184,
                    frameHeight: 132
                });


                game.scene.scenes[pageNo].load.spritesheet('clawbhair', 'assets/level3/doll/bhair.png', {
                    frameWidth: 300,
                    frameHeight: 313
                });
                game.scene.scenes[pageNo].load.image('clawbody', 'assets/level3/doll/body.png');
                game.scene.scenes[pageNo].load.image('clawhead', 'assets/level3/doll/head.png');
                //        game.scene.scenes[pageNo].load.image('clawhand', 'assets/level3/doll/hand.png');

                game.scene.scenes[pageNo].load.image('clawebrow', 'assets/level3/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('claweyetop', 'assets/level3/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('claweye', 'assets/level3/doll/eye.png');
                game.scene.scenes[pageNo].load.image('clawlips', 'assets/level3/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('claweblink', 'assets/level3/doll/eblink.png', {
                    frameWidth: 98,
                    frameHeight: 41
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbottomshade', 'assets/level3/doll/bottomshade.png', {
                    frameWidth: 186,
                    frameHeight: 222
                });
                game.scene.scenes[pageNo].load.spritesheet('clawtopshade', 'assets/level3/doll/topshade.png', {
                    frameWidth: 255,
                    frameHeight: 283
                });
                game.scene.scenes[pageNo].load.spritesheet('clawovershade', 'assets/level3/doll/overshade.png', {
                    frameWidth: 280,
                    frameHeight: 271
                });
                game.scene.scenes[pageNo].load.spritesheet('clawstock', 'assets/level3/doll/stock.png', {
                    frameWidth: 253,
                    frameHeight: 379
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbottom', 'assets/level3/doll/bottom.png', {
                    frameWidth: 288,
                    frameHeight: 339
                });
                game.scene.scenes[pageNo].load.spritesheet('clawtop', 'assets/level3/doll/top.png', {
                    frameWidth: 272,
                    frameHeight: 282
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbag', 'assets/level3/doll/bag.png', {
                    frameWidth: 129,
                    frameHeight: 163
                });
                game.scene.scenes[pageNo].load.spritesheet('clawover', 'assets/level3/doll/over.png', {
                    frameWidth: 264,
                    frameHeight: 259
                });
                game.scene.scenes[pageNo].load.spritesheet('clawhtop', 'assets/level3/doll/htop.png', {
                    frameWidth: 107,
                    frameHeight: 72
                });

                //        game.scene.scenes[pageNo].load.spritesheet('clawmacc', 'assets/level3/doll/macc.png', {
                //            frameWidth: 335,
                //            frameHeight: 346
                //        });
                game.scene.scenes[pageNo].load.spritesheet('clawchain', 'assets/level3/doll/chain.png', {
                    frameWidth: 90,
                    frameHeight: 76
                });
                game.scene.scenes[pageNo].load.spritesheet('clawhair', 'assets/level3/doll/hair.png', {
                    frameWidth: 240,
                    frameHeight: 196
                });
                game.scene.scenes[pageNo].load.spritesheet('clawacc', 'assets/level3/doll/acc.png', {
                    frameWidth: 323,
                    frameHeight: 349
                });
                game.scene.scenes[pageNo].load.spritesheet('clawstud', 'assets/level3/doll/stud.png', {
                    frameWidth: 161,
                    frameHeight: 74
                });
                game.scene.scenes[pageNo].load.spritesheet('clawcacc', 'assets/level3/doll/cacc.png', {
                    frameWidth: 207,
                    frameHeight: 142
                });
                game.scene.scenes[pageNo].load.spritesheet('clawglass', 'assets/level3/doll/glass.png', {
                    frameWidth: 126,
                    frameHeight: 72
                });

            } else if (level == 4) {
                game.scene.scenes[pageNo].load.spritesheet('dracbacc', 'assets/level2/doll/bacc.png', {
                    frameWidth: 162,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbbag', 'assets/level2/doll/bbag.png', {
                    frameWidth: 164,
                    frameHeight: 164
                });

                game.scene.scenes[pageNo].load.spritesheet('dracbhair', 'assets/level2/doll/bhair.png', {
                    frameWidth: 258,
                    frameHeight: 352
                });
                game.scene.scenes[pageNo].load.image('dracbody', 'assets/level2/doll/body.png');
                game.scene.scenes[pageNo].load.image('drachead', 'assets/level2/doll/head.png');
                game.scene.scenes[pageNo].load.image('drachand', 'assets/level2/doll/hand.png');

                game.scene.scenes[pageNo].load.image('dracebrow', 'assets/level2/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('draceyetop', 'assets/level2/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('draceye', 'assets/level2/doll/eye.png');
                game.scene.scenes[pageNo].load.image('draclips', 'assets/level2/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('draceblink', 'assets/level2/doll/eblink.png', {
                    frameWidth: 95,
                    frameHeight: 46
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottomshade', 'assets/level2/doll/bottomshade.png', {
                    frameWidth: 170,
                    frameHeight: 228
                });
                game.scene.scenes[pageNo].load.spritesheet('dractopshade', 'assets/level2/doll/topshade.png', {
                    frameWidth: 243,
                    frameHeight: 211
                });
                game.scene.scenes[pageNo].load.spritesheet('dracovershade', 'assets/level2/doll/overshade.png', {
                    frameWidth: 191,
                    frameHeight: 224
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstock', 'assets/level2/doll/stock.png', {
                    frameWidth: 191,
                    frameHeight: 362
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottom', 'assets/level2/doll/bottom.png', {
                    frameWidth: 218,
                    frameHeight: 375
                });
                game.scene.scenes[pageNo].load.spritesheet('dractop', 'assets/level2/doll/top.png', {
                    frameWidth: 196,
                    frameHeight: 175
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbag', 'assets/level2/doll/bag.png', {
                    frameWidth: 172,
                    frameHeight: 255
                });
                game.scene.scenes[pageNo].load.spritesheet('dracover', 'assets/level2/doll/over.png', {
                    frameWidth: 212,
                    frameHeight: 227
                });
                game.scene.scenes[pageNo].load.spritesheet('drachtop', 'assets/level2/doll/htop.png', {
                    frameWidth: 78,
                    frameHeight: 164
                });
                game.scene.scenes[pageNo].load.spritesheet('drachover', 'assets/level2/doll/hover.png', {
                    frameWidth: 113,
                    frameHeight: 189
                });
                //        game.scene.scenes[pageNo].load.spritesheet('dracmacc', 'assets/level2/doll/macc.png', {
                //            frameWidth: 135,
                //            frameHeight: 150
                //        });
                game.scene.scenes[pageNo].load.spritesheet('dracchain', 'assets/level2/doll/chain.png', {
                    frameWidth: 79,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('drachair', 'assets/level2/doll/hair.png', {
                    frameWidth: 241,
                    frameHeight: 240
                });
                game.scene.scenes[pageNo].load.spritesheet('dracacc', 'assets/level2/doll/acc.png', {
                    frameWidth: 154,
                    frameHeight: 363
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstud', 'assets/level2/doll/stud.png', {
                    frameWidth: 176,
                    frameHeight: 95
                });
                game.scene.scenes[pageNo].load.spritesheet('draccacc', 'assets/level2/doll/cacc.png', {
                    frameWidth: 183,
                    frameHeight: 145
                });
                game.scene.scenes[pageNo].load.spritesheet('dracglass', 'assets/level2/doll/glass.png', {
                    frameWidth: 128,
                    frameHeight: 83
                });
                game.scene.scenes[pageNo].load.spritesheet('dracfbag', 'assets/level2/doll/fbag.png', {
                    frameWidth: 110,
                    frameHeight: 85
                });

                game.scene.scenes[pageNo].load.spritesheet('clawbacc', 'assets/level3/doll/bacc.png', {
                    frameWidth: 184,
                    frameHeight: 132
                });


                game.scene.scenes[pageNo].load.spritesheet('clawbhair', 'assets/level3/doll/bhair.png', {
                    frameWidth: 300,
                    frameHeight: 313
                });
                game.scene.scenes[pageNo].load.image('clawbody', 'assets/level3/doll/body.png');
                game.scene.scenes[pageNo].load.image('clawhead', 'assets/level3/doll/head.png');
                //        game.scene.scenes[pageNo].load.image('clawhand', 'assets/level3/doll/hand.png');

                game.scene.scenes[pageNo].load.image('clawebrow', 'assets/level3/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('claweyetop', 'assets/level3/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('claweye', 'assets/level3/doll/eye.png');
                game.scene.scenes[pageNo].load.image('clawlips', 'assets/level3/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('claweblink', 'assets/level3/doll/eblink.png', {
                    frameWidth: 98,
                    frameHeight: 41
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbottomshade', 'assets/level3/doll/bottomshade.png', {
                    frameWidth: 186,
                    frameHeight: 222
                });
                game.scene.scenes[pageNo].load.spritesheet('clawtopshade', 'assets/level3/doll/topshade.png', {
                    frameWidth: 255,
                    frameHeight: 283
                });
                game.scene.scenes[pageNo].load.spritesheet('clawovershade', 'assets/level3/doll/overshade.png', {
                    frameWidth: 280,
                    frameHeight: 271
                });
                game.scene.scenes[pageNo].load.spritesheet('clawstock', 'assets/level3/doll/stock.png', {
                    frameWidth: 253,
                    frameHeight: 379
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbottom', 'assets/level3/doll/bottom.png', {
                    frameWidth: 288,
                    frameHeight: 339
                });
                game.scene.scenes[pageNo].load.spritesheet('clawtop', 'assets/level3/doll/top.png', {
                    frameWidth: 272,
                    frameHeight: 282
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbag', 'assets/level3/doll/bag.png', {
                    frameWidth: 129,
                    frameHeight: 163
                });
                game.scene.scenes[pageNo].load.spritesheet('clawover', 'assets/level3/doll/over.png', {
                    frameWidth: 264,
                    frameHeight: 259
                });
                game.scene.scenes[pageNo].load.spritesheet('clawhtop', 'assets/level3/doll/htop.png', {
                    frameWidth: 107,
                    frameHeight: 72
                });

                //        game.scene.scenes[pageNo].load.spritesheet('clawmacc', 'assets/level3/doll/macc.png', {
                //            frameWidth: 335,
                //            frameHeight: 346
                //        });
                game.scene.scenes[pageNo].load.spritesheet('clawchain', 'assets/level3/doll/chain.png', {
                    frameWidth: 90,
                    frameHeight: 76
                });
                game.scene.scenes[pageNo].load.spritesheet('clawhair', 'assets/level3/doll/hair.png', {
                    frameWidth: 240,
                    frameHeight: 196
                });
                game.scene.scenes[pageNo].load.spritesheet('clawacc', 'assets/level3/doll/acc.png', {
                    frameWidth: 323,
                    frameHeight: 349
                });
                game.scene.scenes[pageNo].load.spritesheet('clawstud', 'assets/level3/doll/stud.png', {
                    frameWidth: 161,
                    frameHeight: 74
                });
                game.scene.scenes[pageNo].load.spritesheet('clawcacc', 'assets/level3/doll/cacc.png', {
                    frameWidth: 207,
                    frameHeight: 142
                });
                game.scene.scenes[pageNo].load.spritesheet('clawglass', 'assets/level3/doll/glass.png', {
                    frameWidth: 126,
                    frameHeight: 72
                });

                game.scene.scenes[pageNo].load.spritesheet('hopebackhat', 'assets/level4/doll/bhacc.png', {
                    frameWidth: 180,
                    frameHeight: 99
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebagover', 'assets/level4/doll/bagover.png', {
                    frameWidth: 49,
                    frameHeight: 63
                });

                game.scene.scenes[pageNo].load.image('hopebody', 'assets/level4/doll/body.png');
                game.scene.scenes[pageNo].load.image('hopehead', 'assets/level4/doll/head.png');
                game.scene.scenes[pageNo].load.image('hopehand', 'assets/level4/doll/hand.png');

                game.scene.scenes[pageNo].load.image('hopeebrow', 'assets/level4/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('hopeeyetop', 'assets/level4/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('hopeeye', 'assets/level4/doll/eye.png');
                game.scene.scenes[pageNo].load.image('hopelips', 'assets/level4/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('hopeeblink', 'assets/level4/doll/eblink.png', {
                    frameWidth: 115,
                    frameHeight: 51
                });

                game.scene.scenes[pageNo].load.spritesheet('hopetop', 'assets/level4/doll/top.png', {
                    frameWidth: 153,
                    frameHeight: 230
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebottom', 'assets/level4/doll/bottom.png', {
                    frameWidth: 233,
                    frameHeight: 426
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeover', 'assets/level4/doll/over.png', {
                    frameWidth: 196,
                    frameHeight: 235
                });
                game.scene.scenes[pageNo].load.spritesheet('hopehair', 'assets/level4/doll/hair.png', {
                    frameWidth: 217,
                    frameHeight: 304
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebhair', 'assets/level4/doll/bhair.png', {
                    frameWidth: 225,
                    frameHeight: 453
                });
                game.scene.scenes[pageNo].load.spritesheet('hopechain', 'assets/level4/doll/chain.png', {
                    frameWidth: 58,
                    frameHeight: 62
                });
                game.scene.scenes[pageNo].load.spritesheet('hopestud', 'assets/level4/doll/stud.png', {
                    frameWidth: 134,
                    frameHeight: 72
                });


                game.scene.scenes[pageNo].load.spritesheet('hopeheadacc', 'assets/level4/doll/headacc.png', {
                    frameWidth: 172,
                    frameHeight: 118
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeacc', 'assets/level4/doll/acc.png', {
                    frameWidth: 236,
                    frameHeight: 463
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeglass', 'assets/level4/doll/glass.png', {
                    frameWidth: 108,
                    frameHeight: 58
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebottomshade', 'assets/level4/doll/bottomshade.png', {
                    frameWidth: 200,
                    frameHeight: 415
                });
                game.scene.scenes[pageNo].load.spritesheet('hopetopshade', 'assets/level4/doll/topshade.png', {
                    frameWidth: 166,
                    frameHeight: 235
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeovershade', 'assets/level4/doll/overshade.png', {
                    frameWidth: 188,
                    frameHeight: 229
                });


                game.scene.scenes[pageNo].load.spritesheet('hopebag', 'assets/level4/doll/bag.png', {
                    frameWidth: 260,
                    frameHeight: 391
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebbag', 'assets/level4/doll/bbag.png', {
                    frameWidth: 120,
                    frameHeight: 153
                });
                game.scene.scenes[pageNo].load.spritesheet('hopestock', 'assets/level4/doll/stock.png', {
                    frameWidth: 225,
                    frameHeight: 360
                });

                game.scene.scenes[pageNo].load.spritesheet('hopehover', 'assets/level4/doll/handover.png', {
                    frameWidth: 122,
                    frameHeight: 147
                });

                game.scene.scenes[pageNo].load.spritesheet('hopehtop', 'assets/level4/doll/handtop.png', {
                    frameWidth: 57,
                    frameHeight: 127
                });

            } else if (level == 5) {

                game.scene.scenes[pageNo].load.spritesheet('dracbacc', 'assets/level2/doll/bacc.png', {
                    frameWidth: 162,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbbag', 'assets/level2/doll/bbag.png', {
                    frameWidth: 164,
                    frameHeight: 164
                });

                game.scene.scenes[pageNo].load.spritesheet('dracbhair', 'assets/level2/doll/bhair.png', {
                    frameWidth: 258,
                    frameHeight: 352
                });
                game.scene.scenes[pageNo].load.image('dracbody', 'assets/level2/doll/body.png');
                game.scene.scenes[pageNo].load.image('drachead', 'assets/level2/doll/head.png');
                game.scene.scenes[pageNo].load.image('drachand', 'assets/level2/doll/hand.png');

                game.scene.scenes[pageNo].load.image('dracebrow', 'assets/level2/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('draceyetop', 'assets/level2/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('draceye', 'assets/level2/doll/eye.png');
                game.scene.scenes[pageNo].load.image('draclips', 'assets/level2/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('draceblink', 'assets/level2/doll/eblink.png', {
                    frameWidth: 95,
                    frameHeight: 46
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottomshade', 'assets/level2/doll/bottomshade.png', {
                    frameWidth: 170,
                    frameHeight: 228
                });
                game.scene.scenes[pageNo].load.spritesheet('dractopshade', 'assets/level2/doll/topshade.png', {
                    frameWidth: 243,
                    frameHeight: 211
                });
                game.scene.scenes[pageNo].load.spritesheet('dracovershade', 'assets/level2/doll/overshade.png', {
                    frameWidth: 191,
                    frameHeight: 224
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstock', 'assets/level2/doll/stock.png', {
                    frameWidth: 191,
                    frameHeight: 362
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottom', 'assets/level2/doll/bottom.png', {
                    frameWidth: 218,
                    frameHeight: 375
                });
                game.scene.scenes[pageNo].load.spritesheet('dractop', 'assets/level2/doll/top.png', {
                    frameWidth: 196,
                    frameHeight: 175
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbag', 'assets/level2/doll/bag.png', {
                    frameWidth: 172,
                    frameHeight: 255
                });
                game.scene.scenes[pageNo].load.spritesheet('dracover', 'assets/level2/doll/over.png', {
                    frameWidth: 212,
                    frameHeight: 227
                });
                game.scene.scenes[pageNo].load.spritesheet('drachtop', 'assets/level2/doll/htop.png', {
                    frameWidth: 78,
                    frameHeight: 164
                });
                game.scene.scenes[pageNo].load.spritesheet('drachover', 'assets/level2/doll/hover.png', {
                    frameWidth: 113,
                    frameHeight: 189
                });
                //        game.scene.scenes[pageNo].load.spritesheet('dracmacc', 'assets/level2/doll/macc.png', {
                //            frameWidth: 135,
                //            frameHeight: 150
                //        });
                game.scene.scenes[pageNo].load.spritesheet('dracchain', 'assets/level2/doll/chain.png', {
                    frameWidth: 79,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('drachair', 'assets/level2/doll/hair.png', {
                    frameWidth: 241,
                    frameHeight: 240
                });
                game.scene.scenes[pageNo].load.spritesheet('dracacc', 'assets/level2/doll/acc.png', {
                    frameWidth: 154,
                    frameHeight: 363
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstud', 'assets/level2/doll/stud.png', {
                    frameWidth: 176,
                    frameHeight: 95
                });
                game.scene.scenes[pageNo].load.spritesheet('draccacc', 'assets/level2/doll/cacc.png', {
                    frameWidth: 183,
                    frameHeight: 145
                });
                game.scene.scenes[pageNo].load.spritesheet('dracglass', 'assets/level2/doll/glass.png', {
                    frameWidth: 128,
                    frameHeight: 83
                });
                game.scene.scenes[pageNo].load.spritesheet('dracfbag', 'assets/level2/doll/fbag.png', {
                    frameWidth: 110,
                    frameHeight: 85
                });

                game.scene.scenes[pageNo].load.spritesheet('clawbacc', 'assets/level3/doll/bacc.png', {
                    frameWidth: 184,
                    frameHeight: 132
                });


                game.scene.scenes[pageNo].load.spritesheet('clawbhair', 'assets/level3/doll/bhair.png', {
                    frameWidth: 300,
                    frameHeight: 313
                });
                game.scene.scenes[pageNo].load.image('clawbody', 'assets/level3/doll/body.png');
                game.scene.scenes[pageNo].load.image('clawhead', 'assets/level3/doll/head.png');
                //        game.scene.scenes[pageNo].load.image('clawhand', 'assets/level3/doll/hand.png');

                game.scene.scenes[pageNo].load.image('clawebrow', 'assets/level3/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('claweyetop', 'assets/level3/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('claweye', 'assets/level3/doll/eye.png');
                game.scene.scenes[pageNo].load.image('clawlips', 'assets/level3/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('claweblink', 'assets/level3/doll/eblink.png', {
                    frameWidth: 98,
                    frameHeight: 41
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbottomshade', 'assets/level3/doll/bottomshade.png', {
                    frameWidth: 186,
                    frameHeight: 222
                });
                game.scene.scenes[pageNo].load.spritesheet('clawtopshade', 'assets/level3/doll/topshade.png', {
                    frameWidth: 255,
                    frameHeight: 283
                });
                game.scene.scenes[pageNo].load.spritesheet('clawovershade', 'assets/level3/doll/overshade.png', {
                    frameWidth: 280,
                    frameHeight: 271
                });
                game.scene.scenes[pageNo].load.spritesheet('clawstock', 'assets/level3/doll/stock.png', {
                    frameWidth: 253,
                    frameHeight: 379
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbottom', 'assets/level3/doll/bottom.png', {
                    frameWidth: 288,
                    frameHeight: 339
                });
                game.scene.scenes[pageNo].load.spritesheet('clawtop', 'assets/level3/doll/top.png', {
                    frameWidth: 272,
                    frameHeight: 282
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbag', 'assets/level3/doll/bag.png', {
                    frameWidth: 129,
                    frameHeight: 163
                });
                game.scene.scenes[pageNo].load.spritesheet('clawover', 'assets/level3/doll/over.png', {
                    frameWidth: 264,
                    frameHeight: 259
                });
                game.scene.scenes[pageNo].load.spritesheet('clawhtop', 'assets/level3/doll/htop.png', {
                    frameWidth: 107,
                    frameHeight: 72
                });

                //        game.scene.scenes[pageNo].load.spritesheet('clawmacc', 'assets/level3/doll/macc.png', {
                //            frameWidth: 335,
                //            frameHeight: 346
                //        });
                game.scene.scenes[pageNo].load.spritesheet('clawchain', 'assets/level3/doll/chain.png', {
                    frameWidth: 90,
                    frameHeight: 76
                });
                game.scene.scenes[pageNo].load.spritesheet('clawhair', 'assets/level3/doll/hair.png', {
                    frameWidth: 240,
                    frameHeight: 196
                });
                game.scene.scenes[pageNo].load.spritesheet('clawacc', 'assets/level3/doll/acc.png', {
                    frameWidth: 323,
                    frameHeight: 349
                });
                game.scene.scenes[pageNo].load.spritesheet('clawstud', 'assets/level3/doll/stud.png', {
                    frameWidth: 161,
                    frameHeight: 74
                });
                game.scene.scenes[pageNo].load.spritesheet('clawcacc', 'assets/level3/doll/cacc.png', {
                    frameWidth: 207,
                    frameHeight: 142
                });
                game.scene.scenes[pageNo].load.spritesheet('clawglass', 'assets/level3/doll/glass.png', {
                    frameWidth: 126,
                    frameHeight: 72
                });

                game.scene.scenes[pageNo].load.spritesheet('hopebackhat', 'assets/level4/doll/bhacc.png', {
                    frameWidth: 180,
                    frameHeight: 99
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebagover', 'assets/level4/doll/bagover.png', {
                    frameWidth: 49,
                    frameHeight: 63
                });

                game.scene.scenes[pageNo].load.image('hopebody', 'assets/level4/doll/body.png');
                game.scene.scenes[pageNo].load.image('hopehead', 'assets/level4/doll/head.png');
                game.scene.scenes[pageNo].load.image('hopehand', 'assets/level4/doll/hand.png');

                game.scene.scenes[pageNo].load.image('hopeebrow', 'assets/level4/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('hopeeyetop', 'assets/level4/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('hopeeye', 'assets/level4/doll/eye.png');
                game.scene.scenes[pageNo].load.image('hopelips', 'assets/level4/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('hopeeblink', 'assets/level4/doll/eblink.png', {
                    frameWidth: 115,
                    frameHeight: 51
                });

                game.scene.scenes[pageNo].load.spritesheet('hopetop', 'assets/level4/doll/top.png', {
                    frameWidth: 153,
                    frameHeight: 230
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebottom', 'assets/level4/doll/bottom.png', {
                    frameWidth: 233,
                    frameHeight: 426
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeover', 'assets/level4/doll/over.png', {
                    frameWidth: 196,
                    frameHeight: 235
                });
                game.scene.scenes[pageNo].load.spritesheet('hopehair', 'assets/level4/doll/hair.png', {
                    frameWidth: 217,
                    frameHeight: 304
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebhair', 'assets/level4/doll/bhair.png', {
                    frameWidth: 225,
                    frameHeight: 453
                });
                game.scene.scenes[pageNo].load.spritesheet('hopechain', 'assets/level4/doll/chain.png', {
                    frameWidth: 58,
                    frameHeight: 62
                });
                game.scene.scenes[pageNo].load.spritesheet('hopestud', 'assets/level4/doll/stud.png', {
                    frameWidth: 134,
                    frameHeight: 72
                });


                game.scene.scenes[pageNo].load.spritesheet('hopeheadacc', 'assets/level4/doll/headacc.png', {
                    frameWidth: 172,
                    frameHeight: 118
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeacc', 'assets/level4/doll/acc.png', {
                    frameWidth: 236,
                    frameHeight: 463
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeglass', 'assets/level4/doll/glass.png', {
                    frameWidth: 108,
                    frameHeight: 58
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebottomshade', 'assets/level4/doll/bottomshade.png', {
                    frameWidth: 200,
                    frameHeight: 415
                });
                game.scene.scenes[pageNo].load.spritesheet('hopetopshade', 'assets/level4/doll/topshade.png', {
                    frameWidth: 166,
                    frameHeight: 235
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeovershade', 'assets/level4/doll/overshade.png', {
                    frameWidth: 188,
                    frameHeight: 229
                });


                game.scene.scenes[pageNo].load.spritesheet('hopebag', 'assets/level4/doll/bag.png', {
                    frameWidth: 260,
                    frameHeight: 391
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebbag', 'assets/level4/doll/bbag.png', {
                    frameWidth: 120,
                    frameHeight: 153
                });
                game.scene.scenes[pageNo].load.spritesheet('hopestock', 'assets/level4/doll/stock.png', {
                    frameWidth: 225,
                    frameHeight: 360
                });

                game.scene.scenes[pageNo].load.spritesheet('hopehover', 'assets/level4/doll/handover.png', {
                    frameWidth: 122,
                    frameHeight: 147
                });

                game.scene.scenes[pageNo].load.spritesheet('hopehtop', 'assets/level4/doll/handtop.png', {
                    frameWidth: 57,
                    frameHeight: 127
                });

                game.scene.scenes[pageNo].load.spritesheet('jiminbhair', 'assets/level5/doll/bhair.png', {
                    frameWidth: 227,
                    frameHeight: 299
                });

                game.scene.scenes[pageNo].load.image('jiminbody', 'assets/level5/doll/body.png');
                game.scene.scenes[pageNo].load.image('jiminhead', 'assets/level5/doll/head.png');

                game.scene.scenes[pageNo].load.image('jiminebrow', 'assets/level5/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('jimineyetop', 'assets/level5/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('jimineye', 'assets/level5/doll/eye.png');
                game.scene.scenes[pageNo].load.image('jiminlips', 'assets/level5/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('jimineblink', 'assets/level5/doll/eblink.png', {
                    frameWidth: 106,
                    frameHeight: 48
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminhand', 'assets/level5/doll/hand.png', {
                    frameWidth: 192,
                    frameHeight: 219
                });

                game.scene.scenes[pageNo].load.spritesheet('jimintop', 'assets/level5/doll/top.png', {
                    frameWidth: 224,
                    frameHeight: 232
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminhandtop', 'assets/level5/doll/handtop.png', {
                    frameWidth: 174,
                    frameHeight: 129
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminbottom', 'assets/level5/doll/bottom.png', {
                    frameWidth: 264,
                    frameHeight: 439
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminover', 'assets/level5/doll/over.png', {
                    frameWidth: 237,
                    frameHeight: 237
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminhandover', 'assets/level5/doll/handover.png', {
                    frameWidth: 225,
                    frameHeight: 150
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminhair', 'assets/level5/doll/hair.png', {
                    frameWidth: 227,
                    frameHeight: 197
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminchain', 'assets/level5/doll/chain.png', {
                    frameWidth: 98,
                    frameHeight: 89
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminstud', 'assets/level5/doll/stud.png', {
                    frameWidth: 133,
                    frameHeight: 75
                });


                game.scene.scenes[pageNo].load.spritesheet('jiminacc', 'assets/level5/doll/acc.png', {
                    frameWidth: 181,
                    frameHeight: 471
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminheadacc', 'assets/level5/doll/headacc.png', {
                    frameWidth: 172,
                    frameHeight: 115
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminbottomshade', 'assets/level5/doll/bottomshade.png', {
                    frameWidth: 199,
                    frameHeight: 438
                });
                game.scene.scenes[pageNo].load.spritesheet('jimintopshade', 'assets/level5/doll/topshade.png', {
                    frameWidth: 220,
                    frameHeight: 229
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminovershade', 'assets/level5/doll/overshade.png', {
                    frameWidth: 152,
                    frameHeight: 224
                });

                game.scene.scenes[pageNo].load.spritesheet('jiminhairshade', 'assets/level5/doll/hairshade.png', {
                    frameWidth: 117,
                    frameHeight: 80
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminglass', 'assets/level5/doll/glass.png', {
                    frameWidth: 114,
                    frameHeight: 72
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminbag', 'assets/level5/doll/bag.png', {
                    frameWidth: 145,
                    frameHeight: 166
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminstock', 'assets/level5/doll/stock.png', {
                    frameWidth: 203,
                    frameHeight: 396
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminbacc', 'assets/level5/doll/bacc.png', {
                    frameWidth: 151,
                    frameHeight: 134
                });

            } else if (level == 6 || level == 7) {

                game.scene.scenes[pageNo].load.spritesheet('dracbacc', 'assets/level2/doll/bacc.png', {
                    frameWidth: 162,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbbag', 'assets/level2/doll/bbag.png', {
                    frameWidth: 164,
                    frameHeight: 164
                });

                game.scene.scenes[pageNo].load.spritesheet('dracbhair', 'assets/level2/doll/bhair.png', {
                    frameWidth: 258,
                    frameHeight: 352
                });
                game.scene.scenes[pageNo].load.image('dracbody', 'assets/level2/doll/body.png');
                game.scene.scenes[pageNo].load.image('drachead', 'assets/level2/doll/head.png');
                game.scene.scenes[pageNo].load.image('drachand', 'assets/level2/doll/hand.png');

                game.scene.scenes[pageNo].load.image('dracebrow', 'assets/level2/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('draceyetop', 'assets/level2/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('draceye', 'assets/level2/doll/eye.png');
                game.scene.scenes[pageNo].load.image('draclips', 'assets/level2/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('draceblink', 'assets/level2/doll/eblink.png', {
                    frameWidth: 95,
                    frameHeight: 46
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottomshade', 'assets/level2/doll/bottomshade.png', {
                    frameWidth: 170,
                    frameHeight: 228
                });
                game.scene.scenes[pageNo].load.spritesheet('dractopshade', 'assets/level2/doll/topshade.png', {
                    frameWidth: 243,
                    frameHeight: 211
                });
                game.scene.scenes[pageNo].load.spritesheet('dracovershade', 'assets/level2/doll/overshade.png', {
                    frameWidth: 191,
                    frameHeight: 224
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstock', 'assets/level2/doll/stock.png', {
                    frameWidth: 191,
                    frameHeight: 362
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbottom', 'assets/level2/doll/bottom.png', {
                    frameWidth: 218,
                    frameHeight: 375
                });
                game.scene.scenes[pageNo].load.spritesheet('dractop', 'assets/level2/doll/top.png', {
                    frameWidth: 196,
                    frameHeight: 175
                });
                game.scene.scenes[pageNo].load.spritesheet('dracbag', 'assets/level2/doll/bag.png', {
                    frameWidth: 172,
                    frameHeight: 255
                });
                game.scene.scenes[pageNo].load.spritesheet('dracover', 'assets/level2/doll/over.png', {
                    frameWidth: 212,
                    frameHeight: 227
                });
                game.scene.scenes[pageNo].load.spritesheet('drachtop', 'assets/level2/doll/htop.png', {
                    frameWidth: 78,
                    frameHeight: 164
                });
                game.scene.scenes[pageNo].load.spritesheet('drachover', 'assets/level2/doll/hover.png', {
                    frameWidth: 113,
                    frameHeight: 189
                });
                //        game.scene.scenes[pageNo].load.spritesheet('dracmacc', 'assets/level2/doll/macc.png', {
                //            frameWidth: 135,
                //            frameHeight: 150
                //        });
                game.scene.scenes[pageNo].load.spritesheet('dracchain', 'assets/level2/doll/chain.png', {
                    frameWidth: 79,
                    frameHeight: 94
                });
                game.scene.scenes[pageNo].load.spritesheet('drachair', 'assets/level2/doll/hair.png', {
                    frameWidth: 241,
                    frameHeight: 240
                });
                game.scene.scenes[pageNo].load.spritesheet('dracacc', 'assets/level2/doll/acc.png', {
                    frameWidth: 154,
                    frameHeight: 363
                });
                game.scene.scenes[pageNo].load.spritesheet('dracstud', 'assets/level2/doll/stud.png', {
                    frameWidth: 176,
                    frameHeight: 95
                });
                game.scene.scenes[pageNo].load.spritesheet('draccacc', 'assets/level2/doll/cacc.png', {
                    frameWidth: 183,
                    frameHeight: 145
                });
                game.scene.scenes[pageNo].load.spritesheet('dracglass', 'assets/level2/doll/glass.png', {
                    frameWidth: 128,
                    frameHeight: 83
                });
                game.scene.scenes[pageNo].load.spritesheet('dracfbag', 'assets/level2/doll/fbag.png', {
                    frameWidth: 110,
                    frameHeight: 85
                });

                game.scene.scenes[pageNo].load.spritesheet('clawbacc', 'assets/level3/doll/bacc.png', {
                    frameWidth: 184,
                    frameHeight: 132
                });


                game.scene.scenes[pageNo].load.spritesheet('clawbhair', 'assets/level3/doll/bhair.png', {
                    frameWidth: 300,
                    frameHeight: 313
                });
                game.scene.scenes[pageNo].load.image('clawbody', 'assets/level3/doll/body.png');
                game.scene.scenes[pageNo].load.image('clawhead', 'assets/level3/doll/head.png');
                //        game.scene.scenes[pageNo].load.image('clawhand', 'assets/level3/doll/hand.png');

                game.scene.scenes[pageNo].load.image('clawebrow', 'assets/level3/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('claweyetop', 'assets/level3/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('claweye', 'assets/level3/doll/eye.png');
                game.scene.scenes[pageNo].load.image('clawlips', 'assets/level3/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('claweblink', 'assets/level3/doll/eblink.png', {
                    frameWidth: 98,
                    frameHeight: 41
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbottomshade', 'assets/level3/doll/bottomshade.png', {
                    frameWidth: 186,
                    frameHeight: 222
                });
                game.scene.scenes[pageNo].load.spritesheet('clawtopshade', 'assets/level3/doll/topshade.png', {
                    frameWidth: 255,
                    frameHeight: 283
                });
                game.scene.scenes[pageNo].load.spritesheet('clawovershade', 'assets/level3/doll/overshade.png', {
                    frameWidth: 280,
                    frameHeight: 271
                });
                game.scene.scenes[pageNo].load.spritesheet('clawstock', 'assets/level3/doll/stock.png', {
                    frameWidth: 253,
                    frameHeight: 379
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbottom', 'assets/level3/doll/bottom.png', {
                    frameWidth: 288,
                    frameHeight: 339
                });
                game.scene.scenes[pageNo].load.spritesheet('clawtop', 'assets/level3/doll/top.png', {
                    frameWidth: 272,
                    frameHeight: 282
                });
                game.scene.scenes[pageNo].load.spritesheet('clawbag', 'assets/level3/doll/bag.png', {
                    frameWidth: 129,
                    frameHeight: 163
                });
                game.scene.scenes[pageNo].load.spritesheet('clawover', 'assets/level3/doll/over.png', {
                    frameWidth: 264,
                    frameHeight: 259
                });
                game.scene.scenes[pageNo].load.spritesheet('clawhtop', 'assets/level3/doll/htop.png', {
                    frameWidth: 107,
                    frameHeight: 72
                });

                //        game.scene.scenes[pageNo].load.spritesheet('clawmacc', 'assets/level3/doll/macc.png', {
                //            frameWidth: 335,
                //            frameHeight: 346
                //        });
                game.scene.scenes[pageNo].load.spritesheet('clawchain', 'assets/level3/doll/chain.png', {
                    frameWidth: 90,
                    frameHeight: 76
                });
                game.scene.scenes[pageNo].load.spritesheet('clawhair', 'assets/level3/doll/hair.png', {
                    frameWidth: 240,
                    frameHeight: 196
                });
                game.scene.scenes[pageNo].load.spritesheet('clawacc', 'assets/level3/doll/acc.png', {
                    frameWidth: 323,
                    frameHeight: 349
                });
                game.scene.scenes[pageNo].load.spritesheet('clawstud', 'assets/level3/doll/stud.png', {
                    frameWidth: 161,
                    frameHeight: 74
                });
                game.scene.scenes[pageNo].load.spritesheet('clawcacc', 'assets/level3/doll/cacc.png', {
                    frameWidth: 207,
                    frameHeight: 142
                });
                game.scene.scenes[pageNo].load.spritesheet('clawglass', 'assets/level3/doll/glass.png', {
                    frameWidth: 126,
                    frameHeight: 72
                });

                game.scene.scenes[pageNo].load.spritesheet('hopebackhat', 'assets/level4/doll/bhacc.png', {
                    frameWidth: 180,
                    frameHeight: 99
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebagover', 'assets/level4/doll/bagover.png', {
                    frameWidth: 49,
                    frameHeight: 63
                });

                game.scene.scenes[pageNo].load.image('hopebody', 'assets/level4/doll/body.png');
                game.scene.scenes[pageNo].load.image('hopehead', 'assets/level4/doll/head.png');
                game.scene.scenes[pageNo].load.image('hopehand', 'assets/level4/doll/hand.png');

                game.scene.scenes[pageNo].load.image('hopeebrow', 'assets/level4/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('hopeeyetop', 'assets/level4/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('hopeeye', 'assets/level4/doll/eye.png');
                game.scene.scenes[pageNo].load.image('hopelips', 'assets/level4/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('hopeeblink', 'assets/level4/doll/eblink.png', {
                    frameWidth: 115,
                    frameHeight: 51
                });

                game.scene.scenes[pageNo].load.spritesheet('hopetop', 'assets/level4/doll/top.png', {
                    frameWidth: 153,
                    frameHeight: 230
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebottom', 'assets/level4/doll/bottom.png', {
                    frameWidth: 233,
                    frameHeight: 426
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeover', 'assets/level4/doll/over.png', {
                    frameWidth: 196,
                    frameHeight: 235
                });
                game.scene.scenes[pageNo].load.spritesheet('hopehair', 'assets/level4/doll/hair.png', {
                    frameWidth: 217,
                    frameHeight: 304
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebhair', 'assets/level4/doll/bhair.png', {
                    frameWidth: 225,
                    frameHeight: 453
                });
                game.scene.scenes[pageNo].load.spritesheet('hopechain', 'assets/level4/doll/chain.png', {
                    frameWidth: 58,
                    frameHeight: 62
                });
                game.scene.scenes[pageNo].load.spritesheet('hopestud', 'assets/level4/doll/stud.png', {
                    frameWidth: 134,
                    frameHeight: 72
                });


                game.scene.scenes[pageNo].load.spritesheet('hopeheadacc', 'assets/level4/doll/headacc.png', {
                    frameWidth: 172,
                    frameHeight: 118
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeacc', 'assets/level4/doll/acc.png', {
                    frameWidth: 236,
                    frameHeight: 463
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeglass', 'assets/level4/doll/glass.png', {
                    frameWidth: 108,
                    frameHeight: 58
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebottomshade', 'assets/level4/doll/bottomshade.png', {
                    frameWidth: 200,
                    frameHeight: 415
                });
                game.scene.scenes[pageNo].load.spritesheet('hopetopshade', 'assets/level4/doll/topshade.png', {
                    frameWidth: 166,
                    frameHeight: 235
                });
                game.scene.scenes[pageNo].load.spritesheet('hopeovershade', 'assets/level4/doll/overshade.png', {
                    frameWidth: 188,
                    frameHeight: 229
                });


                game.scene.scenes[pageNo].load.spritesheet('hopebag', 'assets/level4/doll/bag.png', {
                    frameWidth: 260,
                    frameHeight: 391
                });
                game.scene.scenes[pageNo].load.spritesheet('hopebbag', 'assets/level4/doll/bbag.png', {
                    frameWidth: 120,
                    frameHeight: 153
                });
                game.scene.scenes[pageNo].load.spritesheet('hopestock', 'assets/level4/doll/stock.png', {
                    frameWidth: 225,
                    frameHeight: 360
                });

                game.scene.scenes[pageNo].load.spritesheet('hopehover', 'assets/level4/doll/handover.png', {
                    frameWidth: 122,
                    frameHeight: 147
                });

                game.scene.scenes[pageNo].load.spritesheet('hopehtop', 'assets/level4/doll/handtop.png', {
                    frameWidth: 57,
                    frameHeight: 127
                });

                game.scene.scenes[pageNo].load.spritesheet('jiminbhair', 'assets/level5/doll/bhair.png', {
                    frameWidth: 227,
                    frameHeight: 299
                });

                game.scene.scenes[pageNo].load.image('jiminbody', 'assets/level5/doll/body.png');
                game.scene.scenes[pageNo].load.image('jiminhead', 'assets/level5/doll/head.png');

                game.scene.scenes[pageNo].load.image('jiminebrow', 'assets/level5/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('jimineyetop', 'assets/level5/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('jimineye', 'assets/level5/doll/eye.png');
                game.scene.scenes[pageNo].load.image('jiminlips', 'assets/level5/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('jimineblink', 'assets/level5/doll/eblink.png', {
                    frameWidth: 106,
                    frameHeight: 48
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminhand', 'assets/level5/doll/hand.png', {
                    frameWidth: 192,
                    frameHeight: 219
                });

                game.scene.scenes[pageNo].load.spritesheet('jimintop', 'assets/level5/doll/top.png', {
                    frameWidth: 224,
                    frameHeight: 232
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminhandtop', 'assets/level5/doll/handtop.png', {
                    frameWidth: 174,
                    frameHeight: 129
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminbottom', 'assets/level5/doll/bottom.png', {
                    frameWidth: 264,
                    frameHeight: 439
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminover', 'assets/level5/doll/over.png', {
                    frameWidth: 237,
                    frameHeight: 237
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminhandover', 'assets/level5/doll/handover.png', {
                    frameWidth: 225,
                    frameHeight: 150
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminhair', 'assets/level5/doll/hair.png', {
                    frameWidth: 227,
                    frameHeight: 197
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminchain', 'assets/level5/doll/chain.png', {
                    frameWidth: 98,
                    frameHeight: 89
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminstud', 'assets/level5/doll/stud.png', {
                    frameWidth: 133,
                    frameHeight: 75
                });


                game.scene.scenes[pageNo].load.spritesheet('jiminacc', 'assets/level5/doll/acc.png', {
                    frameWidth: 181,
                    frameHeight: 471
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminheadacc', 'assets/level5/doll/headacc.png', {
                    frameWidth: 172,
                    frameHeight: 115
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminbottomshade', 'assets/level5/doll/bottomshade.png', {
                    frameWidth: 199,
                    frameHeight: 438
                });
                game.scene.scenes[pageNo].load.spritesheet('jimintopshade', 'assets/level5/doll/topshade.png', {
                    frameWidth: 220,
                    frameHeight: 229
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminovershade', 'assets/level5/doll/overshade.png', {
                    frameWidth: 152,
                    frameHeight: 224
                });

                game.scene.scenes[pageNo].load.spritesheet('jiminhairshade', 'assets/level5/doll/hairshade.png', {
                    frameWidth: 117,
                    frameHeight: 80
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminglass', 'assets/level5/doll/glass.png', {
                    frameWidth: 114,
                    frameHeight: 72
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminbag', 'assets/level5/doll/bag.png', {
                    frameWidth: 145,
                    frameHeight: 166
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminstock', 'assets/level5/doll/stock.png', {
                    frameWidth: 203,
                    frameHeight: 396
                });
                game.scene.scenes[pageNo].load.spritesheet('jiminbacc', 'assets/level5/doll/bacc.png', {
                    frameWidth: 151,
                    frameHeight: 134
                });

                game.scene.scenes[pageNo].load.spritesheet('vbhair', 'assets/level6/doll/bhair.png', {
                    frameWidth: 298,
                    frameHeight: 241
                });

                game.scene.scenes[pageNo].load.image('vbody', 'assets/level6/doll/body.png');
                game.scene.scenes[pageNo].load.image('vhead', 'assets/level6/doll/head.png');

                game.scene.scenes[pageNo].load.image('vebrow', 'assets/level6/doll/ebrow.png');
                game.scene.scenes[pageNo].load.image('veyetop', 'assets/level6/doll/eyetop.png');
                game.scene.scenes[pageNo].load.image('veye', 'assets/level6/doll/eye.png');
                game.scene.scenes[pageNo].load.image('vlips', 'assets/level6/doll/lips.png');

                game.scene.scenes[pageNo].load.spritesheet('veblink', 'assets/level6/doll/eblink.png', {
                    frameWidth: 96,
                    frameHeight: 43
                });

                game.scene.scenes[pageNo].load.spritesheet('vtop', 'assets/level6/doll/top.png', {
                    frameWidth: 150,
                    frameHeight: 158
                });
                game.scene.scenes[pageNo].load.spritesheet('vhtop', 'assets/level6/doll/htop.png', {
                    frameWidth: 132,
                    frameHeight: 258
                });
                game.scene.scenes[pageNo].load.spritesheet('vbhtop', 'assets/level6/doll/bhtop.png', {
                    frameWidth: 69,
                    frameHeight: 51
                });
                game.scene.scenes[pageNo].load.spritesheet('vbottom', 'assets/level6/doll/bottom.png', {
                    frameWidth: 215,
                    frameHeight: 434
                });
                game.scene.scenes[pageNo].load.spritesheet('vover', 'assets/level6/doll/over.png', {
                    frameWidth: 192,
                    frameHeight: 247
                });
                game.scene.scenes[pageNo].load.spritesheet('vhover', 'assets/level6/doll/hover.png', {
                    frameWidth: 129,
                    frameHeight: 254
                });
                game.scene.scenes[pageNo].load.spritesheet('vbhover', 'assets/level6/doll/bhover.png', {
                    frameWidth: 73,
                    frameHeight: 131
                });
                game.scene.scenes[pageNo].load.spritesheet('vhair', 'assets/level6/doll/hair.png', {
                    frameWidth: 259,
                    frameHeight: 292
                });
                game.scene.scenes[pageNo].load.spritesheet('vchain', 'assets/level6/doll/chain.png', {
                    frameWidth: 65,
                    frameHeight: 65
                });
                game.scene.scenes[pageNo].load.spritesheet('vstud', 'assets/level6/doll/stud.png', {
                    frameWidth: 136,
                    frameHeight: 76
                });


                game.scene.scenes[pageNo].load.spritesheet('vheadacc', 'assets/level6/doll/headacc.png', {
                    frameWidth: 158,
                    frameHeight: 124
                });
                game.scene.scenes[pageNo].load.spritesheet('vacc', 'assets/level6/doll/acc.png', {
                    frameWidth: 219,
                    frameHeight: 495
                });
                game.scene.scenes[pageNo].load.spritesheet('vbheadacc', 'assets/level6/doll/bhacc.png', {
                    frameWidth: 164,
                    frameHeight: 85
                });
                game.scene.scenes[pageNo].load.spritesheet('vglass', 'assets/level6/doll/glass.png', {
                    frameWidth: 117,
                    frameHeight: 72
                });
                game.scene.scenes[pageNo].load.spritesheet('vhand', 'assets/level6/doll/hand.png', {
                    frameWidth: 145,
                    frameHeight: 307
                });
                game.scene.scenes[pageNo].load.spritesheet('vstock', 'assets/level6/doll/stock.png', {
                    frameWidth: 209,
                    frameHeight: 390
                });
                game.scene.scenes[pageNo].load.spritesheet('vbottomshade', 'assets/level6/doll/bottomshade.png', {
                    frameWidth: 195,
                    frameHeight: 347
                });
                game.scene.scenes[pageNo].load.spritesheet('vtopshade', 'assets/level6/doll/topshade.png', {
                    frameWidth: 167,
                    frameHeight: 154
                });
                game.scene.scenes[pageNo].load.spritesheet('vhtopshade', 'assets/level6/doll/htopshade.png', {
                    frameWidth: 94,
                    frameHeight: 172
                });
                game.scene.scenes[pageNo].load.spritesheet('vovershade', 'assets/level6/doll/overshade.png', {
                    frameWidth: 167,
                    frameHeight: 240
                });
                game.scene.scenes[pageNo].load.spritesheet('vhovershade', 'assets/level6/doll/hovershade.png', {
                    frameWidth: 76,
                    frameHeight: 122
                });

                game.scene.scenes[pageNo].load.spritesheet('vbag', 'assets/level6/doll/bag.png', {
                    frameWidth: 157,
                    frameHeight: 173
                });

            }

        }




        //endbackground
        this.load.image('endbackground', 'assets/endscreen/background.jpg');

        //titlescreen
        this.load.image('titlebackground', 'assets/titlescreen/background.jpg');
        this.load.image('titlefront', 'assets/titlescreen/front.png');
        this.load.setPath('assets/titlescreen');
        this.load.spine('title-animation', 'title-animation.json', 'title-animation.atlas');
        this.load.setPath('assets/titlescreen/transition');
        //transition
        this.load.setPath('assets/titlescreen/transition');
        this.load.spine('trans', 'obj1.json', 'obj1.atlas');


        this.load.start();
    }
});


var dollIn = false
var settingval = false
var startgame2 = false
var adcountstart1 = 0
var adcountstart2 = 0
var adcountstart3 = 0
var adcountstart4 = 0
var adcountstart5 = 0
var adcountstart6 = 0
soundcheck = true
soundstart = 0

var lcount = 0
var lcount1 = 0
var lcount2 = 0
var lcount3 = 0
var lcount4 = 0
var lcount5 = 0
var lcount6 = 0
var lcount7 = 0
var lcount8 = 0
var lcount9 = 0
var levelfinish = false
var darr1 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var darr2 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var darr3 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var darr4 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var darr5 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var darr6 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var darr7 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

var marr1 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var marr2 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var marr3 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var marr4 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var marr5 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var marr6 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var esarr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
var lesarr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

var titlescreen = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function titlescreen() {
        Phaser.Scene.call(this, {
            key: 'titlescreen'
        });
    },
    preload: function () {
        pageNo = 2
        loadFinish = false
        dollIn = false
        startgame2 = false
        settingval = false
        levelfinish = false
        soundcheck = true
        lcount = 0
        lcount1 = 0
        lcount2 = 0
        lcount3 = 0
        lcount4 = 0
        lcount5 = 0
        lcount6 = 0
        lcount7 = 0
        lcount8 = 0
        lcount9 = 0
        adcountstart1 = 0
        adcountstart2 = 0
        adcountstart3 = 0
        adcountstart4 = 0
        adcountstart5 = 0
        adcountstart6 = 0
       
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }

        this.cameras.main.setBounds(0, 0, world.width, world.height)

        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        titlebackground = this.add.image(0, 0, 'titlebackground').setOrigin(0, 0)
        titlebackground.x = safeArea.x - 300
        titlebody1 = this.add.image(31, 80, 'titlebody1').setOrigin(0, 0)
        titleeblink1 = this.add.sprite(96, 137, 'titleeblink1').setOrigin(0, 0)
        titlehair1 = this.add.sprite(31, 80, 'titlehair1').setOrigin(0, 0)

        titledollgroup1 = this.add.container()
        titledollgroup1.add(titlebody1)
        titledollgroup1.add(titleeblink1)
        titledollgroup1.add(titlehair1)

        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 200,
            callback: titledollgroup1animation11,
            callbackScope: this
        })

        function titledollgroup1animation11() {
            titleeblink1.setFrame(esarr[0] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 100,
                callback: titledollgroup1animation12,
                callbackScope: this
            })
        }

        function titledollgroup1animation12() {
            titleeblink1.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 4500,
                callback: titledollgroup1animation11,
                callbackScope: this
            })
        }
        titlebody2 = this.add.image(199, 87, 'titlebody2').setOrigin(0, 0)
        titleeblink2 = this.add.sprite(269, 142, 'titleeblink2').setOrigin(0, 0)
        titlehair2 = this.add.sprite(213, 56, 'titlehair2').setOrigin(0, 0)

        titledollgroup2 = this.add.container()
        titledollgroup2.add(titlebody2)
        titledollgroup2.add(titleeblink2)
        titledollgroup2.add(titlehair2)

        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 400,
            callback: titledollgroup2animation11,
            callbackScope: this
        })

        function titledollgroup2animation11() {
            titleeblink2.setFrame(esarr[1] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 100,
                callback: titledollgroup2animation12,
                callbackScope: this
            })
        }

        function titledollgroup2animation12() {
            titleeblink2.setFrame(esarr[1])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 2300,
                callback: titledollgroup2animation11,
                callbackScope: this
            })
        }

        titlebody3 = this.add.image(-28, 79, 'titlebody3').setOrigin(0, 0)
        titleeblink3 = this.add.sprite(100, 144, 'titleeblink3').setOrigin(0, 0)
        titlehair3 = this.add.sprite(-40, 79, 'titlehair3').setOrigin(0, 0)

        titledollgroup3 = this.add.container()
        titledollgroup3.add(titlebody3)
        titledollgroup3.add(titleeblink3)
        titledollgroup3.add(titlehair3)

        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 800,
            callback: titledollgroup3animation11,
            callbackScope: this
        })

        function titledollgroup3animation11() {
            titleeblink3.setFrame(esarr[2] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 100,
                callback: titledollgroup3animation12,
                callbackScope: this
            })
        }

        function titledollgroup3animation12() {
            titleeblink3.setFrame(esarr[2])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 2300,
                callback: titledollgroup3animation11,
                callbackScope: this
            })
        }

        titlebody4 = this.add.image(206, 70, 'titlebody4').setOrigin(0, 0)
        titleeblink4 = this.add.sprite(268, 144, 'titleeblink4').setOrigin(0, 0)
        titlehair4 = this.add.sprite(206, 70, 'titlehair4').setOrigin(0, 0)

        titledollgroup4 = this.add.container()
        titledollgroup4.add(titlebody4)
        titledollgroup4.add(titleeblink4)
        titledollgroup4.add(titlehair4)

        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 1000,
            callback: titledollgroup4animation11,
            callbackScope: this
        })

        function titledollgroup4animation11() {
            titleeblink4.setFrame(esarr[2] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 100,
                callback: titledollgroup4animation12,
                callbackScope: this
            })
        }

        function titledollgroup4animation12() {
            titleeblink4.setFrame(esarr[2])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 4500,
                callback: titledollgroup4animation11,
                callbackScope: this
            })
        }
        titlebody5 = this.add.image(0, 72, 'titlebody5').setOrigin(0, 0)
        titleeblink5 = this.add.sprite(54, 139, 'titleeblink5').setOrigin(0, 0)
        titlehair5 = this.add.sprite(0, 72, 'titlehair5').setOrigin(0, 0)

        titledollgroup5 = this.add.container()
        titledollgroup5.add(titlebody5)
        titledollgroup5.add(titleeblink5)
        titledollgroup5.add(titlehair5)

        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 1200,
            callback: titledollgroup5animation11,
            callbackScope: this
        })

        function titledollgroup5animation11() {
            titleeblink5.setFrame(esarr[2] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 100,
                callback: titledollgroup5animation12,
                callbackScope: this
            })
        }

        function titledollgroup5animation12() {
            titleeblink5.setFrame(esarr[2])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 2300,
                callback: titledollgroup5animation11,
                callbackScope: this
            })
        }

        titlebody6 = this.add.image(192, 68, 'titlebody6').setOrigin(0, 0)
        titleeblink6 = this.add.sprite(265, 127, 'titleeblink6').setOrigin(0, 0)
        titlehair6 = this.add.sprite(208, 62, 'titlehair6').setOrigin(0, 0)

        titledollgroup6 = this.add.container()
        titledollgroup6.add(titlebody6)
        titledollgroup6.add(titleeblink6)
        titledollgroup6.add(titlehair6)

        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 1400,
            callback: titledollgroup6animation11,
            callbackScope: this
        })

        function titledollgroup6animation11() {
            titleeblink6.setFrame(esarr[2] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 100,
                callback: titledollgroup6animation12,
                callbackScope: this
            })
        }

        function titledollgroup6animation12() {
            titleeblink6.setFrame(esarr[2])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 4500,
                callback: titledollgroup6animation11,
                callbackScope: this
            })
        }




        titledollcontainer = this.add.container()

        titledollcontainer.add(titledollgroup6)
        titledollcontainer.add(titledollgroup5)
        titledollcontainer.add(titledollgroup4)
        titledollcontainer.add(titledollgroup3)
        titledollcontainer.add(titledollgroup2)
        titledollcontainer.add(titledollgroup1)

        //        titledollcontainer.x = safeArea.x


        titledollcontainer.x = -1200

        titledollgroup1.visible = false
        titledollgroup2.visible = false
        titledollgroup3.visible = false
        titledollgroup4.visible = false
        titledollgroup5.visible = false
        titledollgroup6.visible = false

        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 1500,
            callback: titledollanimation1,
            callbackScope: this
        })

        function titledollanimation1() {
            titledollgroup1.visible = true
            titledollgroup2.visible = true
            titledollgroup3.visible = false
            titledollgroup4.visible = false
            titledollgroup5.visible = false
            titledollgroup6.visible = false

            game.scene.scenes[pageNo].tweens.add({
                targets: titledollcontainer,
                x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
                ease: 'Back.easeOut',
                duration: 600,
                onComplete: titledollanimation2,
                callbackScope: this
            });
        }

        function titledollanimation2() {
            titledollcontainer.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            game.scene.scenes[pageNo].tweens.add({
                targets: titledollcontainer,
                x: -1200,
                ease: 'Back.easeIn',
                duration: 600,
                delay: 2000,
                onComplete: titledollanimation3,
                callbackScope: this

            });
        }
        //
        function titledollanimation3() {
            titledollgroup1.visible = false
            titledollgroup2.visible = false
            titledollgroup3.visible = true
            titledollgroup4.visible = true
            titledollgroup5.visible = false
            titledollgroup6.visible = false

            game.scene.scenes[pageNo].tweens.add({
                targets: titledollcontainer,
                x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
                ease: 'Back.easeOut',
                duration: 600,
                onComplete: titledollanimation4,
                callbackScope: this
            });
        }

        function titledollanimation4() {
            titledollcontainer.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            game.scene.scenes[pageNo].tweens.add({
                targets: titledollcontainer,
                x: -1200,
                ease: 'Back.easeIn',
                duration: 600,
                delay: 2000,
                onComplete: titledollanimation5,
                callbackScope: this
            });
        }
        //
        function titledollanimation5() {
            titledollgroup1.visible = false
            titledollgroup2.visible = false
            titledollgroup3.visible = false
            titledollgroup4.visible = false
            titledollgroup5.visible = true
            titledollgroup6.visible = true

            game.scene.scenes[pageNo].tweens.add({
                targets: titledollcontainer,
                x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
                ease: 'Back.easeOut',
                duration: 600,
                onComplete: titledollanimation6,
                callbackScope: this
            });
        }

        function titledollanimation6() {
            titledollcontainer.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            game.scene.scenes[pageNo].tweens.add({
                targets: titledollcontainer,
                x: -1200,
                ease: 'Back.easeIn',
                duration: 600,
                delay: 2000,
                onComplete: titledollanimation1,
                callbackScope: this
            });
        }
        
        titlefront = this.add.image(0, 0, 'titlefront').setOrigin(0, 0)
        titlefront.x = safeArea.x - 300


        title = game.scene.scenes[pageNo].add.spine(400, 100, 'title-animation', 'in', false)
        title.state.addListener({
            event: function (entry, event) {
                if (event.stringValue == 'in') {
                    title.setMix('in', 'loop', 2)
                    title.play('loop', true, true)
                    game.scene.scenes[pageNo].tweens.add({
                        targets: play,
                        scale: 1,
                        ease: 'Back.Out',
                        duration: 700,
                    });


                    play.visible = true
                    play.setScale(0)
                    game.scene.scenes[pageNo].tweens.add({
                        targets: play,
                        scaleX: 1,
                        scaleY: 1,
                        ease: 'Linear',
                        duration: 600,
                    });

                }
            }
        })

        titlegrp = this.add.container()
        titlegrp.add(title)
        play = this.add.sprite(580, 450, 'play').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'play',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('play', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        play.anims.load('play')

        play.visible = false


        titlegrp.add(play)
        titlegrp.x = (safeArea.x) * (((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.5))
        this.load.on('complete', function () {
            loadFinish = true;
        });


        logomutefun()
        this.load.start();
        if (firstTime) {
            firstTime = false;
            music = this.sound.add('boden');
            music.play({
                loop: true
            });
            titlescreenstart()
        } else {
           
            transitionOut()
        }
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {

            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            titlebackground.x = safeArea.x - 300
            titlefront.x = safeArea.x - 300
            titlegrp.x = safeArea.x



            if (!startgame2) {
                titledollcontainer.x = (((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)
            } else {
                titledollcontainer.x = safeArea.x
            }


            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25

            if (dollIn) {
                trans.x = safeArea.x + 400
            }

        })

        resize()
    },
    update: function () {
        resize()
    },




});

function titlescreenstart() {
    play.on('pointerover', playoverstart)
    play.on('pointerout', playoutstart)
    play.on('pointerdown', playdownstart)
    play.on('pointerup', playupstart)

    function playoverstart() {
        play.anims.play('play')
    }

    function playoutstart() {
        play.anims.stop('play')
    }

    function playdownstart() {
        if (!startgame2 && loadFinish) {
            startgame2 = true
            playsoundeffects('clickss')
            play.anims.stop('play')
            play.setFrame(10)
            transitionIn()


        }
    }

    function playupstart() {

    }

}






function transitionIn() {
    trans = game.scene.scenes[pageNo].add.spine(400, 300, 'trans', 'in', false);
    trans.x = safeArea.x + 400
    trans.setInteractive()
    trans.state.addListener({
        event: function (entry, event) {
            if (event.stringValue == "in") {
                if (pageNo == 2) {
                    game.scene.scenes[pageNo].scene.stop('titlescreen')
                    game.scene.run('storyline');
                } else if (pageNo == 3) {
                    game.scene.scenes[pageNo].scene.stop('storyline');
                    game.scene.run('levelselect');
                } else if (pageNo == 4 && lcount == 1) {
                    game.scene.scenes[pageNo].scene.stop('levelselect')
                    game.scene.run('level1');
                } else if (pageNo == 5) {
                    game.scene.scenes[pageNo].scene.stop('level1')
                    game.scene.run('levelselect');
                } else if (pageNo == 4 && lcount == 2) {
                    game.scene.scenes[pageNo].scene.stop('levelselect')
                    game.scene.run('level2');
                } else if (pageNo == 6) {
                    game.scene.scenes[pageNo].scene.stop('level2')
                    game.scene.run('levelselect');
                } else if (pageNo == 4 && lcount == 3) {
                    game.scene.scenes[pageNo].scene.stop('levelselect')
                    game.scene.run('level3');
                } else if (pageNo == 7) {
                    game.scene.scenes[pageNo].scene.stop('level3')
                    game.scene.run('levelselect');
                } else if (pageNo == 4 && lcount == 4) {
                    game.scene.scenes[pageNo].scene.stop('levelselect')
                    game.scene.run('level4');
                } else if (pageNo == 8) {
                    game.scene.scenes[pageNo].scene.stop('level4')
                    game.scene.run('levelselect');
                } else if (pageNo == 4 && lcount == 5) {
                    game.scene.scenes[pageNo].scene.stop('levelselect')
                    game.scene.run('level5');
                } else if (pageNo == 9) {
                    game.scene.scenes[pageNo].scene.stop('level5')
                    game.scene.run('levelselect');
                } else if (pageNo == 4 && lcount == 6) {
                    game.scene.scenes[pageNo].scene.stop('levelselect')
                    game.scene.run('level6');
                } else if (pageNo == 10) {
                    game.scene.scenes[pageNo].scene.stop('level6')
                    game.scene.run('endscreen');
                } else if (pageNo == 12) {
                    game.scene.scenes[pageNo].scene.stop('thumb')
                    game.scene.run('endscreen');
                } else if (pageNo == 13) {
                    game.scene.scenes[pageNo].scene.stop('endscreen')
                    game.scene.run('levelselect');
                }
            }
        }

    }, this);

}



function transitionOut() {

    trans = game.scene.scenes[pageNo].add.spine(400, 300, 'trans', 'out', false);
    trans.x = safeArea.x + 400
    trans.setInteractive()
    trans.state.addListener({
        event: function (entry, event) {
            if (event.stringValue == "out") {
                trans.disableInteractive()
                if (pageNo == 2) {
                    titlescreenstart()
                } else if (pageNo == 3) {
                    storylinestart()
                } else if (pageNo == 4) {
                    levelselectstart()
                } else if (pageNo == 5) {
                    level1start()
                } else if (pageNo == 6) {
                    level2start()
                } else if (pageNo == 7) {
                    level3start()
                } else if (pageNo == 8) {
                    level4start()
                } else if (pageNo == 9) {
                    level5start()
                } else if (pageNo == 10) {
                    level6start()
                } else if (pageNo == 11) {
                    level7start()
                } else if (pageNo == 12) {
                    thumbstart()
                } else if (pageNo == 13) {
                    endscreenstart()
                }
            }
        }

    }, this);

}





function logomutefun() {

  

    clickmute = game.scene.scenes[pageNo].add.image(game.context.drawingBufferWidth - 122.25, 9.9, 'clickmute').setOrigin(0.5, 0.5).setInteractive({
        pixelPerfect: true,
        useHandCursor: true
    })
    clickmute.x += parseFloat(clickmute.width / 2)
    clickmute.y += parseFloat(clickmute.height / 2)
    soundmute = game.scene.scenes[pageNo].add.image(game.context.drawingBufferWidth - 62.25, 9.9, 'soundmute').setOrigin(0.5, 0.5).setInteractive({
        pixelPerfect: true,
        useHandCursor: true
    })
    soundmute.x += parseFloat(soundmute.width / 2)
    soundmute.y += parseFloat(soundmute.height / 2)

    clickmute.x = game.context.drawingBufferWidth - 102.25
    soundmute.x = game.context.drawingBufferWidth - 42.25




    function logo2overstart() {
        this.setScale(1.05)
    }

    function logo2outstart() {
        this.setScale(1)
    }



    soundmute.on('pointerover', logo2overstart)
    soundmute.on('pointerout', logo2outstart)
    soundmute.on('pointerdown', soundmutedownstart)
    soundmute.on('pointerup', soundmuteupstart)

    function soundmutedownstart() {
        playsoundeffects('itemclick')
        this.setScale(1)
        if (!isMuted) {
            isMuted = true;
            soundmute.setFrame(1)
            music.pause();
        } else {
            isMuted = false;
            soundmute.setFrame(0)
            music.resume();
        }
    }

    function soundmuteupstart(ev) {
        if (isMuted) {
            soundmute.setFrame(1)
        } else {
            soundmute.setFrame(0)
        }
    }
    clickmute.on('pointerover', logo2overstart)
    clickmute.on('pointerout', logo2outstart)
    clickmute.on('pointerdown', clickmutedownstart)
    clickmute.on('pointerup', clickmuteupstart)

    function clickmutedownstart() {
        playsoundeffects('itemclick')
        this.setScale(1)
        if (!isMuted1) {
            isMuted1 = true;
            clickmute.setFrame(1)
        } else {
            isMuted1 = false;
            clickmute.setFrame(0)
        }
    }

    function clickmuteupstart(ev) {
        if (isMuted1) {
            clickmute.setFrame(1)
        } else {
            clickmute.setFrame(0)
        }
    }
    if (isMuted) {
        soundmute.setFrame(1)
    }
    if (isMuted1) {
        clickmute.setFrame(1)
    }


}

function playsoundeffects(clkssed) {
    if (soundstart == 0) {
        if (!isMuted1) {
            clicksound = game.scene.scenes[pageNo].sound.add(clkssed);
            clicksound.play();
            if (clkssed == 'camerasound') {
                clicksound.setVolume(0.3);
            }
        }
    }

}

var startgame3 = false
var storyline = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function storyline() {
        Phaser.Scene.call(this, {
            key: 'storyline'
        });
    },
    preload: function () {
        pageNo = 3
        startgame3 = false
        dollIn = true
        loadFinish = false
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }

        this.cameras.main.setBounds(0, 0, world.width, world.height)

        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        storylinebackground = this.add.image(0, 0, 'storylinebackground').setOrigin(0, 0)
        storylinebackground.x = safeArea.x - 300


        storydoll1 = this.add.image(519, 120.5, 'storydoll1').setOrigin(0.5, 0.5)
        storydoll1.setScale(0)
        storydoll2 = this.add.image(277, 246.5, 'storydoll2').setOrigin(0.5, 0.5)
        storydoll2.setScale(0)
        storydoll3 = this.add.image(517.5, 369, 'storydoll3').setOrigin(0.5, 0.5)
        storydoll3.setScale(0)
        storydoll4 = this.add.image(276, 497.5, 'storydoll4').setOrigin(0.5, 0.5)
        storydoll4.setScale(0)
        //        storydoll5 = this.add.image(518, 366.5, 'storydoll5').setOrigin(0.5, 0.5)
        //        storydoll5.setScale(0)
        //        storydoll6 = this.add.image(272.5, 509.5, 'storydoll6').setOrigin(0.5, 0.5)
        //        storydoll6.setScale(0)

        sbubble1 = this.add.sprite(458, 123, 'sbubble1').setOrigin(1, 0.5)
        sbubble1.setScale(0)
        sbubble2 = this.add.sprite(337, 249.5, 'sbubble2').setOrigin(0, 0.5)
        sbubble2.setScale(0)
        sbubble3 = this.add.sprite(452, 375.5, 'sbubble3').setOrigin(1, 0.5)
        sbubble3.setScale(0)
        sbubble4 = this.add.sprite(336, 505.5, 'sbubble4').setOrigin(0, 0.5)
        sbubble4.setScale(0)
        sbubblegrp = this.add.container()
        sbubblegrp.add(sbubble1)
        sbubblegrp.add(sbubble2)
        sbubblegrp.add(sbubble3)
        sbubblegrp.add(sbubble4)
        sbubblegrp.add(storydoll1)
        sbubblegrp.add(storydoll2)
        sbubblegrp.add(storydoll3)
        sbubblegrp.add(storydoll4)

        phngrp = this.add.container()
        phngrp.add(sbubblegrp)
        phngrp.x = safeArea.x



        next2 = this.add.sprite(725, 530, 'next2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'next2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('next2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        next2.anims.load('next2')

        next2.visible = false

        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;
        });

        this.load.spritesheet('frankbacc', 'assets/level1/doll/bacc.png', {
            frameWidth: 171,
            frameHeight: 122
        });
        this.load.spritesheet('frankbbag', 'assets/level1/doll/bbag.png', {
            frameWidth: 161,
            frameHeight: 292
        });
        this.load.spritesheet('frankbover', 'assets/level1/doll/bover.png', {
            frameWidth: 116,
            frameHeight: 88
        });
        this.load.spritesheet('frankbhair', 'assets/level1/doll/bhair.png', {
            frameWidth: 249,
            frameHeight: 296
        });
        this.load.image('frankbody', 'assets/level1/doll/body.png');
        this.load.image('frankhead', 'assets/level1/doll/head.png');
        this.load.image('frankhand', 'assets/level1/doll/hand.png');

        this.load.image('frankebrow', 'assets/level1/doll/ebrow.png');
        this.load.image('frankeyetop', 'assets/level1/doll/eyetop.png');
        this.load.image('frankeye', 'assets/level1/doll/eye.png');
        this.load.image('franklips', 'assets/level1/doll/lips.png');
        this.load.image('frankhand1', 'assets/level1/doll/hand1.png');

        this.load.spritesheet('frankeblink', 'assets/level1/doll/eblink.png', {
            frameWidth: 93,
            frameHeight: 54
        });
        this.load.spritesheet('frankbottomshade', 'assets/level1/doll/bottomshade.png', {
            frameWidth: 158,
            frameHeight: 203
        });
        this.load.spritesheet('franktopshade', 'assets/level1/doll/topshade.png', {
            frameWidth: 150,
            frameHeight: 191
        });
        this.load.spritesheet('frankovershade', 'assets/level1/doll/overshade.png', {
            frameWidth: 173,
            frameHeight: 302
        });
        this.load.spritesheet('frankstock', 'assets/level1/doll/stock.png', {
            frameWidth: 204,
            frameHeight: 369
        });
        this.load.spritesheet('frankbottom', 'assets/level1/doll/bottom.png', {
            frameWidth: 210,
            frameHeight: 375
        });
        this.load.spritesheet('franktop', 'assets/level1/doll/top.png', {
            frameWidth: 155,
            frameHeight: 169
        });
        this.load.spritesheet('frankbag', 'assets/level1/doll/bag.png', {
            frameWidth: 192,
            frameHeight: 273
        });
        this.load.spritesheet('frankover', 'assets/level1/doll/over.png', {
            frameWidth: 195,
            frameHeight: 296
        });
        this.load.spritesheet('frankhtop', 'assets/level1/doll/htop.png', {
            frameWidth: 128,
            frameHeight: 119
        });
        this.load.spritesheet('frankhover', 'assets/level1/doll/hover.png', {
            frameWidth: 178,
            frameHeight: 160
        });
        //        this.load.spritesheet('frankmacc', 'assets/level1/doll/macc.png', {
        //            frameWidth: 86,
        //            frameHeight: 82
        //        });
        this.load.spritesheet('frankchain', 'assets/level1/doll/chain.png', {
            frameWidth: 79,
            frameHeight: 78
        });
        this.load.spritesheet('frankhair', 'assets/level1/doll/hair.png', {
            frameWidth: 253,
            frameHeight: 332
        });
        this.load.spritesheet('frankacc', 'assets/level1/doll/acc.png', {
            frameWidth: 166,
            frameHeight: 313
        });
        this.load.spritesheet('frankstud', 'assets/level1/doll/stud.png', {
            frameWidth: 137,
            frameHeight: 88
        });
        this.load.spritesheet('frankcacc', 'assets/level1/doll/cacc.png', {
            frameWidth: 179,
            frameHeight: 130
        });
        this.load.spritesheet('frankglass', 'assets/level1/doll/glass.png', {
            frameWidth: 111,
            frameHeight: 78
        });


        this.load.start();
        next2.x = game.context.drawingBufferWidth - 75
        storylinebackground.x = safeArea.x - 300
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }

        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {

            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            storylinebackground.x = safeArea.x - 300

            if (!startgame3) {
                next2.x = game.context.drawingBufferWidth - 75
            }

            phngrp.x = safeArea.x

            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25

            if (dollIn) {
                trans.x = safeArea.x + 400
            }


        })

        resize()
    },
    update: function () {
        resize()
    }
});


function storylinestart() {
    setTimeout(storylinebubstart1, 500)

    function storylinebubstart1() {
        game.scene.scenes[pageNo].tweens.add({
            targets: storydoll1,
            scale: 1,
            ease: 'Back',
            duration: 500,
            onComplete: storylinebubstart2,
            callbackScope: this
        });
    }

    function storylinebubstart2() {
        playsoundeffects('bubble')
        game.scene.scenes[pageNo].tweens.add({
            targets: sbubble1,
            scale: 1,
            ease: 'Back',
            duration: 500,
            onComplete: storylinebubstart3,
            callbackScope: this
        });
    }

    function storylinebubstart3() {
        game.scene.scenes[pageNo].tweens.add({
            targets: storydoll2,
            scale: 1,
            ease: 'Back',
            duration: 500,
            delay: 2000,
            onComplete: storylinebubstart4,
            callbackScope: this
        });
    }

    function storylinebubstart4() {
        playsoundeffects('bubble')
        game.scene.scenes[pageNo].tweens.add({
            targets: sbubble2,
            scale: 1,
            ease: 'Back',
            duration: 500,
            onComplete: storylinebubstart5,
            callbackScope: this
        });
    }

    function storylinebubstart5() {
        game.scene.scenes[pageNo].tweens.add({
            targets: storydoll3,
            scale: 1,
            ease: 'Back',
            duration: 500,
            delay: 2000,
            onComplete: storylinebubstart6,
            callbackScope: this
        });
    }

    function storylinebubstart6() {
        playsoundeffects('bubble')
        game.scene.scenes[pageNo].tweens.add({
            targets: sbubble3,
            scale: 1,
            ease: 'Back',
            duration: 500,
            onComplete: storylinebubstart7,
            callbackScope: this
        });
    }

    function storylinebubstart7() {
        game.scene.scenes[pageNo].tweens.add({
            targets: storydoll4,
            scale: 1,
            ease: 'Back',
            duration: 500,
            delay: 2000,
            onComplete: storylinebubstart8,
            callbackScope: this
        });
    }

    function storylinebubstart8() {
        playsoundeffects('bubble')
        game.scene.scenes[pageNo].tweens.add({
            targets: sbubble4,
            scale: 1,
            ease: 'Back',
            duration: 500,
            onComplete: storylinebubstart9,
            callbackScope: this
        });
    }

    function storylinebubstart9() {
        playsoundeffects('bubble')
        next2.visible = true
    }

    next2.on('pointerover', next2overstart)
    next2.on('pointerout', next2outstart)
    next2.on('pointerdown', next2downstart)
    next2.on('pointerup', next2upstart)

    function next2overstart() {
        next2.anims.play('next2')
    }

    function next2outstart() {
        next2.anims.stop('next2')
    }

    function next2downstart() {
        if (!startgame3 && loadFinish) {
            startgame3 = true
            playsoundeffects('clickss')

            next2.anims.stop('next2')
            next2.setFrame(10)
            transitionIn()
        }
    }

    function next2upstart() {

    }
}

var startgame3 = false
var levelselect = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function levelselect() {
        Phaser.Scene.call(this, {
            key: 'levelselect'
        });
    },
    preload: function () {
        startgame4 = false
        pageNo = 4
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }
        this.cameras.main.setBounds(0, 0, world.width, world.height)
        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        levelselectbackground = this.add.sprite(0, 0, 'levelselectbackground').setOrigin(0, 0)
        levelselectbackground.x = safeArea.x - 300


        var levelaxrr = [, 32, 289, 553, 33, 291, 555, 263]
        var levelayrr = [, 41, 35, 43, 318, 297, 311, 399]
        for (i = 1; i <= 6; i++) {
            game['level' + i] = this.add.sprite(levelaxrr[i], levelayrr[i], 'level' + i).setOrigin(0.5, 0.5)
            game['level' + i].x += parseFloat(game['level' + i].width / 2);

            game['level' + i].y += parseFloat(game['level' + i].height / 2);
        }
        if (level > 1) {
            for (i = 1; i < level; i++) {
                game['level' + i].setFrame(1)
            }
        }

        handindication = this.add.sprite(620, 465, 'handindication').setOrigin(0.5, 0.5)
        handindication.setScale(-0.8, 0.8)
        anim = this.anims.create({
            key: 'handindication',
            frames: this.anims.generateFrameNumbers('handindication', {
                start: 0,
                end: 1
            }),
            frameRate: 2,
            repeat: -1
        });
        handindication.anims.load('handindication')
        handindication.anims.play('handindication')

        handindication.visible = false
        if (level == 1) {
            handindication.setScale(-0.8, 0.8)
            handindication.x = 40
            handindication.y = 205
        } else if (level == 2) {
            handindication.setScale(-0.8, 0.8)
            handindication.x = 300
            handindication.y = 205
        } else if (level == 3) {
            handindication.setScale(-0.8, 0.8)
            handindication.x = 570
            handindication.y = 205
        } else if (level == 4) {
            handindication.setScale(-0.8, 0.8)
            handindication.x = 40
            handindication.y = 460
        } else if (level == 5) {
            handindication.setScale(-0.8, 0.8)
            handindication.x = 320
            handindication.y = 460
        } else if (level == 6) {
            handindication.setScale(-0.8, 0.8)
            handindication.x = 580
            handindication.y = 460
        }

        stargilter = this.add.sprite(game['level' + 1].x, game['level' + 1].y, 'stargilter').setOrigin(0.5, 0.5)
        stargilter.setScale(1)
        anim = this.anims.create({
            key: 'stargilter',
            frames: this.anims.generateFrameNumbers('stargilter', {
                start: 0,
                end: 44
            }),
            frameRate: 30,
        });
        stargilter.setBlendMode(Phaser.BlendModes.ADD);

        levelcontainer = this.add.container()

        for (i = 1; i <= 6; i++) {
            levelcontainer.add(game['level' + i])

        }
        levelcontainer.add(stargilter)
        levelcontainer.add(handindication)

        levelcontainer.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)



        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;

        });
        this.load.start();
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {

            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            levelselectbackground.x = safeArea.x - 300



            if (dollIn) {
                trans.x = safeArea.x + 400
            }
            //             backgrounddoll.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            levelcontainer.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)


            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25
        })
        resize()
    },
    update: function () {
        resize()
    }
});

function loadPicture4() {
    game.load.start();
}

function levelselectstart() {
    if (level < 7) {
        setTimeout(levestartFun11, 100)

        function levestartFun11() {
            game['level' + level].setFrame(1)
            stargilter.setPosition(game['level' + level].x, game['level' + level].y)
            stargilter.anims.load('stargilter')
            stargilter.anims.play('stargilter')
            stargilter.on('animationcomplete', stargiltercomplete, this);
            playsoundeffects('glitter')


            function stargiltercomplete() {
                for (i = 1; i <= level; i++) {
                    game['level' + i].setInteractive({
                        pixelPerfect: true,
                        useHandCursor: true
                    })
                    game['level' + i].on('pointerover', leveloverstart)
                    game['level' + i].on('pointerout', leveloutstart)
                    game['level' + i].on('pointerdown', leveldownstart)
                    game['level' + i].on('pointerup', levelupstart)
                }
                if (level == 1) {
                    handindication.visible = true
                } else if (level == 2) {
                    handindication.visible = true
                } else if (level == 3) {
                    handindication.visible = true
                } else if (level == 4) {
                    handindication.visible = true
                } else if (level == 5) {
                    handindication.visible = true
                } else if (level == 6) {
                    handindication.visible = true
                }

            }
        }
    } else {
        for (i = 1; i <= 6; i++) {
            game['level' + i].setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
            game['level' + i].on('pointerover', leveloverstart)
            game['level' + i].on('pointerout', leveloutstart)
            game['level' + i].on('pointerdown', leveldownstart)
            game['level' + i].on('pointerup', levelupstart)
        }
    }



    function leveloverstart() {
        this.setScale(1.05)
    }

    function leveloutstart() {
        this.setScale(1)
    }

    function leveldownstart() {
        sno = this.texture.key.substr(5)
        lcount = parseInt(sno)
        this.setScale(1)
        playsoundeffects('itemclick');

      

        transitionIn()

    }

    function levelupstart() {
        this.setScale(1.05)
    }

}


var startgame1 = false
var btnstart1 = false
var btnstart2 = false
var btnstart3 = false
var btnstart4 = false
var btnstart5 = false
var cupboardstart = false
var glowarr = [0, 0, 0, 0]
var level1 = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function level1() {
        Phaser.Scene.call(this, {
            key: 'level1'
        });
    },
    preload: function () {
        loadFinish = false
        pageNo = 5
        dollIn = true
        cupboardstart = false
        settingval = false
        startgame1 = false
        btnstart1 = false
        btnstart2 = false
        btnstart3 = false
        btnstart4 = false
        btnstart5 = false
        glowarr = [0, 0, 0, 0]
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }
        this.cameras.main.setBounds(0, 0, world.width, world.height)
        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        level1background = this.add.image(0, 0, 'level1background').setOrigin(0, 0)
        level1background.x = safeArea.x - 300


        level1panel = this.add.sprite(496, 46, 'level1panel').setOrigin(0, 0)
        level1back = this.add.sprite(438, 362, 'level1back').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level1back.visible = false
        level1delete = this.add.sprite(439, 106, 'level1delete').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level1camera = this.add.sprite(439, 180, 'level1camera').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })


        level1lable = this.add.sprite(489, 69, 'level1lable').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level1dots = this.add.sprite(612, 432, 'level1dots').setOrigin(0, 0)
        level1dots.visible = false
        level1dots1 = this.add.sprite(593, 432, 'level1dots1').setOrigin(0, 0)
        level1dots1.visible = true

        var edrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var edryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level1top' + i] = this.add.sprite(edrxrr[i], edryrr[i], 'level1top' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1top' + i].visible = false;
        }
        var ebrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level1bottom' + i] = this.add.sprite(ebrxrr[i], ebryrr[i], 'level1bottom' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1bottom' + i].visible = false;
        }
        var ehaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ehayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level1hair' + i] = this.add.sprite(ehaxrr[i], ehayrr[i], 'level1hair' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1hair' + i].visible = false;
        }
        var eovaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var eovayrr = [, 205, 205, 327.5, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level1over' + i] = this.add.sprite(eovaxrr[i], eovayrr[i], 'level1over' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1over' + i].visible = false;
        }
        var haaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var haayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level1hat' + i] = this.add.sprite(haaxrr[i], haayrr[i], 'level1hat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1hat' + i].visible = false;
        }
        var scarfaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var scarfayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level1stock' + i] = this.add.sprite(scarfaxrr[i], scarfayrr[i], 'level1stock' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1stock' + i].visible = false;
        }

        var ebgaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebgayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level1chain' + i] = this.add.sprite(ebgaxrr[i], ebgayrr[i], 'level1chain' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1chain' + i].visible = false
        }
        var estaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level1stud' + i] = this.add.sprite(estaxrr[i], estayrr[i], 'level1stud' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1stud' + i].visible = false;
        }

        var estgaxrr = [, 591, 706, 591.5, 706, 592, 707.5]
        var estgayrr = [, 182, 182, 289, 290, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level1acc' + i] = this.add.sprite(estgaxrr[i], estgayrr[i], 'level1acc' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1acc' + i].visible = false;
        }
        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level1bag' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level1bag' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1bag' + i].visible = false;
        }

        var estglxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estglyrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level1glass' + i] = this.add.sprite(estglxrr[i], estglyrr[i], 'level1glass' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level1glass' + i].visible = false;
        }


        leveltopmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelbottommark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelovermark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelhatmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelbagmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelstockmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)


        levelhairmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        //        if(game['level1hair' + 5].visible && )

        levelchainmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelstudmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelglassmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelaccmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelheadmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelhandmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)



        leveltopmark.visible = false
        levelbottommark.visible = false
        levelovermark.visible = false
        levelhatmark.visible = false
        levelbagmark.visible = false
        levelstockmark.visible = false
        levelhairmark.visible = false
        levelchainmark.visible = false
        levelstudmark.visible = false
        levelglassmark.visible = false
        levelaccmark.visible = false
        levelheadmark.visible = false
        levelhandmark.visible = false



        var cdaxrr = [, 518, 597, 681, 521, 602, 679, 520, 597, 676, 561, 647]
        var cdayrr = [, 118, 111, 110, 195, 197, 200, 283, 275, 283, 361, 363]
        for (i = 11; i >= 1; i--) {
            game['level1cat' + i] = this.add.sprite(cdaxrr[i], cdayrr[i], 'level1cat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
            game['level1cat' + i].x += parseFloat(game['level1cat' + i].width / 2)
            game['level1cat' + i].y += parseFloat(game['level1cat' + i].height / 2)
        }

        rarrow = this.add.sprite(530.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        rarrow.setScale(-0.9, 0.9)
        larrow = this.add.sprite(750.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        larrow.setScale(0.9, 0.9)
        rarrow.visible = false
        larrow.visible = false
        level1dots.visible = false


        //        game['level1cat' + 1].setFrame(1)
        fillbackground = game.scene.scenes[pageNo].add.image(0, 0, 'settingbackground').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        fillbackground.visible = false
        //        frankhand
        frankbacc = this.add.sprite(125, 42, 'frankbacc').setOrigin(0, 0)
        frankbbag = this.add.sprite(86, 188, 'frankbbag').setOrigin(0, 0)
        frankbhair = this.add.sprite(87, 85, 'frankbhair').setOrigin(0.5, 0)
        frankbhair.x += parseFloat(frankbhair.width / 2)
        frankbover = this.add.sprite(141, 377, 'frankbover').setOrigin(0, 0)
        frankbody = this.add.sprite(121, 176, 'frankbody').setOrigin(0, 0)
        frankhead = this.add.sprite(157, 85, 'frankhead').setOrigin(0, 0)
        frankebrow = this.add.sprite(165, 117, 'frankebrow').setOrigin(0, 0)
        frankeyetop = this.add.sprite(163, 120, 'frankeyetop').setOrigin(0, 0)

        frankeye = this.add.sprite(170, 136, 'frankeye').setOrigin(0, 0)
        franklips = this.add.sprite(185, 170, 'franklips').setOrigin(0, 0)
        frankeblink = this.add.sprite(159, 129, 'frankeblink').setOrigin(0, 0)
        franktop = this.add.sprite(124, 191, 'franktop').setOrigin(0, 0)
        frankbottom = this.add.sprite(93, 312, 'frankbottom').setOrigin(0, 0)
        frankover = this.add.sprite(99, 187, 'frankover').setOrigin(0, 0)
        frankhair = this.add.sprite(90, 46, 'frankhair').setOrigin(0, 0)
        frankchain = this.add.sprite(163, 191, 'frankchain').setOrigin(0, 0)
        frankstud = this.add.sprite(138, 132, 'frankstud').setOrigin(0, 0)
        frankhand = this.add.sprite(147, 188, 'frankhand').setOrigin(0, 0)
        frankhtop = this.add.sprite(144, 236, 'frankhtop').setOrigin(0, 0)
        frankhover = this.add.sprite(112, 204, 'frankhover').setOrigin(0, 0)
        frankhand1 = this.add.sprite(155, 272, 'frankhand1').setOrigin(0, 0)
        frankstock = this.add.sprite(123, 400, 'frankstock').setOrigin(0, 0)
        frankacc = this.add.sprite(110, 65, 'frankacc').setOrigin(0, 0)
        frankheadacc = this.add.sprite(110, 65, 'frankacc').setOrigin(0, 0)
        frankmacc = this.add.sprite(110, 65, 'frankacc').setOrigin(0, 0)
        frankglass = this.add.sprite(151, 116, 'frankglass').setOrigin(0, 0)
        frankbag = this.add.sprite(75, 193, 'frankbag').setOrigin(0, 0)


        frankbottomshade = this.add.sprite(118, 302, 'frankbottomshade').setOrigin(0, 0)
        franktopshade = this.add.sprite(133, 193, 'franktopshade').setOrigin(0, 0)
        frankovershade = this.add.sprite(113, 194, 'frankovershade').setOrigin(0, 0)

        frankcacc = this.add.sprite(125, 37, 'frankcacc').setOrigin(0, 0)



        level1grp = this.add.container()
        level1grp.add(frankbacc)
        level1grp.add(frankbbag)
        level1grp.add(frankbover)
        level1grp.add(frankbhair)

        level1grp.add(frankbody)
        level1grp.add(frankhead)
        level1grp.add(frankeye)
        level1grp.add(frankeyetop)
        level1grp.add(franklips)
        level1grp.add(frankebrow)
        level1grp.add(frankeblink)

        level1grp.add(frankbottomshade)
        level1grp.add(franktopshade)
        level1grp.add(frankovershade)
        level1grp.add(frankstock)
        level1grp.add(frankbottom)
        level1grp.add(franktop)


        level1grp.add(frankover)
        level1grp.add(frankbag)
        level1grp.add(frankhand)
        level1grp.add(frankhtop)
        level1grp.add(frankhover)
        level1grp.add(frankmacc)
        level1grp.add(frankhand1)
        level1grp.add(frankchain)
        level1grp.add(frankhair)
        level1grp.add(frankacc)
        level1grp.add(frankheadacc)
        level1grp.add(frankstud)
        level1grp.add(frankcacc)
        level1grp.add(frankglass)

        frankcacc.setFrame(darr1[10])
        frankbacc.setFrame(darr1[10])
        frankbhair.setFrame(darr1[1])
        frankhair.setFrame(darr1[1])
        frankglass.setFrame(darr1[12])
        frankbag.setFrame(darr1[9])
        frankbbag.setFrame(darr1[9])
        frankover.setFrame(darr1[7])
        frankhover.setFrame(darr1[7])
        frankovershade.setFrame(darr1[7])
        franktop.setFrame(darr1[0])
        frankhtop.setFrame(darr1[0])
        frankbottom.setFrame(darr1[6])
        frankchain.setFrame(darr1[2])
        frankstud.setFrame(darr1[3])
        frankacc.setFrame(darr1[5])
        frankheadacc.setFrame(darr1[11])
        frankstock.setFrame(darr1[8])
        frankmacc.setFrame(darr1[4])
        frankbottomshade.setFrame(darr1[6])
        franktopshade.setFrame(darr1[0])


        if (darr1[7] > 0 && darr1[0] >= 0) {
            franktop.setFrame(darr1[0] + 13)
            frankhtop.setFrame(darr1[0] + 13)

        } else {
            franktop.setFrame(darr1[0])
            frankhtop.setFrame(darr1[0])
        }
        if (darr1[10] == 7 && darr1[1] >= 0) {
            frankhair.setFrame(darr1[1] + 9)
        } else if (darr1[10] == 8 && darr1[1] >= 0) {
            frankhair.setFrame(darr1[1] + 18)
        } else {
            frankhair.setFrame(darr1[1])
        }



        if (darr1[10] == 8 && darr1[11] > 0) {
            darr1[10] = 0
            frankcacc.setFrame(0)
            frankbacc.setFrame(0)
        } else {
            frankcacc.setFrame(darr1[10])
            frankbacc.setFrame(darr1[10])
        }


        //        if (darr1[11] == 5 && darr1[1] >= 0) {
        //            frankhair.setFrame(darr1[1])
        //        }
        if (darr1[6] == 0 && darr1[7] > 0) {
            frankbottom.setFrame(13)
        } else if (darr1[6] == 1 && darr1[7] > 0) {
            frankbottom.setFrame(14)
        } else if (darr1[6] == 2 && darr1[7] > 0) {
            frankbottom.setFrame(15)
        } else if (darr1[6] == 7 && darr1[7] > 0) {
            frankbottom.setFrame(16)
        } else if (darr1[6] == 9 && darr1[7] > 0) {
            frankbottom.setFrame(16)
        }
        if (darr1[7] == 6) {
            frankbover.setFrame(1)
        }
        if (darr1[7] > 0 && darr1[0] >= 0) {
            franktop.setFrame(darr1[0] + 13)
            frankhtop.setFrame(darr1[0] + 13)

        } else {
            franktop.setFrame(darr1[0])
            frankhtop.setFrame(darr1[0])
        }
        if (darr1[6] == 0 && darr1[7] > 0) {
            frankbottom.setFrame(13)
        } else if (darr1[6] == 1 && darr1[7] > 0) {
            frankbottom.setFrame(14)
        } else if (darr1[6] == 2 && darr1[7] > 0) {
            frankbottom.setFrame(15)
        } else if (darr1[6] == 7 && darr1[7] > 0) {
            frankbottom.setFrame(16)
        } else if (darr1[6] == 9 && darr1[7] > 0) {
            frankbottom.setFrame(16)
        }
        if (darr1[10] == 8 && darr1[11] > 0) {
            darr1[11] = 0
            frankheadacc.setFrame(0)
        } else {
            frankheadacc.setFrame(darr1[11])
        }


        if (darr1[10] == 7 && darr1[1] >= 0) {
            frankhair.setFrame(darr1[1] + 9)
        } else if (darr1[10] == 8 && darr1[1] >= 0) {
            frankhair.setFrame(darr1[1] + 18)
        } else {
            frankhair.setFrame(darr1[1])
        }


        level1grp.x = -800


        cupboardgroup = this.add.container()
        cupboardgroup.add(level1panel)
        cupboardgroup.add(level1dots)
        cupboardgroup.add(level1dots1)
        cupboardgroup.add(larrow)
        cupboardgroup.add(rarrow)

        for (i = 12; i >= 1; i--) {
            cupboardgroup.add(game['level1top' + i])
            cupboardgroup.add(game['level1bottom' + i])

        }
        for (i = 8; i >= 1; i--) {
            cupboardgroup.add(game['level1hair' + i])
            cupboardgroup.add(game['level1stock' + i])
            cupboardgroup.add(game['level1hat' + i])
            cupboardgroup.add(game['level1over' + i])

        }
        for (i = 6; i >= 1; i--) {

            cupboardgroup.add(game['level1chain' + i])
            cupboardgroup.add(game['level1stud' + i])
            cupboardgroup.add(game['level1acc' + i])
            cupboardgroup.add(game['level1glass' + i])
            cupboardgroup.add(game['level1bag' + i])

        }


        for (i = 11; i >= 1; i--) {
            cupboardgroup.add(game['level1cat' + i])

        }
        cupboardgroup.add(leveltopmark)
        cupboardgroup.add(levelbottommark)
        cupboardgroup.add(levelovermark)
        cupboardgroup.add(levelhatmark)
        cupboardgroup.add(levelbagmark)
        cupboardgroup.add(levelaccmark)
        cupboardgroup.add(levelglassmark)
        cupboardgroup.add(levelhairmark)
        cupboardgroup.add(levelchainmark)
        cupboardgroup.add(levelstudmark)
        cupboardgroup.add(levelstockmark)
        cupboardgroup.add(levelheadmark)
        cupboardgroup.add(levelhandmark)
        cupboardgroup.add(level1back)
        cupboardgroup.add(level1delete)
        cupboardgroup.add(level1camera)
        cupboardgroup.add(level1lable)



        rarrow.visible = false
        level1back.visible = false
        larrow.visible = false
        level1dots.visible = false
        level1dots.setFrame(0)
        level1dots1.visible = false
        level1dots1.setFrame(0)
        cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)

        frankbhair.angle = 1
        game.scene.scenes[pageNo].tweens.add({
            targets: frankbhair,
            angle: -1,
            ease: 'Linear',
            duration: 3000,
            repeat: -1,
            yoyo: true,
        });
        this.time.addEvent({
            delay: 2000,
            callback: level1dressdollanimation1,
            callbackScope: this
        })

        function level1dressdollanimation1() {


            game.scene.scenes[pageNo].tweens.add({
                targets: level1grp,
                y: level1grp.y - 1.5,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            this.time.addEvent({
                delay: 3000,
                callback: level1dressdollanimation1,
                callbackScope: this
            })
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: frankebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankeye,
            x: 170,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: frankeyestart1,
            callbackScope: this
        });

        function frankeyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: frankebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankeye,
                x: 173,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: frankeyestart2,
                callbackScope: this
            });
        }

        function frankeyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: frankebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankeye,
                x: 170,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: frankeyestart3,
                callbackScope: this
            });
        }

        function frankeyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: frankebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankeye,
                x: 168,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: frankeyestart4,
                callbackScope: this
            });
        }

        function frankeyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: frankebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankeye,
                x: 170,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: frankeyestart1,
                callbackScope: this
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            x: rarrow.x + 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            x: larrow.x - 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });



        camerabg = this.add.image(0, 0, 'camerabg').setOrigin(0, 0)
        camerabg.x = safeArea.x - 300
        camerabg.alpha = 0
        dressgliter = this.add.sprite(230.85, 304.9, 'dressgliter').setOrigin(0.5, 0.5)
        anim = this.anims.create({
            key: 'dressgliter',
            frames: this.anims.generateFrameNumbers('dressgliter', {
                start: 0,
                end: 32
            }),
            frameRate: 30,
        });
        dressgliter.setBlendMode(Phaser.BlendModes.ADD);
        dollgliter = this.add.sprite(273, 72, 'dollgliter');
        anim = this.anims.create({
            key: 'dollgliter',
            frames: this.anims.generateFrameNumbers('dollgliter', {
                start: 0,
                end: 36
            }),
            frameRate: 30,
        });
        done2 = this.add.sprite(640, 540, 'done2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'done2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('done2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        done2.anims.load('done2')

        done2.visible = false
        level1grp.add(dressgliter)
        level1grp.add(dollgliter)
        cupboardgroup.add(done2)
        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;
        });

        this.load.spritesheet('dracbacc', 'assets/level2/doll/bacc.png', {
            frameWidth: 162,
            frameHeight: 94
        });
        this.load.spritesheet('dracbbag', 'assets/level2/doll/bbag.png', {
            frameWidth: 164,
            frameHeight: 164
        });

        this.load.spritesheet('dracbhair', 'assets/level2/doll/bhair.png', {
            frameWidth: 258,
            frameHeight: 352
        });
        this.load.image('dracbody', 'assets/level2/doll/body.png');
        this.load.image('drachead', 'assets/level2/doll/head.png');
        this.load.image('drachand', 'assets/level2/doll/hand.png');

        this.load.image('dracebrow', 'assets/level2/doll/ebrow.png');
        this.load.image('draceyetop', 'assets/level2/doll/eyetop.png');
        this.load.image('draceye', 'assets/level2/doll/eye.png');
        this.load.image('draclips', 'assets/level2/doll/lips.png');

        this.load.spritesheet('draceblink', 'assets/level2/doll/eblink.png', {
            frameWidth: 95,
            frameHeight: 46
        });
        this.load.spritesheet('dracbottomshade', 'assets/level2/doll/bottomshade.png', {
            frameWidth: 170,
            frameHeight: 228
        });
        this.load.spritesheet('dractopshade', 'assets/level2/doll/topshade.png', {
            frameWidth: 243,
            frameHeight: 211
        });
        this.load.spritesheet('dracovershade', 'assets/level2/doll/overshade.png', {
            frameWidth: 191,
            frameHeight: 224
        });
        this.load.spritesheet('dracstock', 'assets/level2/doll/stock.png', {
            frameWidth: 191,
            frameHeight: 362
        });
        this.load.spritesheet('dracbottom', 'assets/level2/doll/bottom.png', {
            frameWidth: 218,
            frameHeight: 375
        });
        this.load.spritesheet('dractop', 'assets/level2/doll/top.png', {
            frameWidth: 196,
            frameHeight: 175
        });
        this.load.spritesheet('dracbag', 'assets/level2/doll/bag.png', {
            frameWidth: 172,
            frameHeight: 255
        });
        this.load.spritesheet('dracover', 'assets/level2/doll/over.png', {
            frameWidth: 212,
            frameHeight: 227
        });
        this.load.spritesheet('drachtop', 'assets/level2/doll/htop.png', {
            frameWidth: 78,
            frameHeight: 164
        });
        this.load.spritesheet('drachover', 'assets/level2/doll/hover.png', {
            frameWidth: 113,
            frameHeight: 189
        });
        //        this.load.spritesheet('dracmacc', 'assets/level2/doll/macc.png', {
        //            frameWidth: 135,
        //            frameHeight: 150
        //        });
        this.load.spritesheet('dracchain', 'assets/level2/doll/chain.png', {
            frameWidth: 79,
            frameHeight: 94
        });
        this.load.spritesheet('drachair', 'assets/level2/doll/hair.png', {
            frameWidth: 241,
            frameHeight: 240
        });
        this.load.spritesheet('dracacc', 'assets/level2/doll/acc.png', {
            frameWidth: 154,
            frameHeight: 363
        });
        this.load.spritesheet('dracstud', 'assets/level2/doll/stud.png', {
            frameWidth: 176,
            frameHeight: 95
        });
        this.load.spritesheet('draccacc', 'assets/level2/doll/cacc.png', {
            frameWidth: 183,
            frameHeight: 145
        });
        this.load.spritesheet('dracglass', 'assets/level2/doll/glass.png', {
            frameWidth: 128,
            frameHeight: 83
        });
        this.load.spritesheet('dracfbag', 'assets/level2/doll/fbag.png', {
            frameWidth: 110,
            frameHeight: 85
        });




        this.load.start();
        level1background.x = safeArea.x - 300
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            level1background.x = safeArea.x - 300

            camerabg.x = safeArea.x - 300 -
                300
            if (!cupboardstart) {
                cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)
            } else {
                cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            }
            if (!startgame1) {
                level1grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 40
            } else {
                level1grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 200
            }
            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25
        })
        resize()
    },
    update: function () {
        resize()
    },
});

function level1start() {
    activecat()



    setTimeout(dressdollgrpstartani, 100)

    function dressdollgrpstartani() {
        playsoundeffects('dollin');
        game.scene.scenes[pageNo].tweens.add({
            targets: level1grp,
            x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 40,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: level1dressclickstart1,
            callbackScope: this
        });
    }

    function level1dressclickstart1() {
        level1grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 40
        cupboardstart = true
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            scaleX: -1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            scaleX: 1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
            onComplete: level1topclickstart1,
            callbackScope: this
        });
    }

    function activeglow() {
        if (darr1[0] > 0) {
            leveltopmark.x = game['level1top' + darr1[0]].x
            leveltopmark.y = game['level1top' + darr1[0]].y
        }

        if (darr1[1] > 0) {
            levelhairmark.x = game['level1hair' + darr1[1]].x
            levelhairmark.y = game['level1hair' + darr1[1]].y
        }

        if (darr1[2] > 0) {
            levelchainmark.x = game['level1chain' + darr1[2]].x
            levelchainmark.y = game['level1chain' + darr1[2]].y
        }
        if (darr1[3] > 0) {
            levelstudmark.x = game['level1stud' + darr1[3]].x
            levelstudmark.y = game['level1stud' + darr1[3]].y
        }
        if (darr1[4] > 0) {
            levelaccmark.x = game['level1acc' + darr1[4]].x
            levelaccmark.y = game['level1acc' + darr1[4]].y
        }
        if (darr1[5] > 0) {
            levelhandmark.x = game['level1acc' + darr1[5]].x
            levelhandmark.y = game['level1acc' + darr1[5]].y
        }
        if (darr1[11] > 0) {
            levelheadmark.x = game['level1acc' + darr1[11]].x
            levelheadmark.y = game['level1acc' + darr1[11]].y
        }


        if (darr1[6] > 0) {
            levelbottommark.x = game['level1bottom' + darr1[6]].x
            levelbottommark.y = game['level1bottom' + darr1[6]].y
        }
        if (darr1[7] > 0) {
            levelovermark.x = game['level1over' + darr1[7]].x
            levelovermark.y = game['level1over' + darr1[7]].y
        }

        if (darr1[8] > 0) {
            levelstockmark.x = game['level1stock' + darr1[8]].x
            levelstockmark.y = game['level1stock' + darr1[8]].y
        }
        if (darr1[9] > 0) {
            levelbagmark.x = game['level1bag' + darr1[9]].x
            levelbagmark.y = game['level1bag' + darr1[9]].y
        }
        if (darr1[10] > 0) {
            levelhatmark.x = game['level1hat' + darr1[10]].x
            levelhatmark.y = game['level1hat' + darr1[10]].y
        }
        if (darr1[12] > 0) {
            levelglassmark.x = game['level1glass' + darr1[12]].x
            levelglassmark.y = game['level1glass' + darr1[12]].y
        }

    }

    function activecat() {
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        levelhandmark.alpha = 0
        levelheadmark.alpha = 0
        for (i = 12; i >= 1; i--) {
            game['level1top' + i].alpha = 1
            game['level1bottom' + i].alpha = 1

        }
        for (i = 8; i >= 1; i--) {
            game['level1hair' + i].alpha = 1
            game['level1stock' + i].alpha = 1
            game['level1over' + i].alpha = 1
            game['level1hat' + i].alpha = 1

        }
        for (i = 6; i >= 1; i--) {

            game['level1chain' + i].alpha = 1
            game['level1stud' + i].alpha = 1
            game['level1acc' + i].alpha = 1
            game['level1glass' + i].alpha = 1
            game['level1bag' + i].alpha = 1

        }
        if (darr1[0] > 0) {
            leveltopmark.x = game['level1top' + darr1[0]].x
            leveltopmark.y = game['level1top' + darr1[0]].y
        }

        if (darr1[1] > 0) {
            levelhairmark.x = game['level1hair' + darr1[1]].x
            levelhairmark.y = game['level1hair' + darr1[1]].y
        }

        if (darr1[2] > 0) {
            levelchainmark.x = game['level1chain' + darr1[2]].x
            levelchainmark.y = game['level1chain' + darr1[2]].y
        }
        if (darr1[3] > 0) {
            levelstudmark.x = game['level1stud' + darr1[3]].x
            levelstudmark.y = game['level1stud' + darr1[3]].y
        }
        if (darr1[4] > 0) {
            levelaccmark.x = game['level1acc' + darr1[4]].x
            levelaccmark.y = game['level1acc' + darr1[4]].y
        }
        if (darr1[5] > 0) {
            levelhandmark.x = game['level1acc' + darr1[5]].x
            levelhandmark.y = game['level1acc' + darr1[5]].y
        }
        if (darr1[11] > 0) {
            levelheadmark.x = game['level1acc' + darr1[11]].x
            levelheadmark.y = game['level1acc' + darr1[11]].y
        }


        if (darr1[6] > 0) {
            levelbottommark.x = game['level1bottom' + darr1[6]].x
            levelbottommark.y = game['level1bottom' + darr1[6]].y
        }
        if (darr1[7] > 0) {
            levelovermark.x = game['level1over' + darr1[7]].x
            levelovermark.y = game['level1over' + darr1[7]].y
        }

        if (darr1[8] > 0) {
            levelstockmark.x = game['level1stock' + darr1[8]].x
            levelstockmark.y = game['level1stock' + darr1[8]].y
        }
        if (darr1[9] > 0) {
            levelbagmark.x = game['level1bag' + darr1[9]].x
            levelbagmark.y = game['level1bag' + darr1[9]].y
        }
        if (darr1[10] > 0) {
            levelhatmark.x = game['level1hat' + darr1[10]].x
            levelhatmark.y = game['level1hat' + darr1[10]].y
        }
        if (darr1[12] > 0) {
            levelglassmark.x = game['level1glass' + darr1[12]].x
            levelglassmark.y = game['level1glass' + darr1[12]].y
        }

        for (i = 1; i <= 11; i++) {
            game['level1cat' + i].setFrame(0)
        }
        if (darr1[0] > 0) {
            game['level1top' + darr1[0]].alpha = 0.5
            game['level1cat' + 1].setFrame(1)
            if (game['level1top' + 1].visible && darr1[0] < 7 && darr1[0] != 0) {
                leveltopmark.alpha = 1
            } else if (game['level1top' + 7].visible && darr1[0] > 6 && darr1[0] != 0) {
                leveltopmark.alpha = 1
            } else {
                leveltopmark.alpha = 0
            }

        }


        if (darr1[6] > 0) {
            game['level1bottom' + darr1[6]].alpha = 0.5
            game['level1cat' + 2].setFrame(1)
            if (game['level1bottom' + 1].visible && darr1[6] < 7 && darr1[6] != 0) {
                levelbottommark.alpha = 1
            } else if (game['level1bottom' + 7].visible && darr1[6] > 6 && darr1[6] != 0) {
                levelbottommark.alpha = 1
            } else {
                levelbottommark.alpha = 0
            }

        }

        if (darr1[1] > 0) {
            game['level1hair' + darr1[1]].alpha = 0.5
            game['level1cat' + 5].setFrame(1)
            if (game['level1hair' + 1].visible && darr1[1] < 5 && darr1[1] != 0) {
                levelhairmark.alpha = 1
            } else if (game['level1hair' + 5].visible && darr1[1] > 4 && darr1[1] != 0) {
                levelhairmark.alpha = 1
            } else {
                levelhairmark.alpha = 0
            }

        }



        if (darr1[10] > 0) {
            game['level1hat' + darr1[10]].alpha = 0.5
            game['level1cat' + 8].setFrame(1)
            if (game['level1hat' + 1].visible && darr1[10] < 5 && darr1[10] != 0) {
                levelhatmark.alpha = 1
            } else if (game['level1hat' + 5].visible && darr1[10] > 4 && darr1[10] != 0) {
                levelhatmark.alpha = 1
            } else {
                levelhatmark.alpha = 0
            }

        }
        if (darr1[8] > 0) {
            game['level1stock' + darr1[8]].alpha = 0.5
            game['level1cat' + 7].setFrame(1)
            if (game['level1stock' + 1].visible && darr1[8] < 5 && darr1[8] != 0) {
                levelstockmark.alpha = 1
            } else if (game['level1stock' + 5].visible && darr1[8] > 4 && darr1[8] != 0) {
                levelstockmark.alpha = 1
            } else {
                levelstockmark.alpha = 0
            }

        }



        if (darr1[9] > 0) {
            game['level1bag' + darr1[9]].alpha = 0.5
            game['level1cat' + 6].setFrame(1)
            if (game['level1bag' + 1].visible && darr1[9] != 0) {
                levelbagmark.alpha = 1
            } else {
                levelbagmark.alpha = 0
            }
        }
        if (darr1[2] > 0) {
            game['level1chain' + darr1[2]].alpha = 0.5
            game['level1cat' + 10].setFrame(1)
            if (game['level1chain' + 1].visible && darr1[2] != 0) {
                levelchainmark.alpha = 1
            } else {
                levelchainmark.alpha = 0
            }
        }
        if (darr1[3] > 0) {
            game['level1stud' + darr1[3]].alpha = 0.5
            game['level1cat' + 11].setFrame(1)
            if (game['level1stud' + 1].visible && darr1[3] != 0) {
                levelstudmark.alpha = 1
            } else {
                levelstudmark.alpha = 0
            }
        }
        if (darr1[12] > 0) {
            game['level1glass' + darr1[12]].alpha = 0.5
            game['level1cat' + 3].setFrame(1)
            if (game['level1glass' + 1].visible && darr1[12] != 0) {
                levelglassmark.alpha = 1
            } else {
                levelglassmark.alpha = 0
            }
        }

        //        

        if (darr1[7] > 0) {
            game['level1over' + darr1[7]].alpha = 0.5
            game['level1cat' + 4].setFrame(1)
            if (game['level1over' + 1].visible && darr1[7] < 5 && darr1[7] != 0) {
                levelovermark.alpha = 1
            } else if (game['level1over' + 5].visible && darr1[7] > 4 && darr1[7] != 0) {
                levelovermark.alpha = 1
            } else {
                levelovermark.alpha = 0
            }

        }

        if (darr1[4] > 0) {
            game['level1acc' + darr1[4]].alpha = 0.5
            game['level1cat' + 9].setFrame(1)
            if (game['level1acc' + 2].visible && darr1[4] > 1 && darr1[4] < 4 && darr1[4] != 0) {
                levelaccmark.alpha = 1
            } else if (game['level1acc' + 6].visible && darr1[4] >= 6 && darr1[4] != 0) {
                levelaccmark.alpha = 1
            } else {
                levelaccmark.alpha = 0
            }

        }
        if (darr1[5] > 0) {
            game['level1acc' + darr1[5]].alpha = 0.5
            game['level1cat' + 9].setFrame(1)
            if (game['level1acc' + 1].visible && darr1[5] > 0 && darr1[5] < 5 && darr1[5] != 0) {
                levelhandmark.alpha = 1
            } else {
                levelhandmark.alpha = 0
            }

        }


        if (darr1[11] > 0) {
            game['level1acc' + darr1[11]].alpha = 0.5
            game['level1cat' + 9].setFrame(1)
            if (game['level1acc' + 5].visible && darr1[11] != 0) {
                levelheadmark.alpha = 1
            } else {
                levelheadmark.alpha = 0
            }
        }
        //         if (darr1[5] > 0) {
        //            game['level1acc' + darr1[5]].alpha = 0.5
        //            if (game['level1acc' + 1].visible && darr1[5] != 0) {
        //                levelhandmark.alpha = 1
        //            } else {
        //                levelhandmark.alpha = 0
        //            }
        //        }
        //        if (darr1[11] > 0) {
        //            game['level1acc' + darr1[11]].alpha = 0.5
        //            if (game['level1acc' + 1].visible && darr1[11] != 0) {
        //                levelheadmark.alpha = 1
        //            } else {
        //                levelheadmark.alpha = 0
        //            }
        //        }
        //
        //        if (darr1[8] > 0) {
        //            game['level1stock' + darr1[8]].alpha = 0.5
        //            if (game['level1stock' + 1].visible && darr1[8] < 5 && darr1[8] != 0) {
        //                levelstockmark.alpha = 1
        //            } else if (game['level1stock' +5].visible && darr1[8] > 4 && darr1[8] != 0) {
        //                levelstockmark.alpha = 1
        //            } else {
        //                levelstockmark.alpha = 0
        //            }
        //
        //        }
        //
        //



    }



    function level1topclickstart1() {
        level1grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 40
        cupboardstart = true

        cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
            onComplete: level1topclickstart,
            callbackScope: this
        });
    }

    function level1topclickstart() {


        for (i = 12; i >= 1; i--) {
            game['level1top' + i].on('pointerover', etopOverFun)
            game['level1top' + i].on('pointerout', etopOutFun)
            game['level1top' + i].on('pointerdown', etopFun1)
            game['level1top' + i].on('pointerup', etopupFun)
        }

        function etopOverFun(ev) {
            this.setScale(1.05)
            if (darr1[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }

        }

        function etopOutFun(ev) {
            this.setScale(1)
            if (darr1[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun(ev) {
            this.setScale(1.05)
            if (darr1[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }
        }

        function etopFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr1[0] == parseInt(sno)) {
                franktop.setFrame(0)
                franktopshade.setFrame(0)
                frankhtop.setFrame(0)
                darr1[0] = 0
            } else {
                darr1[0] = parseInt(sno)
                franktop.setFrame(parseInt(sno))
                franktopshade.setFrame(parseInt(sno))
                frankhtop.setFrame(parseInt(sno))
            }

            if (darr1[7] > 0 && darr1[0] >= 0) {
                franktop.setFrame(darr1[0] + 13)
                frankhtop.setFrame(darr1[0] + 13)

            } else {
                franktop.setFrame(darr1[0])
                frankhtop.setFrame(darr1[0])
            }
            btnvisFun()
            activecat()
            activeglow()
        }


        for (i = 8; i >= 1; i--) {
            game['level1hair' + i].on('pointerover', ehairOverFun)
            game['level1hair' + i].on('pointerout', ehairOutFun)
            game['level1hair' + i].on('pointerdown', hairFun)
            game['level1hair' + i].on('pointerup', etopupFun1)
        }

        function ehairOverFun(ev) {
            this.setScale(1.05)
            if (darr1[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function ehairOutFun(ev) {
            this.setScale(1)
            if (darr1[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun1(ev) {
            this.setScale(1.05)
            if (darr1[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function hairFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr1[1] == parseInt(sno)) {
                frankbhair.setFrame(0)
                frankhair.setFrame(0)
                darr1[1] = 0
            } else {
                darr1[1] = parseInt(sno)
                frankbhair.setFrame(parseInt(sno))
                frankhair.setFrame(parseInt(sno))

            }
            if (darr1[10] == 7 && darr1[1] >= 0) {
                frankhair.setFrame(darr1[1] + 9)
            } else if (darr1[10] == 8 && darr1[1] >= 0) {
                frankhair.setFrame(darr1[1] + 18)
            } else {
                frankhair.setFrame(darr1[1])
            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level1chain' + i].on('pointerover', echainOverFun)
            game['level1chain' + i].on('pointerout', echainOutFun)
            game['level1chain' + i].on('pointerup', etopupFun2)
            game['level1chain' + i].on('pointerdown', chainFun)
        }

        function echainOverFun(ev) {
            this.setScale(1.05)
            if (darr1[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function echainOutFun(ev) {
            this.setScale(1)
            if (darr1[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun2(ev) {
            this.setScale(1.05)
            if (darr1[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function chainFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart3 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)

            if (darr1[2] == parseInt(sno)) {
                frankchain.setFrame(0)
                darr1[2] = 0
            } else {
                darr1[2] = parseInt(sno)
                frankchain.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()

        }
        for (i = 6; i >= 1; i--) {
            game['level1stud' + i].on('pointerover', estudOverFun)
            game['level1stud' + i].on('pointerout', estudOutFun)
            game['level1stud' + i].on('pointerup', etopupFun3)
            game['level1stud' + i].on('pointerdown', studFun)
        }

        function estudOverFun(ev) {
            this.setScale(1.05)
            if (darr1[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function estudOutFun(ev) {
            this.setScale(1)
            if (darr1[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun3(ev) {
            this.setScale(1.05)
            if (darr1[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function studFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr1[3] == parseInt(sno)) {
                frankstud.setFrame(0)
                darr1[3] = 0
            } else {
                darr1[3] = parseInt(sno)
                frankstud.setFrame(parseInt(sno))
            }
            btnvisFun()
            activecat()
            activeglow()
        }



        for (i = 3; i >= 2; i--) {
            game['level1acc' + i].on('pointerover', eaccOverFun)
            game['level1acc' + i].on('pointerout', eaccOutFun)
            game['level1acc' + i].on('pointerup', etopupFun4)
            game['level1acc' + i].on('pointerdown', accFun)
        }
        for (i = 6; i >= 6; i--) {
            game['level1acc' + i].on('pointerover', eaccOverFun)
            game['level1acc' + i].on('pointerout', eaccOutFun)
            game['level1acc' + i].on('pointerup', etopupFun4)
            game['level1acc' + i].on('pointerdown', accFun)
        }

        function eaccOverFun(ev) {
            this.setScale(1.05)
            if (darr1[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }

        }

        function eaccOutFun(ev) {
            this.setScale(1)
            if (darr1[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun4(ev) {
            this.setScale(1.05)
            if (darr1[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }

        }

        function accFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr1[4] == parseInt(sno)) {
                frankmacc.setFrame(0)
                darr1[4] = 0
            } else {
                darr1[4] = parseInt(sno)
                frankmacc.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 1; i >= 1; i--) {
            game['level1acc' + i].on('pointerover', emikeOverFun)
            game['level1acc' + i].on('pointerout', emikeOutFun)
            game['level1acc' + i].on('pointerup', etopupFun5)
            game['level1acc' + i].on('pointerdown', mikeFun)
        }
        for (i = 4; i >= 4; i--) {
            game['level1acc' + i].on('pointerover', emikeOverFun)
            game['level1acc' + i].on('pointerout', emikeOutFun)
            game['level1acc' + i].on('pointerup', etopupFun5)
            game['level1acc' + i].on('pointerdown', mikeFun)
        }

        function emikeOverFun(ev) {
            this.setScale(1.05)
            if (darr1[5] == this.texture.key.substr(9)) {
                levelhandmark.setScale(1.05)
            }

        }

        function emikeOutFun(ev) {
            this.setScale(1)
            if (darr1[5] == this.texture.key.substr(9)) {
                levelhandmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun5(ev) {
            this.setScale(1.05)
            if (darr1[5] == this.texture.key.substr(9)) {
                levelhandmark.setScale(1.05)
            }

        }

        function mikeFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr1[5] == parseInt(sno)) {
                frankacc.setFrame(0)
                darr1[5] = 0
            } else {
                darr1[5] = parseInt(sno)
                frankacc.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 5; i >= 5; i--) {
            game['level1acc' + i].on('pointerover', eheadOverFun)
            game['level1acc' + i].on('pointerout', eheadOutFun)
            game['level1acc' + i].on('pointerup', eacctopupFun)
            game['level1acc' + i].on('pointerdown', headFun)
        }

        function eheadOverFun(ev) {
            this.setScale(1.05)
            if (darr1[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1.05)
            }

        }

        function eheadOutFun(ev) {
            this.setScale(1)
            if (darr1[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function eacctopupFun(ev) {
            this.setScale(1.05)
            if (darr1[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1.05)
            }

        }

        function headFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr1[11] == parseInt(sno)) {
                frankheadacc.setFrame(0)
                darr1[11] = 0
            } else {
                darr1[11] = parseInt(sno)
                frankheadacc.setFrame(parseInt(sno))
            }
            if (darr1[11] > 0) {
                frankcacc.setFrame(0)
                frankbacc.setFrame(0)
            }


            if (darr1[10] == 8 && darr1[11] > 0) {
                darr1[10] = 0
                frankcacc.setFrame(0)
                frankbacc.setFrame(0)
            } else {
                frankcacc.setFrame(darr1[10])
                frankbacc.setFrame(darr1[10])
            }


            //            if (darr1[11] == 5 && darr1[1] >= 0) {
            //                frankhair.setFrame(darr1[1])
            //            }
            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 6; i >= 1; i--) {
            game['level1glass' + i].on('pointerover', eglassOverFun)
            game['level1glass' + i].on('pointerout', eglassOutFun)
            game['level1glass' + i].on('pointerup', eglasstopupFun)
            game['level1glass' + i].on('pointerdown', glassFun)
        }

        function eglassOverFun(ev) {
            this.setScale(1.05)
            if (darr1[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function eglassOutFun(ev) {
            this.setScale(1)
            if (darr1[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function eglasstopupFun(ev) {
            this.setScale(1.05)
            if (darr1[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function glassFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)

            if (darr1[12] == parseInt(sno)) {
                frankglass.setFrame(0)
                darr1[12] = 0
            } else {
                darr1[12] = parseInt(sno)
                frankglass.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 12; i >= 1; i--) {
            game['level1bottom' + i].on('pointerover', ebottomOverFun)
            game['level1bottom' + i].on('pointerout', ebottomOutFun)
            game['level1bottom' + i].on('pointerdown', bottomFun)
            game['level1bottom' + i].on('pointerup', etopupFun6)
        }

        function ebottomOverFun(ev) {
            this.setScale(1.05)
            if (darr1[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function ebottomOutFun(ev) {
            this.setScale(1)
            if (darr1[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun6(ev) {
            this.setScale(1.05)
            if (darr1[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function bottomFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(12)
            if (darr1[6] == parseInt(sno)) {
                frankbottom.setFrame(0)
                frankbottomshade.setFrame(0)
                darr1[6] = 0
            } else {
                darr1[6] = parseInt(sno)
                frankbottom.setFrame(parseInt(sno))
                frankbottomshade.setFrame(parseInt(sno))
            }


            if (darr1[6] == 0 && darr1[7] > 0) {
                frankbottom.setFrame(13)
            } else if (darr1[6] == 1 && darr1[7] > 0) {
                frankbottom.setFrame(14)
            } else if (darr1[6] == 2 && darr1[7] > 0) {
                frankbottom.setFrame(15)
            } else if (darr1[6] == 7 && darr1[7] > 0) {
                frankbottom.setFrame(16)
            } else if (darr1[6] == 9 && darr1[7] > 0) {
                frankbottom.setFrame(17)
            }
            //            if (darr1[9] == 6 && (darr1[6] == 1 || darr1[6] == 2 || darr1[6] == 4 || darr1[6] == 5)) {
            //                frankstock.setFrame(9)
            //            } else if (darr1[9] == 6 && (darr1[6] == 6 || darr1[6] == 7 || darr1[6] == 9 || darr1[6] == 10)) {
            //                frankstock.setFrame(10)
            //            } else {
            //                frankstock.setFrame(darr1[9])
            //            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level1over' + i].on('pointerover', eoverOverFun)
            game['level1over' + i].on('pointerout', eoverOutFun)
            game['level1over' + i].on('pointerdown', overFun)
            game['level1over' + i].on('pointerup', etopupFun7)
        }

        function eoverOverFun(ev) {
            this.setScale(1.05)
            if (darr1[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function eoverOutFun(ev) {
            this.setScale(1)
            if (darr1[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun7(ev) {
            this.setScale(1.05)
            if (darr1[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function overFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr1[7] == parseInt(sno)) {
                frankbover.setFrame(0)
                frankover.setFrame(0)
                frankovershade.setFrame(0)
                frankhover.setFrame(0)
                darr1[7] = 0
            } else {
                darr1[7] = parseInt(sno)
                frankover.setFrame(parseInt(sno))
                frankhover.setFrame(parseInt(sno))
                frankbover.setFrame(0)
                frankovershade.setFrame(parseInt(sno))
            }
            if (darr1[7] == 6) {
                frankbover.setFrame(1)
            }
            if (darr1[7] > 0 && darr1[0] >= 0) {
                franktop.setFrame(darr1[0] + 13)
                frankhtop.setFrame(darr1[0] + 13)

            } else {
                franktop.setFrame(darr1[0])
                frankhtop.setFrame(darr1[0])
            }
            if (darr1[6] == 0 && darr1[7] > 0) {
                frankbottom.setFrame(13)
            } else if (darr1[6] == 1 && darr1[7] > 0) {
                frankbottom.setFrame(14)
            } else if (darr1[6] == 2 && darr1[7] > 0) {
                frankbottom.setFrame(15)
            } else if (darr1[6] == 7 && darr1[7] > 0) {
                frankbottom.setFrame(16)
            } else if (darr1[6] == 9 && darr1[7] > 0) {
                frankbottom.setFrame(16)
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level1stock' + i].on('pointerover', escarfOverFun)
            game['level1stock' + i].on('pointerout', escarfOutFun)
            game['level1stock' + i].on('pointerdown', scarfFun)
            game['level1stock' + i].on('pointerup', etopupFun8)
        }

        function escarfOverFun(ev) {
            this.setScale(1.05)
            if (darr1[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }

        }

        function escarfOutFun(ev) {
            this.setScale(1)
            if (darr1[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun8(ev) {
            this.setScale(1.05)
            if (darr1[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }
        }

        function scarfFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr1[8] == parseInt(sno)) {
                frankstock.setFrame(0)
                darr1[8] = 0
            } else {
                darr1[8] = parseInt(sno)
                frankstock.setFrame(parseInt(sno))

            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level1bag' + i].on('pointerover', ebagOverFun)
            game['level1bag' + i].on('pointerout', ebagOutFun)
            game['level1bag' + i].on('pointerdown', level1bagFun)
            game['level1bag' + i].on('pointerup', etopupFun10)
        }

        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr1[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr1[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun10(ev) {
            this.setScale(1.05)
            if (darr1[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }
        }

        function level1bagFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr1[9] == parseInt(sno)) {
                frankbag.setFrame(0)
                frankbbag.setFrame(0)
                darr1[9] = 0
            } else {
                darr1[9] = parseInt(sno)
                frankbag.setFrame(parseInt(sno))
                frankbbag.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 1; i <= 8; i++) {
            game['level1hat' + i].on('pointerover', ehatOverFun)
            game['level1hat' + i].on('pointerout', ehatOutFun)
            game['level1hat' + i].on('pointerdown', level1hatFun)
            game['level1hat' + i].on('pointerup', etopupFun11)
        }

        function ehatOverFun(ev) {
            this.setScale(1.05)
            if (darr1[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function ehatOutFun(ev) {
            this.setScale(1)
            if (darr1[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun11(ev) {
            this.setScale(1.05)
            if (darr1[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function level1hatFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr1[10] == parseInt(sno)) {
                frankcacc.setFrame(0)
                frankbacc.setFrame(0)
                darr1[10] = 0
            } else {
                darr1[10] = parseInt(sno)
                frankcacc.setFrame(parseInt(sno))
                frankbacc.setFrame(parseInt(sno))
            }


            if (darr1[10] == 8 && darr1[11] > 0) {
                darr1[11] = 0
                frankheadacc.setFrame(0)
            } else {
                frankheadacc.setFrame(darr1[11])
            }


            if (darr1[10] == 7 && darr1[1] >= 0) {
                frankhair.setFrame(darr1[1] + 9)
            } else if (darr1[10] == 8 && darr1[1] >= 0) {
                frankhair.setFrame(darr1[1] + 18)
            } else {
                frankhair.setFrame(darr1[1])
            }

            btnvisFun()
            activecat()
            activeglow()
        }



        function btnvisFun() {

            if (btnstart1 && done2.visible == false) {
                done2.visible = true
                done2.setScale(0)
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    scaleX: 1,
                    scaleY: 1,
                    ease: 'Linear',
                    duration: 500,
                });
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    angle: -360,
                    ease: 'Linear',
                    duration: 500,
                });

            }
        }

    }

    larrow.on('pointerdown', larrowdownstart)

    function larrowdownstart() {
        playsoundeffects('clickss')
        if (game['level1top' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level1top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level1top' + i].visible = true
            }

            if (darr1[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr1[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level1top' + 7].visible) {
            level1dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level1top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level1top' + i].visible = true
            }
            if (darr1[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr1[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level1bottom' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level1bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level1bottom' + i].visible = true
            }
            if (darr1[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr1[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level1bottom' + 7].visible) {
            level1dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level1bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level1bottom' + i].visible = true
            }
            if (darr1[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr1[6] != 0) {
                levelbottommark.alpha = 1
            }
        }


        if (game['level1hat' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level1hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level1hat' + i].visible = true
            }
            if (darr1[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr1[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level1hat' + 5].visible) {
            level1dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level1hat' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level1hat' + i].visible = false
            }

            if (darr1[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr1[10] != 0) {
                levelhatmark.alpha = 1
            }
        }
        if (game['level1over' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level1over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level1over' + i].visible = true
            }
            if (darr1[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr1[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level1over' + 5].visible) {
            level1dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level1over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level1over' + i].visible = false
            }

            if (darr1[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr1[7] != 0) {
                levelovermark.alpha = 1
            }
        }
        if (game['level1hair' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level1hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level1hair' + i].visible = true
            }

            if (darr1[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr1[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level1hair' + 5].visible) {
            level1dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level1hair' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level1hair' + i].visible = false
            }
            if (darr1[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr1[1] != 0) {
                levelhairmark.alpha = 1
            }
        }

        if (game['level1stock' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level1stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level1stock' + i].visible = true
            }

            if (darr1[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr1[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level1stock' + 5].visible) {
            level1dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level1stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level1stock' + i].visible = true
            }
            if (darr1[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr1[8] != 0) {
                levelstockmark.alpha = 1
            }
        }



    }
    rarrow.on('pointerdown', rarrowdownstart)

    function rarrowdownstart() {
        playsoundeffects('clickss')
        if (game['level1top' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level1top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level1top' + i].visible = true
            }

            if (darr1[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr1[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level1top' + 7].visible) {
            level1dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level1top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level1top' + i].visible = true
            }
            if (darr1[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr1[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level1bottom' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level1bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level1bottom' + i].visible = true
            }
            if (darr1[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr1[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level1bottom' + 7].visible) {
            level1dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level1bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level1bottom' + i].visible = true
            }
            if (darr1[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr1[6] != 0) {
                levelbottommark.alpha = 1
            }
        }


        if (game['level1hat' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level1hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level1hat' + i].visible = true
            }
            if (darr1[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr1[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level1hat' + 5].visible) {
            level1dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level1hat' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level1hat' + i].visible = false
            }

            if (darr1[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr1[10] != 0) {
                levelhatmark.alpha = 1
            }
        }
        if (game['level1over' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level1over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level1over' + i].visible = true
            }
            if (darr1[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr1[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level1over' + 5].visible) {
            level1dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level1over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level1over' + i].visible = false
            }

            if (darr1[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr1[7] != 0) {
                levelovermark.alpha = 1
            }
        }
        if (game['level1hair' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level1hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level1hair' + i].visible = true
            }

            if (darr1[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr1[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level1hair' + 5].visible) {
            level1dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level1hair' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level1hair' + i].visible = false
            }
            if (darr1[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr1[1] != 0) {
                levelhairmark.alpha = 1
            }
        }

        if (game['level1stock' + 1].visible) {
            level1dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level1stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level1stock' + i].visible = true
            }

            if (darr1[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr1[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level1stock' + 5].visible) {
            level1dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level1stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level1stock' + i].visible = true
            }
            if (darr1[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr1[8] != 0) {
                levelstockmark.alpha = 1
            }
        }






    }

    level1back.on('pointerdown', level1backstart)

    function level1backstart() {
        level1lable.setFrame(0)
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        playsoundeffects('clickss')

        rarrow.visible = false
        level1back.visible = false
        larrow.visible = false
        level1dots.visible = false
        level1dots.setFrame(0)
        level1dots1.visible = false
        level1dots1.setFrame(0)
        for (i = 11; i >= 1; i--) {
            game['level1cat' + i].visible = true
        }

        for (i = 12; i >= 1; i--) {
            game['level1top' + i].visible = false
            game['level1bottom' + i].visible = false

        }
        for (i = 8; i >= 1; i--) {
            game['level1hair' + i].visible = false
            game['level1over' + i].visible = false
            game['level1hat' + i].visible = false
            game['level1stock' + i].visible = false

        }
        for (i = 6; i >= 1; i--) {

            game['level1chain' + i].visible = false
            game['level1stud' + i].visible = false
            game['level1bag' + i].visible = false
            game['level1glass' + i].visible = false
            game['level1acc' + i].visible = false

        }
        for (i = 11; i >= 1; i--) {
            game['level1cat' + i].setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
        }
        activecat()
        activeglow()
    }

    level1camera.on('pointerdown', cameradownstart)

    function cameradownstart() {
        playsoundeffects('clickss')


        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level1grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) + 200,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: cameradown1,
            callbackScope: this
        });


    }

    function cameradown1() {

        clickmute.visible = false
        soundmute.visible = false


        cupboardgroup.visible = false
        done2.visible = false
        level1back.visible = false
        level1delete.visible = false
        level1camera.visible = false



        game.scene.scenes[pageNo].tweens.add({
            targets: camerabg,
            alpha: 1,
            ease: 'Linear',
            duration: 50,
            repeat: 2,
            yoyo: true
        });
        setTimeout(hideAction, 500)

        function hideAction() {

            clickmute.visible = true
            soundmute.visible = true

            cupboardgroup.visible = true
            if (btnstart1) {
                done2.visible = true
            }

            level1back.visible = true
            level1delete.visible = true
            level1camera.visible = true
            setTimeout(cameradown2, 500)
        }
        var canvas;

        function exportCanvasAsPNG(id, fileName, dataUrl) {
            var canvasElement = document.getElementById(id);
            var MIME_TYPE = "image/png";
            var imgURL = dataUrl;
            var dlLink = document.createElement('a');
            dlLink.download = fileName;
            dlLink.href = imgURL;
            dlLink.dataset.downloadurl = [MIME_TYPE, dlLink.download, dlLink.href].join(':');
            document.body.appendChild(dlLink);
            dlLink.click();
            document.body.removeChild(dlLink);
        }
        game.renderer.snapshot(function (image) {
            var imgSrcs;
            imgSrcs = image.src
            exportCanvasAsPNG(canvas, 'monster-girls-back-to-school', imgSrcs);
        });
    }

    function cameradown2() {
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level1grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) + 35,
            ease: 'Back.easeOut',
            duration: 700,

        });
    }



    level1delete.on('pointerdown', level1deletestart)

    function level1deletestart() {
        playsoundeffects('clickss')



        franktop.setFrame(0)
        franktopshade.setFrame(0)
        frankhtop.setFrame(0)
        darr1[0] = 0
        frankbhair.setFrame(0)
        frankhair.setFrame(0)
        darr1[1] = 0
        frankchain.setFrame(0)
        darr1[2] = 0
        frankstud.setFrame(0)
        darr1[3] = 0
        frankmacc.setFrame(0)
        darr1[4] = 0
        frankacc.setFrame(0)
        darr1[5] = 0
        frankheadacc.setFrame(0)
        darr1[11] = 0
        frankglass.setFrame(0)
        darr1[12] = 0
        frankbottom.setFrame(0)
        frankbottomshade.setFrame(0)
        darr1[6] = 0
        frankbover.setFrame(0)
        frankover.setFrame(0)
        frankovershade.setFrame(0)
        frankhover.setFrame(0)
        darr1[7] = 0
        frankstock.setFrame(0)
        darr1[8] = 0
        frankbag.setFrame(0)
        frankbbag.setFrame(0)
        darr1[9] = 0
        frankcacc.setFrame(0)
        frankbacc.setFrame(0)
        darr1[10] = 0



        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        activecat()
        activeglow()
    }
    for (i = 11; i >= 1; i--) {
        game['level1cat' + i].on('pointerover', levelcatoverstart)
        game['level1cat' + i].on('pointerout', levelcatoutstart)
        game['level1cat' + i].on('pointerdown', levelcatdownstart)
    }


    function levelcatoverstart(ev) {
        this.setScale(1.05)
    }

    function levelcatoutstart(ev) {
        this.setScale(1)
        activecat()
    }

    function levelcatdownstart(ev) {
        rarrow.visible = false
        larrow.visible = false
        level1dots.visible = false
        level1dots.setFrame(0)
        level1dots1.visible = false
        level1back.visible = false
        level1dots1.setFrame(0)
        activecat()
        activeglow()
        playsoundeffects('clickss')
        sno = this.texture.key.substr(9)
        glowarr[0] = parseInt(sno)
        for (i = 1; i <= 11; i++) {
            game['level1cat' + i].setFrame(0)
        }



        if (parseInt(sno) == 1) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false
            //            if (darr1[0] > 0 && darr1[0] < 6) {
            leveltopmark.visible = true
            //            }
            level1lable.setFrame(1)
            level1back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level1dots.visible = true
            level1dots.setFrame(0)
            for (i = 1; i <= 11; i++) {
                game['level1cat' + i].visible = false
            }
            game['level1cat' + 1].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }


            for (i = 1; i <= 6; i++) {
                game['level1top' + i].visible = true
            }

        } else if (parseInt(sno) == 2) {
            level1lable.setFrame(2)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false
            //            if (darr1[6] > 0 && darr1[6] < 6) {
            levelbottommark.visible = true
            //            }
            level1back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level1dots.visible = true
            level1dots.setFrame(0)
            game['level1cat' + 2].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }

            for (i = 1; i <= 6; i++) {
                game['level1bottom' + i].visible = true
            }

        } else if (parseInt(sno) == 3) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false

            //            if (darr1[9] > 0 && darr1[9] < 6) {
            levelglassmark.visible = true
            //            }

            level1lable.setFrame(3)
            level1back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }
            game['level1cat' + 3].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }

            for (i = 1; i <= 6; i++) {
                game['level1glass' + i].visible = true
            }
        } else if (parseInt(sno) == 4) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false

            //            if (darr1[1] > 0 && darr1[1] < 6) {
            levelovermark.visible = true
            //            }
            level1lable.setFrame(4)
            level1back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level1dots.visible = true
            level1dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }
            game['level1cat' + 4].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }

            for (i = 1; i <= 4; i++) {
                game['level1over' + i].visible = true
            }
        } else if (parseInt(sno) == 5) {
            level1lable.setFrame(5)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false
            //            if (darr1[7] > 0) {
            levelhairmark.visible = true
            //            }
            level1back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level1dots.visible = true
            level1dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }
            game['level1cat' + 5].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level1hair' + i].visible = true
            }
        } else if (parseInt(sno) == 6) {
            level1lable.setFrame(6)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false
            //            if (darr1[10] > 0 && darr1[10] < 6) {
            levelbagmark.visible = true
            //            }

            level1back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }

            game['level1cat' + 6].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level1bag' + i].visible = true
            }
        } else if (parseInt(sno) == 7) {
            level1lable.setFrame(7)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false
            //
            //            if (darr1[4] > 0 && darr1[4] < 6) {
            levelstockmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level1dots.visible = true
            level1dots.setFrame(0)

            level1back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }

            game['level1cat' + 7].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level1stock' + i].visible = true
            }
        } else if (parseInt(sno) == 8) {
            level1lable.setFrame(8)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false

            //
            //            if (darr1[8] > 0 && darr1[8] < 6) {
            levelhatmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level1dots.visible = true
            level1dots.setFrame(0)

            level1back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }

            game['level1cat' + 8].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level1hat' + i].visible = true
            }
        } else if (parseInt(sno) == 9) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false
            //
            //            if (darr1[5] > 0 && darr1[5] < 6) {
            levelhandmark.visible = true
            levelaccmark.visible = true
            levelheadmark.visible = true
            //            }

            level1lable.setFrame(9)
            level1back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }

            game['level1cat' + 9].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level1acc' + i].visible = true
            }
        } else if (parseInt(sno) == 10) {
            level1lable.setFrame(10)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false

            //            if (darr1[2] > 0 && darr1[2] < 6) {
            levelchainmark.visible = true
            //            }
            level1back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }

            game['level1cat' + 10].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level1chain' + i].visible = true
            }
        } else if (parseInt(sno) == 11) {
            level1lable.setFrame(11)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelhandmark.visible = false
            levelheadmark.visible = false

            //            if (darr1[3] > 0 && darr1[3] < 6) {
            levelstudmark.visible = true
            //            }
            level1back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].visible = false
            }

            game['level1cat' + 11].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level1cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level1top' + i].visible = false
                game['level1bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level1hair' + i].visible = false
                game['level1over' + i].visible = false
                game['level1hat' + i].visible = false
                game['level1stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level1chain' + i].visible = false
                game['level1stud' + i].visible = false
                game['level1bag' + i].visible = false
                game['level1glass' + i].visible = false
                game['level1acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level1stud' + i].visible = true
            }
        }



    }

    done2.on('pointerover', done2overstart)
    done2.on('pointerout', done2outstart)
    done2.on('pointerdown', done2downstart)
    done2.on('pointerup', done2upstart)

    function done2overstart() {
        done2.anims.play('done2')
    }

    function done2outstart() {
        done2.anims.stop('done2')
    }

    function done2upstart() {
        this.setScale(1.05)
    }

    function done2downstart() {
        if (!startgame1 && loadFinish) {
            startgame1 = true
            playsoundeffects('clickss')
            done2.anims.stop('done2')
            done2.setFrame(10)
            if (level == 1) {
                level = 2
            }
            //            darr1[11] = frankbacc.frame.name
            //            darr1[12] = frankcacc.frame.name
            //            darr1[13] = frankbhair.frame.name
            //            darr1[14] = frankhair.frame.name
            //            darr1[15] = frankbover.frame.name
            //            darr1[16] = frankover.frame.name
            //            darr1[17] = frankovershade.frame.name
            //            darr1[18] = franktop.frame.name
            //            darr1[19] = frankbottom.frame.name
            //            darr1[20] = frankchain.frame.name
            //            darr1[21] = frankstud.frame.name
            //            darr1[22] = frankacc.frame.name
            //
            //            darr1[25] = frankstock.frame.name
            //            darr1[26] = frankmacc.frame.name
            //            darr1[27] = frankbottomshade.frame.name
            //            darr1[28] = franktopshade.frame.name
            saveFile()
            fillbackground.visible = true
            fillbackground.visible = true
            fillbackground.visible = true
            cupboardgroup.visible = false
            done2.visible = false
            rarrow.visible = false
            larrow.visible = false
            game.scene.scenes[pageNo].tweens.add({
                targets: level1grp,
                x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 200,
                ease: 'Back.easeOut',
                duration: 700,
                onComplete: doneclickstart1,
                callbackScope: this
            });
        }
    }

    function doneclickstart1() {
        level1grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 200
        dollgliter.x = 240
        dollgliter.y = 300
        playsoundeffects('complete');
        dollgliter.anims.load('dollgliter')
        dollgliter.anims.play('dollgliter')
        dollgliter.on('animationcomplete', dollglitercomplete, this);
    }

    function dollglitercomplete() {
        setTimeout(doneclickstart3, 500)
    }

    function doneclickstart3() {
        transitionIn();
    }
    game.scene.scenes[pageNo].tweens.add({
        targets: frankbhair,
        y: frankbhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankhead,
        y: frankhead.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankeye,
        y: frankeye.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankeyetop,
        y: frankeyetop.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });

    game.scene.scenes[pageNo].tweens.add({
        targets: franklips,
        y: franklips.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankeblink,
        y: frankeblink.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankebrow,
        y: frankebrow.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankhair,
        y: frankhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankstud,
        y: frankstud.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    //    game.scene.scenes[pageNo].tweens.add({
    //        targets: frankacc,
    //        y: frankacc.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankbacc,
        y: frankbacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: frankglass,
        y: frankglass.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    //     game.scene.scenes[pageNo].tweens.add({
    //        targets: frankfronttattoo,
    //        y: frankfronttattoo.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    if (darr1[11] > 0) {
        game.scene.scenes[pageNo].tweens.add({
            targets: frankheadacc,
            y: frankheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
    }
    game.scene.scenes[pageNo].tweens.add({
        targets: frankcacc,
        y: frankcacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });





    frankeblink.setFrame(esarr[0] + 1)
    t1 = game.scene.scenes[pageNo].time.addEvent({
        delay: 100,
        callback: frankheadanimation11,
        callbackScope: this
    })

    function frankheadanimation11() {
        frankeblink.setFrame(esarr[0])
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 5000,
            callback: frankheadanimation1,
            callbackScope: this
        })
    }

    function frankheadanimation1() {
        game.scene.scenes[pageNo].tweens.add({
            targets: frankstud,
            y: frankstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //         game.scene.scenes[pageNo].tweens.add({
        //        targets: frankacc,
        //        y: frankacc.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankbacc,
            y: frankbacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankglass,
            y: frankglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: frankfronttattoo,
        //        y: frankfronttattoo.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });

        if (darr1[11] > 0) {
            game.scene.scenes[pageNo].tweens.add({
                targets: frankheadacc,
                y: frankheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }

        game.scene.scenes[pageNo].tweens.add({
            targets: frankcacc,
            y: frankcacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankebrow,
            y: frankebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankbhair,
            y: frankbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankhead,
            y: frankhead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankeye,
            y: frankeye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankeyetop,
            y: frankeyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: franklips,
            y: franklips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankeblink,
            y: frankeblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankhair,
            y: frankhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        frankeblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 100,
            callback: frankheadanimation11,
            callbackScope: this
        })

        function frankheadanimation1() {
            frankeblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: frankheadanimation1,
                callbackScope: this
            })
        }
    }
}


var startgame6 = false
var btnstart1 = false
var btnstart2 = false
var btnstart3 = false
var btnstart4 = false
var btnstart5 = false
var cupboardstart = false
var glowarr = [0, 0, 0, 0]
var level2 = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function level2() {
        Phaser.Scene.call(this, {
            key: 'level2'
        });
    },
    preload: function () {
        loadFinish = false
        pageNo = 6
        dollIn = true
        cupboardstart = false
        settingval = false
        startgame6 = false
        btnstart1 = false
        btnstart2 = false
        btnstart3 = false
        btnstart4 = false
        btnstart5 = false
        glowarr = [0, 0, 0, 0]
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }
        this.cameras.main.setBounds(0, 0, world.width, world.height)
        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        level2background = this.add.image(0, 0, 'level2background').setOrigin(0, 0)
        level2background.x = safeArea.x - 300


        level2panel = this.add.sprite(496, 46, 'level1panel').setOrigin(0, 0)
        level2back = this.add.sprite(438, 362, 'level1back').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level2back.visible = false
        level2delete = this.add.sprite(439, 106, 'level1delete').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level2camera = this.add.sprite(439, 180, 'level1camera').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level2lable = this.add.sprite(489, 69, 'level1lable').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level2dots = this.add.sprite(612, 432, 'level1dots').setOrigin(0, 0)
        level2dots.visible = false
        level2dots1 = this.add.sprite(593, 432, 'level1dots1').setOrigin(0, 0)
        level2dots1.visible = true

        var edrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var edryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level2top' + i] = this.add.sprite(edrxrr[i], edryrr[i], 'level2top' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2top' + i].visible = false;
        }
        var ebrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level2bottom' + i] = this.add.sprite(ebrxrr[i], ebryrr[i], 'level2bottom' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2bottom' + i].visible = false;
        }
        var ehaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ehayrr = [, 205, 205, 327, 327, 209, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level2hair' + i] = this.add.sprite(ehaxrr[i], ehayrr[i], 'level2hair' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2hair' + i].visible = false;
        }
        var eovaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var eovayrr = [, 205, 205, 327.5, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level2over' + i] = this.add.sprite(eovaxrr[i], eovayrr[i], 'level2over' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2over' + i].visible = false;
        }
        var haaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var haayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level2hat' + i] = this.add.sprite(haaxrr[i], haayrr[i], 'level1hat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2hat' + i].visible = false;
        }
        var scarfaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var scarfayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level2stock' + i] = this.add.sprite(scarfaxrr[i], scarfayrr[i], 'level1stock' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2stock' + i].visible = false;
        }

        var ebgaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebgayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level2chain' + i] = this.add.sprite(ebgaxrr[i], ebgayrr[i], 'level2chain' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2chain' + i].visible = false
        }
        var estaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level2stud' + i] = this.add.sprite(estaxrr[i], estayrr[i], 'level2stud' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2stud' + i].visible = false;
        }

        var estgaxrr = [, 592, 707.5, 591.5, 707.5, 592, 707.5]
        var estgayrr = [, 183, 183, 289, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level2acc' + i] = this.add.sprite(estgaxrr[i], estgayrr[i], 'level2acc' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2acc' + i].visible = false;
        }
        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level2bag' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level2bag' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2bag' + i].visible = false;
        }

        var estglxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estglyrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level2glass' + i] = this.add.sprite(estglxrr[i], estglyrr[i], 'level2glass' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level2glass' + i].visible = false;
        }


        leveltopmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelbottommark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelovermark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelhatmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelbagmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelstockmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)


        levelhairmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelchainmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelstudmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelglassmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelaccmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelheadmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)



        leveltopmark.visible = false
        levelbottommark.visible = false
        levelovermark.visible = false
        levelhatmark.visible = false
        levelbagmark.visible = false
        levelstockmark.visible = false
        levelhairmark.visible = false
        levelchainmark.visible = false
        levelstudmark.visible = false
        levelglassmark.visible = false
        levelaccmark.visible = false
        levelheadmark.visible = false

        var cdaxrr = [, 518, 597, 681, 521, 602, 679, 520, 597, 676, 561, 647]
        var cdayrr = [, 118, 111, 110, 195, 197, 200, 283, 275, 283, 361, 363]
        for (i = 11; i >= 1; i--) {
            game['level2cat' + i] = this.add.sprite(cdaxrr[i], cdayrr[i], 'level1cat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
            game['level2cat' + i].x += parseFloat(game['level2cat' + i].width / 2)
            game['level2cat' + i].y += parseFloat(game['level2cat' + i].height / 2)
        }

        rarrow = this.add.sprite(530.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        rarrow.setScale(-0.9, 0.9)
        larrow = this.add.sprite(750.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        larrow.setScale(0.9, 0.9)
        rarrow.visible = false
        larrow.visible = false
        level2dots.visible = false


        //        game['level2cat' + 1].setFrame(1)
        fillbackground = game.scene.scenes[pageNo].add.image(0, 0, 'settingbackground').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        fillbackground.visible = false
        //        drachand
        dracbacc = this.add.sprite(544, 66, 'dracbacc').setOrigin(0, 0)
        dracbbag = this.add.sprite(509, 186, 'dracbbag').setOrigin(0, 0)
        dracbhair = this.add.sprite(501, 75, 'dracbhair').setOrigin(0.5, 0)
        dracbhair.x += parseFloat(dracbhair.width / 2)
        dracbody = this.add.sprite(504, 163, 'dracbody').setOrigin(0, 0)
        drachead = this.add.sprite(549, 70, 'drachead').setOrigin(0, 0)
        dracebrow = this.add.sprite(565, 105, 'dracebrow').setOrigin(0, 0)
        draceyetop = this.add.sprite(572, 110, 'draceyetop').setOrigin(0, 0)

        draceye = this.add.sprite(572, 119, 'draceye').setOrigin(0, 0)
        draclips = this.add.sprite(602, 149, 'draclips').setOrigin(0, 0)
        draceblink = this.add.sprite(574, 122, 'draceblink').setOrigin(0, 0)
        dractop = this.add.sprite(541, 182, 'dractop').setOrigin(0, 0)
        dracbottom = this.add.sprite(503, 296, 'dracbottom').setOrigin(0, 0)
        dracover = this.add.sprite(531, 180, 'dracover').setOrigin(0, 0)
        drachair = this.add.sprite(513, 33, 'drachair').setOrigin(0, 0)
        dracchain = this.add.sprite(582, 177, 'dracchain').setOrigin(0, 0)
        dracstud = this.add.sprite(546, 121, 'dracstud').setOrigin(0, 0)
        drachand = this.add.sprite(602, 303, 'drachand').setOrigin(0, 0)
        drachtop = this.add.sprite(522, 204, 'drachtop').setOrigin(0, 0)
        drachover = this.add.sprite(495, 200, 'drachover').setOrigin(0, 0)
        dracstock = this.add.sprite(530, 388, 'dracstock').setOrigin(0, 0)
        dracacc = this.add.sprite(546, 51, 'dracacc').setOrigin(0, 0)
        dracheadacc = this.add.sprite(546, 51, 'dracacc').setOrigin(0, 0)
        dracmacc = this.add.sprite(546, 51, 'dracacc').setOrigin(0, 0)
        dracglass = this.add.sprite(555, 113, 'dracglass').setOrigin(0, 0)
        dracbag = this.add.sprite(497, 187, 'dracbag').setOrigin(0, 0)
        dracfbag = this.add.sprite(596, 174, 'dracfbag').setOrigin(0, 0)


        dracbottomshade = this.add.sprite(510, 262, 'dracbottomshade').setOrigin(0, 0)
        dractopshade = this.add.sprite(510, 179, 'dractopshade').setOrigin(0, 0)
        dracovershade = this.add.sprite(506, 180, 'dracovershade').setOrigin(0, 0)

        draccacc = this.add.sprite(534, 15, 'draccacc').setOrigin(0, 0)
        level2grp = this.add.container()
        level2grp.add(dracbacc)

        level2grp.add(dracbbag)
        level2grp.add(dracbhair)

        level2grp.add(dracbody)
        level2grp.add(drachead)
        level2grp.add(draceye)
        level2grp.add(draceyetop)
        level2grp.add(draclips)
        level2grp.add(dracebrow)
        level2grp.add(draceblink)

        level2grp.add(dracbottomshade)
        level2grp.add(dractopshade)
        level2grp.add(dracovershade)
        level2grp.add(drachtop)
        level2grp.add(drachover)
        level2grp.add(dracstock)
        level2grp.add(dracbottom)
        level2grp.add(dractop)


        level2grp.add(dracover)
        level2grp.add(dracbag)
        level2grp.add(dracfbag)
        level2grp.add(dracmacc)
        level2grp.add(drachand)
        level2grp.add(dracchain)
        level2grp.add(drachair)
        level2grp.add(dracacc)
        level2grp.add(dracheadacc)
        level2grp.add(dracstud)
        level2grp.add(draccacc)
        level2grp.add(dracglass)




        dractop.setFrame(darr2[0])
        drachtop.setFrame(darr2[0])
        dractopshade.setFrame(darr2[0])
        dracbhair.setFrame(darr2[1])
        drachair.setFrame(darr2[1])
        dracchain.setFrame(darr2[2])
        dracstud.setFrame(darr2[3])
        dracmacc.setFrame(darr2[4])
        dracbottom.setFrame(darr2[6])
        dracbottomshade.setFrame(darr2[6])
        dracover.setFrame(darr2[7])
        drachover.setFrame(darr2[7])
        dracovershade.setFrame(darr2[7])
        dracstock.setFrame(darr2[8])
        //        dracbbag.setFrame(darr2[9])
        dracfbag.setFrame(darr2[9])
        dracbag.setFrame(darr2[9])
        //        dracbacc.setFrame(darr2[10])
        draccacc.setFrame(darr2[10])
        dracglass.setFrame(darr2[12])
        dracheadacc.setFrame(darr2[11])


        if (darr2[7] == 2 && darr2[0] >= 0) {
            dractop.setFrame(darr2[0] + 13)
            drachtop.setFrame(darr2[0] + 13)

        } else if (darr2[7] > 2 || darr2[7] == 1) {
            dractop.setFrame(darr2[0] + 26)

        } else {
            dractop.setFrame(darr2[0])
            drachtop.setFrame(darr2[0])

        }


        if (darr2[7] > 0 && darr2[7] != 2) {
            drachtop.setFrame(0)
        } else if (darr2[7] > 0 && darr2[7] == 2) {
            drachtop.setFrame(darr2[0] + 13)
        } else {
            drachtop.setFrame(darr2[0])
        }
        if (darr2[10] == 8 && darr2[1] >= 0) {
            drachair.setFrame(darr2[1] + 9)
        } else {
            drachair.setFrame(darr2[1])
        }
        if (darr2[11] > 0 && darr2[10] == 8) {
            darr2[10] = 0
            draccacc.setFrame(0)
            dracbacc.setFrame(0)
            drachair.setFrame(darr2[1])
        } else {
            draccacc.setFrame(darr2[10])
            //            dracbacc.setFrame(darr2[10])
        }

        if (darr2[7] > 0 && darr2[9] > 0) {
            dracfbag.setFrame(darr2[7])
        } else {
            dracfbag.setFrame(0)
        }
        if (darr2[10] == 8) {
            dracbacc.setFrame(1)
        } else {
            dracbacc.setFrame(0)
        }
        if (darr2[10] == 8 && darr2[1] >= 0) {
            drachair.setFrame(darr2[1] + 9)
        } else {
            drachair.setFrame(darr2[1])
        }
        if (darr2[10] == 8 && darr2[11] > 0) {
            dracheadacc.setFrame(0)
            darr2[11] = 0
        } else {
            dracheadacc.setFrame(darr2[11])
        }

        level2grp.x = -800
        cupboardgroup = this.add.container()
        cupboardgroup.add(level2panel)
        cupboardgroup.add(level2dots)
        cupboardgroup.add(level2dots1)
        cupboardgroup.add(larrow)
        cupboardgroup.add(rarrow)

        for (i = 12; i >= 1; i--) {
            cupboardgroup.add(game['level2top' + i])
            cupboardgroup.add(game['level2bottom' + i])

        }
        for (i = 8; i >= 1; i--) {
            cupboardgroup.add(game['level2hair' + i])
            cupboardgroup.add(game['level2stock' + i])
            cupboardgroup.add(game['level2hat' + i])
            cupboardgroup.add(game['level2over' + i])

        }
        for (i = 6; i >= 1; i--) {

            cupboardgroup.add(game['level2chain' + i])
            cupboardgroup.add(game['level2stud' + i])
            cupboardgroup.add(game['level2acc' + i])
            cupboardgroup.add(game['level2glass' + i])
            cupboardgroup.add(game['level2bag' + i])

        }


        for (i = 11; i >= 1; i--) {
            cupboardgroup.add(game['level2cat' + i])

        }
        cupboardgroup.add(leveltopmark)
        cupboardgroup.add(levelbottommark)
        cupboardgroup.add(levelovermark)
        cupboardgroup.add(levelhatmark)
        cupboardgroup.add(levelbagmark)
        cupboardgroup.add(levelaccmark)
        cupboardgroup.add(levelglassmark)
        cupboardgroup.add(levelhairmark)
        cupboardgroup.add(levelchainmark)
        cupboardgroup.add(levelstudmark)
        cupboardgroup.add(levelstockmark)
        cupboardgroup.add(levelheadmark)
        cupboardgroup.add(level2back)
        cupboardgroup.add(level2delete)
        cupboardgroup.add(level2camera)
        cupboardgroup.add(level2lable)



        rarrow.visible = false
        level2back.visible = false
        larrow.visible = false
        level2dots.visible = false
        level2dots.setFrame(0)
        level2dots1.visible = false
        level2dots1.setFrame(0)
        cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)

        dracbhair.angle = 1
        game.scene.scenes[pageNo].tweens.add({
            targets: dracbhair,
            angle: -1,
            ease: 'Linear',
            duration: 3000,
            repeat: -1,
            yoyo: true,
        });
        this.time.addEvent({
            delay: 2000,
            callback: level2dressdollanimation1,
            callbackScope: this
        })

        function level2dressdollanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: level2grp,
                y: 1.003,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: level2grp,
                y: level2grp.y - 1.5,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            this.time.addEvent({
                delay: 3000,
                callback: level2dressdollanimation1,
                callbackScope: this
            })
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: dracebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draceye,
            x: 572,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: draceyestart1,
            callbackScope: this
        });

        function draceyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: dracebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: draceye,
                x: 574,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: draceyestart2,
                callbackScope: this
            });
        }

        function draceyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: dracebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: draceye,
                x: 572,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: draceyestart3,
                callbackScope: this
            });
        }

        function draceyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: dracebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: draceye,
                x: 570,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: draceyestart4,
                callbackScope: this
            });
        }

        function draceyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: dracebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: draceye,
                x: 572,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: draceyestart1,
                callbackScope: this
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            x: rarrow.x + 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            x: larrow.x - 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });


        camerabg = this.add.image(0, 0, 'camerabg').setOrigin(0, 0)
        camerabg.x = safeArea.x - 300
        camerabg.alpha = 0
        dressgliter = this.add.sprite(630.85, 304.9, 'dressgliter').setOrigin(0.5, 0.5)
        anim = this.anims.create({
            key: 'dressgliter',
            frames: this.anims.generateFrameNumbers('dressgliter', {
                start: 0,
                end: 32
            }),
            frameRate: 30,
        });
        dressgliter.setBlendMode(Phaser.BlendModes.ADD);
        dollgliter = this.add.sprite(273, 72, 'dollgliter');
        anim = this.anims.create({
            key: 'dollgliter',
            frames: this.anims.generateFrameNumbers('dollgliter', {
                start: 0,
                end: 36
            }),
            frameRate: 30,
        });
        done2 = this.add.sprite(640, 540, 'done2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'done2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('done2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        done2.anims.load('done2')

        done2.visible = false
        level2grp.add(dressgliter)
        level2grp.add(dollgliter)
        cupboardgroup.add(done2)
        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;
        });

        this.load.spritesheet('clawbacc', 'assets/level3/doll/bacc.png', {
            frameWidth: 184,
            frameHeight: 132
        });


        this.load.spritesheet('clawbhair', 'assets/level3/doll/bhair.png', {
            frameWidth: 300,
            frameHeight: 313
        });
        this.load.image('clawbody', 'assets/level3/doll/body.png');
        this.load.image('clawhead', 'assets/level3/doll/head.png');
        //        this.load.image('clawhand', 'assets/level3/doll/hand.png');

        this.load.image('clawebrow', 'assets/level3/doll/ebrow.png');
        this.load.image('claweyetop', 'assets/level3/doll/eyetop.png');
        this.load.image('claweye', 'assets/level3/doll/eye.png');
        this.load.image('clawlips', 'assets/level3/doll/lips.png');

        this.load.spritesheet('claweblink', 'assets/level3/doll/eblink.png', {
            frameWidth: 98,
            frameHeight: 41
        });
        this.load.spritesheet('clawbottomshade', 'assets/level3/doll/bottomshade.png', {
            frameWidth: 186,
            frameHeight: 222
        });
        this.load.spritesheet('clawtopshade', 'assets/level3/doll/topshade.png', {
            frameWidth: 255,
            frameHeight: 283
        });
        this.load.spritesheet('clawovershade', 'assets/level3/doll/overshade.png', {
            frameWidth: 280,
            frameHeight: 271
        });
        this.load.spritesheet('clawstock', 'assets/level3/doll/stock.png', {
            frameWidth: 253,
            frameHeight: 379
        });
        this.load.spritesheet('clawbottom', 'assets/level3/doll/bottom.png', {
            frameWidth: 288,
            frameHeight: 339
        });
        this.load.spritesheet('clawtop', 'assets/level3/doll/top.png', {
            frameWidth: 272,
            frameHeight: 282
        });
        this.load.spritesheet('clawbag', 'assets/level3/doll/bag.png', {
            frameWidth: 129,
            frameHeight: 163
        });
        this.load.spritesheet('clawover', 'assets/level3/doll/over.png', {
            frameWidth: 264,
            frameHeight: 259
        });
        this.load.spritesheet('clawhtop', 'assets/level3/doll/htop.png', {
            frameWidth: 107,
            frameHeight: 72
        });

        //        this.load.spritesheet('clawmacc', 'assets/level3/doll/macc.png', {
        //            frameWidth: 335,
        //            frameHeight: 346
        //        });
        this.load.spritesheet('clawchain', 'assets/level3/doll/chain.png', {
            frameWidth: 90,
            frameHeight: 76
        });
        this.load.spritesheet('clawhair', 'assets/level3/doll/hair.png', {
            frameWidth: 240,
            frameHeight: 196
        });
        this.load.spritesheet('clawacc', 'assets/level3/doll/acc.png', {
            frameWidth: 323,
            frameHeight: 349
        });
        this.load.spritesheet('clawstud', 'assets/level3/doll/stud.png', {
            frameWidth: 161,
            frameHeight: 74
        });
        this.load.spritesheet('clawcacc', 'assets/level3/doll/cacc.png', {
            frameWidth: 207,
            frameHeight: 142
        });
        this.load.spritesheet('clawglass', 'assets/level3/doll/glass.png', {
            frameWidth: 126,
            frameHeight: 72
        });


        this.load.start();
        level2background.x = safeArea.x - 300
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            level2background.x = safeArea.x - 300
            camerabg.x = safeArea.x - 300


            if (!cupboardstart) {
                cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)
            } else {
                cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            }
            if (!startgame6) {
                level2grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 380
            } else {
                level2grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 200
            }
            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25
        })
        resize()
    },
    update: function () {
        resize()
    },
});

function level2start() {
    activecat()


    setTimeout(dressdollgrpstartani, 100)

    function dressdollgrpstartani() {
        playsoundeffects('dollin');
        game.scene.scenes[pageNo].tweens.add({
            targets: level2grp,
            x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 380,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: level2dressclickstart1,
            callbackScope: this
        });
    }

    function level2dressclickstart1() {
        level2grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 380
        cupboardstart = true
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            scaleX: -1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            scaleX: 1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
            onComplete: level2topclickstart1,
            callbackScope: this
        });
    }

    function activeglow() {
        if (darr2[0] > 0) {
            leveltopmark.x = game['level2top' + darr2[0]].x
            leveltopmark.y = game['level2top' + darr2[0]].y
        }

        if (darr2[1] > 0) {
            levelhairmark.x = game['level2hair' + darr2[1]].x
            levelhairmark.y = game['level2hair' + darr2[1]].y
        }

        if (darr2[2] > 0) {
            levelchainmark.x = game['level2chain' + darr2[2]].x
            levelchainmark.y = game['level2chain' + darr2[2]].y
        }
        if (darr2[3] > 0) {
            levelstudmark.x = game['level2stud' + darr2[3]].x
            levelstudmark.y = game['level2stud' + darr2[3]].y
        }
        if (darr2[4] > 0) {
            levelaccmark.x = game['level2acc' + darr2[4]].x
            levelaccmark.y = game['level2acc' + darr2[4]].y
        }

        if (darr2[11] > 0) {
            levelheadmark.x = game['level2acc' + darr2[11]].x
            levelheadmark.y = game['level2acc' + darr2[11]].y
        }


        if (darr2[6] > 0) {
            levelbottommark.x = game['level2bottom' + darr2[6]].x
            levelbottommark.y = game['level2bottom' + darr2[6]].y
        }
        if (darr2[7] > 0) {
            levelovermark.x = game['level2over' + darr2[7]].x
            levelovermark.y = game['level2over' + darr2[7]].y
        }

        if (darr2[8] > 0) {
            levelstockmark.x = game['level2stock' + darr2[8]].x
            levelstockmark.y = game['level2stock' + darr2[8]].y
        }
        if (darr2[9] > 0) {
            levelbagmark.x = game['level2bag' + darr2[9]].x
            levelbagmark.y = game['level2bag' + darr2[9]].y
        }
        if (darr2[10] > 0) {
            levelhatmark.x = game['level2hat' + darr2[10]].x
            levelhatmark.y = game['level2hat' + darr2[10]].y
        }
        if (darr2[12] > 0) {
            levelglassmark.x = game['level2glass' + darr2[12]].x
            levelglassmark.y = game['level2glass' + darr2[12]].y
        }

    }

    function activecat() {
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        levelheadmark.alpha = 0
        for (i = 12; i >= 1; i--) {
            game['level2top' + i].alpha = 1
            game['level2bottom' + i].alpha = 1

        }
        for (i = 8; i >= 1; i--) {
            game['level2hair' + i].alpha = 1
            game['level2stock' + i].alpha = 1
            game['level2over' + i].alpha = 1
            game['level2hat' + i].alpha = 1

        }
        for (i = 6; i >= 1; i--) {

            game['level2chain' + i].alpha = 1
            game['level2stud' + i].alpha = 1
            game['level2acc' + i].alpha = 1
            game['level2glass' + i].alpha = 1
            game['level2bag' + i].alpha = 1

        }
        if (darr2[0] > 0) {
            leveltopmark.x = game['level2top' + darr2[0]].x
            leveltopmark.y = game['level2top' + darr2[0]].y
        }

        if (darr2[1] > 0) {
            levelhairmark.x = game['level2hair' + darr2[1]].x
            levelhairmark.y = game['level2hair' + darr2[1]].y
        }

        if (darr2[2] > 0) {
            levelchainmark.x = game['level2chain' + darr2[2]].x
            levelchainmark.y = game['level2chain' + darr2[2]].y
        }
        if (darr2[3] > 0) {
            levelstudmark.x = game['level2stud' + darr2[3]].x
            levelstudmark.y = game['level2stud' + darr2[3]].y
        }
        if (darr2[4] > 0) {
            levelaccmark.x = game['level2acc' + darr2[4]].x
            levelaccmark.y = game['level2acc' + darr2[4]].y
        }

        if (darr2[11] > 0) {
            levelheadmark.x = game['level2acc' + darr2[11]].x
            levelheadmark.y = game['level2acc' + darr2[11]].y
        }


        if (darr2[6] > 0) {
            levelbottommark.x = game['level2bottom' + darr2[6]].x
            levelbottommark.y = game['level2bottom' + darr2[6]].y
        }
        if (darr2[7] > 0) {
            levelovermark.x = game['level2over' + darr2[7]].x
            levelovermark.y = game['level2over' + darr2[7]].y
        }

        if (darr2[8] > 0) {
            levelstockmark.x = game['level2stock' + darr2[8]].x
            levelstockmark.y = game['level2stock' + darr2[8]].y
        }
        if (darr2[9] > 0) {
            levelbagmark.x = game['level2bag' + darr2[9]].x
            levelbagmark.y = game['level2bag' + darr2[9]].y
        }
        if (darr2[10] > 0) {
            levelhatmark.x = game['level2hat' + darr2[10]].x
            levelhatmark.y = game['level2hat' + darr2[10]].y
        }
        if (darr2[12] > 0) {
            levelglassmark.x = game['level2glass' + darr2[12]].x
            levelglassmark.y = game['level2glass' + darr2[12]].y
        }

        for (i = 1; i <= 11; i++) {
            game['level2cat' + i].setFrame(0)
        }

        if (darr2[0] > 0) {
            game['level2top' + darr2[0]].alpha = 0.5
            game['level2cat' + 1].setFrame(1)
            if (game['level2top' + 1].visible && darr2[0] < 7 && darr2[0] != 0) {
                leveltopmark.alpha = 1
            } else if (game['level2top' + 7].visible && darr2[0] > 6 && darr2[0] != 0) {
                leveltopmark.alpha = 1
            } else {
                leveltopmark.alpha = 0
            }

        }


        if (darr2[6] > 0) {
            game['level2bottom' + darr2[6]].alpha = 0.5
            game['level2cat' + 2].setFrame(1)
            if (game['level2bottom' + 1].visible && darr2[6] < 7 && darr2[6] != 0) {
                levelbottommark.alpha = 1
            } else if (game['level2bottom' + 7].visible && darr2[6] > 6 && darr2[6] != 0) {
                levelbottommark.alpha = 1
            } else {
                levelbottommark.alpha = 0
            }

        }

        if (darr2[1] > 0) {
            game['level2hair' + darr2[1]].alpha = 0.5
            game['level2cat' + 5].setFrame(1)
            if (game['level2hair' + 1].visible && darr2[1] < 5 && darr2[1] != 0) {
                levelhairmark.alpha = 1
            } else if (game['level2hair' + 5].visible && darr2[1] > 4 && darr2[1] != 0) {
                levelhairmark.alpha = 1
            } else {
                levelhairmark.alpha = 0
            }

        }



        if (darr2[10] > 0) {
            game['level2hat' + darr2[10]].alpha = 0.5
            game['level2cat' + 8].setFrame(1)
            if (game['level2hat' + 1].visible && darr2[10] < 5 && darr2[10] != 0) {
                levelhatmark.alpha = 1
            } else if (game['level2hat' + 5].visible && darr2[10] > 4 && darr2[10] != 0) {
                levelhatmark.alpha = 1
            } else {
                levelhatmark.alpha = 0
            }

        }
        if (darr2[8] > 0) {
            game['level2stock' + darr2[8]].alpha = 0.5
            game['level2cat' + 7].setFrame(1)
            if (game['level2stock' + 1].visible && darr2[8] < 5 && darr2[8] != 0) {
                levelstockmark.alpha = 1
            } else if (game['level2stock' + 5].visible && darr2[8] > 4 && darr2[8] != 0) {
                levelstockmark.alpha = 1
            } else {
                levelstockmark.alpha = 0
            }

        }



        if (darr2[9] > 0) {
            game['level2bag' + darr2[9]].alpha = 0.5
            game['level2cat' + 6].setFrame(1)
            if (game['level2bag' + 1].visible && darr2[9] != 0) {
                levelbagmark.alpha = 1
            } else {
                levelbagmark.alpha = 0
            }
        }
        if (darr2[2] > 0) {
            game['level2chain' + darr2[2]].alpha = 0.5
            game['level2cat' + 10].setFrame(1)
            if (game['level2chain' + 1].visible && darr2[2] != 0) {
                levelchainmark.alpha = 1
            } else {
                levelchainmark.alpha = 0
            }
        }
        if (darr2[3] > 0) {
            game['level2stud' + darr2[3]].alpha = 0.5
            game['level2cat' + 11].setFrame(1)
            if (game['level2stud' + 1].visible && darr2[3] != 0) {
                levelstudmark.alpha = 1
            } else {
                levelstudmark.alpha = 0
            }
        }
        if (darr2[12] > 0) {
            game['level2glass' + darr2[12]].alpha = 0.5
            game['level2cat' + 3].setFrame(1)
            if (game['level2glass' + 1].visible && darr2[12] != 0) {
                levelglassmark.alpha = 1
            } else {
                levelglassmark.alpha = 0
            }
        }

        //        

        if (darr2[7] > 0) {
            game['level2over' + darr2[7]].alpha = 0.5
            game['level2cat' + 4].setFrame(1)
            if (game['level2over' + 1].visible && darr2[7] < 5 && darr2[7] != 0) {
                levelovermark.alpha = 1
            } else if (game['level2over' + 5].visible && darr2[7] > 4 && darr2[7] != 0) {
                levelovermark.alpha = 1
            } else {
                levelovermark.alpha = 0
            }

        }

        if (darr2[4] > 0) {
            game['level2acc' + darr2[4]].alpha = 0.5
            game['level2cat' + 9].setFrame(1)
            if (game['level2acc' + 2].visible && darr2[4] > 0 && darr2[4] < 5 && darr2[4] != 0) {
                levelaccmark.alpha = 1
            } else if (game['level2acc' + 6].visible && darr2[4] > 4 && darr2[4] < 7 && darr2[4] != 0) {
                levelaccmark.alpha = 1
            } else {
                levelaccmark.alpha = 0
            }

        }



        if (darr2[11] > 0) {
            game['level2acc' + darr2[11]].alpha = 0.5
            game['level2cat' + 9].setFrame(1)
            if (game['level2acc' + 5].visible && darr2[11] != 0) {
                levelheadmark.alpha = 1
            } else {
                levelheadmark.alpha = 0
            }
        }


    }

    level2camera.on('pointerdown', cameradownstart)

    function cameradownstart() {
        playsoundeffects('clickss')


        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level2grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) - 200,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: cameradown1,
            callbackScope: this
        });


    }

    function cameradown1() {

        clickmute.visible = false
        soundmute.visible = false


        cupboardgroup.visible = false
        done2.visible = false
        level2back.visible = false
        level2delete.visible = false
        level2camera.visible = false



        game.scene.scenes[pageNo].tweens.add({
            targets: camerabg,
            alpha: 1,
            ease: 'Linear',
            duration: 50,
            repeat: 2,
            yoyo: true
        });
        setTimeout(hideAction, 500)

        function hideAction() {

            clickmute.visible = true
            soundmute.visible = true


            cupboardgroup.visible = true
            if (btnstart1) {
                done2.visible = true
            }
            level2back.visible = true
            level2delete.visible = true
            level2camera.visible = true
            setTimeout(cameradown2, 500)
        }
        var canvas;

        function exportCanvasAsPNG(id, fileName, dataUrl) {
            var canvasElement = document.getElementById(id);
            var MIME_TYPE = "image/png";
            var imgURL = dataUrl;
            var dlLink = document.createElement('a');
            dlLink.download = fileName;
            dlLink.href = imgURL;
            dlLink.dataset.downloadurl = [MIME_TYPE, dlLink.download, dlLink.href].join(':');
            document.body.appendChild(dlLink);
            dlLink.click();
            document.body.removeChild(dlLink);
        }
        game.renderer.snapshot(function (image) {
            var imgSrcs;
            imgSrcs = image.src
            exportCanvasAsPNG(canvas, 'monster-girls-back-to-school', imgSrcs);
        });
    }

    function cameradown2() {
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level2grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) - 380,
            ease: 'Back.easeOut',
            duration: 700,

        });
    }



    function level2topclickstart1() {
        level2grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 380
        cupboardstart = true

        cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
            onComplete: level2topclickstart,
            callbackScope: this
        });
    }

    function level2topclickstart() {


        for (i = 12; i >= 1; i--) {
            game['level2top' + i].on('pointerover', etopOverFun)
            game['level2top' + i].on('pointerout', etopOutFun)
            game['level2top' + i].on('pointerdown', etopFun1)
            game['level2top' + i].on('pointerup', etopupFun)
        }

        function etopOverFun(ev) {
            this.setScale(1.05)
            if (darr2[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }

        }

        function etopOutFun(ev) {
            this.setScale(1)
            if (darr2[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun(ev) {
            this.setScale(1.05)
            if (darr2[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }
        }

        function etopFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr2[0] == parseInt(sno)) {
                dractop.setFrame(0)
                dractopshade.setFrame(0)
                drachtop.setFrame(0)
                darr2[0] = 0
            } else {
                darr2[0] = parseInt(sno)
                dractop.setFrame(parseInt(sno))
                dractopshade.setFrame(parseInt(sno))
                drachtop.setFrame(parseInt(sno))
            }

            if (darr2[7] == 2 && darr2[0] >= 0) {
                dractop.setFrame(darr2[0] + 13)
                drachtop.setFrame(darr2[0] + 13)

            } else if (darr2[7] > 2 || darr2[7] == 1) {
                dractop.setFrame(darr2[0] + 26)

            } else {
                dractop.setFrame(darr2[0])
                drachtop.setFrame(darr2[0])

            }


            if (darr2[7] > 0 && darr2[7] != 2) {
                drachtop.setFrame(0)
            } else if (darr2[7] > 0 && darr2[7] == 2) {
                drachtop.setFrame(darr2[0] + 13)
            } else {
                drachtop.setFrame(darr2[0])
            }
            btnvisFun()
            activecat()
            activeglow()
        }


        for (i = 8; i >= 1; i--) {
            game['level2hair' + i].on('pointerover', ehairOverFun)
            game['level2hair' + i].on('pointerout', ehairOutFun)
            game['level2hair' + i].on('pointerdown', hairFun)
            game['level2hair' + i].on('pointerup', etopupFun1)
        }

        function ehairOverFun(ev) {
            this.setScale(1.05)
            if (darr2[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function ehairOutFun(ev) {
            this.setScale(1)
            if (darr2[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun1(ev) {
            this.setScale(1.05)
            if (darr2[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function hairFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr2[1] == parseInt(sno)) {
                dracbhair.setFrame(0)
                drachair.setFrame(0)
                darr2[1] = 0
            } else {
                darr2[1] = parseInt(sno)
                dracbhair.setFrame(parseInt(sno))
                drachair.setFrame(parseInt(sno))

            }
            if (darr2[10] == 8 && darr2[1] >= 0) {
                drachair.setFrame(darr2[1] + 9)
            } else {
                drachair.setFrame(darr2[1])
            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level2chain' + i].on('pointerover', echainOverFun)
            game['level2chain' + i].on('pointerout', echainOutFun)
            game['level2chain' + i].on('pointerup', etopupFun2)
            game['level2chain' + i].on('pointerdown', chainFun)
        }

        function echainOverFun(ev) {
            this.setScale(1.05)
            if (darr2[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function echainOutFun(ev) {
            this.setScale(1)
            if (darr2[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun2(ev) {
            this.setScale(1.05)
            if (darr2[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function chainFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart3 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)

            if (darr2[2] == parseInt(sno)) {
                dracchain.setFrame(0)
                darr2[2] = 0
            } else {
                darr2[2] = parseInt(sno)
                dracchain.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()

        }
        for (i = 6; i >= 1; i--) {
            game['level2stud' + i].on('pointerover', estudOverFun)
            game['level2stud' + i].on('pointerout', estudOutFun)
            game['level2stud' + i].on('pointerup', etopupFun3)
            game['level2stud' + i].on('pointerdown', studFun)
        }

        function estudOverFun(ev) {
            this.setScale(1.05)
            if (darr2[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function estudOutFun(ev) {
            this.setScale(1)
            if (darr2[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun3(ev) {
            this.setScale(1.05)
            if (darr2[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function studFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr2[3] == parseInt(sno)) {
                dracstud.setFrame(0)
                darr2[3] = 0
            } else {
                darr2[3] = parseInt(sno)
                dracstud.setFrame(parseInt(sno))
            }
            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 3; i >= 1; i--) {
            game['level2acc' + i].on('pointerover', eaccOverFun)
            game['level2acc' + i].on('pointerout', eaccOutFun)
            game['level2acc' + i].on('pointerup', etopupFun4)
            game['level2acc' + i].on('pointerdown', accFun)
        }
        for (i = 6; i >= 5; i--) {
            game['level2acc' + i].on('pointerover', eaccOverFun)
            game['level2acc' + i].on('pointerout', eaccOutFun)
            game['level2acc' + i].on('pointerup', etopupFun4)
            game['level2acc' + i].on('pointerdown', accFun)
        }

        function eaccOverFun(ev) {
            this.setScale(1.05)
            if (darr2[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }

        }

        function eaccOutFun(ev) {
            this.setScale(1)
            if (darr2[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun4(ev) {
            this.setScale(1.05)
            if (darr2[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }

        }

        function accFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr2[4] == parseInt(sno)) {
                dracmacc.setFrame(0)
                darr2[4] = 0
            } else {
                darr2[4] = parseInt(sno)
                dracmacc.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }



        for (i = 4; i >= 4; i--) {
            game['level2acc' + i].on('pointerover', eheadOverFun)
            game['level2acc' + i].on('pointerout', eheadOutFun)
            game['level2acc' + i].on('pointerup', eacctopupFun)
            game['level2acc' + i].on('pointerdown', headFun)
        }

        function eheadOverFun(ev) {
            this.setScale(1.05)
            if (darr2[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1.05)
            }

        }

        function eheadOutFun(ev) {
            this.setScale(1)
            if (darr2[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function eacctopupFun(ev) {
            this.setScale(1.05)
            if (darr2[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1.05)
            }

        }

        function headFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr2[11] == parseInt(sno)) {
                dracheadacc.setFrame(0)
                darr2[11] = 0
            } else {
                darr2[11] = parseInt(sno)
                dracheadacc.setFrame(parseInt(sno))
            }
            if (darr2[11] > 0 && darr2[10] == 8) {
                darr2[10] = 0
                draccacc.setFrame(0)
                dracbacc.setFrame(0)
                drachair.setFrame(darr2[1])
            } else {
                draccacc.setFrame(darr2[10])
                //                dracbacc.setFrame(0)
            }



            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 6; i >= 1; i--) {
            game['level2glass' + i].on('pointerover', eglassOverFun)
            game['level2glass' + i].on('pointerout', eglassOutFun)
            game['level2glass' + i].on('pointerup', eglasstopupFun)
            game['level2glass' + i].on('pointerdown', glassFun)
        }

        function eglassOverFun(ev) {
            this.setScale(1.05)
            if (darr2[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function eglassOutFun(ev) {
            this.setScale(1)
            if (darr2[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function eglasstopupFun(ev) {
            this.setScale(1.05)
            if (darr2[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function glassFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            console.log(77)
            if (darr2[12] == parseInt(sno)) {
                dracglass.setFrame(0)
                darr2[12] = 0
            } else {
                darr2[12] = parseInt(sno)
                dracglass.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 12; i >= 1; i--) {
            game['level2bottom' + i].on('pointerover', ebottomOverFun)
            game['level2bottom' + i].on('pointerout', ebottomOutFun)
            game['level2bottom' + i].on('pointerdown', bottomFun)
            game['level2bottom' + i].on('pointerup', etopupFun6)
        }

        function ebottomOverFun(ev) {
            this.setScale(1.05)
            if (darr2[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function ebottomOutFun(ev) {
            this.setScale(1)
            if (darr2[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun6(ev) {
            this.setScale(1.05)
            if (darr2[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function bottomFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(12)
            if (darr2[6] == parseInt(sno)) {
                dracbottom.setFrame(0)
                dracbottomshade.setFrame(0)
                darr2[6] = 0
            } else {
                darr2[6] = parseInt(sno)
                dracbottom.setFrame(parseInt(sno))
                dracbottomshade.setFrame(parseInt(sno))
            }

            //            if (darr2[9] == 6 && (darr2[6] == 1 || darr2[6] == 2 || darr2[6] == 4 || darr2[6] == 5)) {
            //                dracstock.setFrame(9)
            //            } else if (darr2[9] == 6 && (darr2[6] == 6 || darr2[6] == 7 || darr2[6] == 9 || darr2[6] == 10)) {
            //                dracstock.setFrame(10)
            //            } else {
            //                dracstock.setFrame(darr2[9])
            //            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level2over' + i].on('pointerover', eoverOverFun)
            game['level2over' + i].on('pointerout', eoverOutFun)
            game['level2over' + i].on('pointerdown', overFun)
            game['level2over' + i].on('pointerup', etopupFun7)
        }

        function eoverOverFun(ev) {
            this.setScale(1.05)
            if (darr2[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function eoverOutFun(ev) {
            this.setScale(1)
            if (darr2[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun7(ev) {
            this.setScale(1.05)
            if (darr2[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function overFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr2[7] == parseInt(sno)) {
                dracover.setFrame(0)
                dracovershade.setFrame(0)
                drachover.setFrame(0)
                darr2[7] = 0
            } else {
                darr2[7] = parseInt(sno)
                dracover.setFrame(parseInt(sno))
                drachover.setFrame(parseInt(sno))

                dracovershade.setFrame(parseInt(sno))
            }

            if (darr2[7] == 2 && darr2[0] >= 0) {
                dractop.setFrame(darr2[0] + 13)
                drachtop.setFrame(darr2[0] + 13)

            } else if (darr2[7] > 2 || darr2[7] == 1) {
                dractop.setFrame(darr2[0] + 26)

            } else {
                dractop.setFrame(darr2[0])
                drachtop.setFrame(darr2[0])

            }
            if (darr2[7] > 0 && darr2[7] != 2) {
                drachtop.setFrame(0)
            } else if (darr2[7] > 0 && darr2[7] == 2) {
                drachtop.setFrame(darr2[0] + 13)
            } else {
                drachtop.setFrame(darr2[0])
            }

            if (darr2[7] > 0 && darr2[9] > 0) {
                dracfbag.setFrame(darr2[7])
            } else {
                dracfbag.setFrame(0)
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level2stock' + i].on('pointerover', escarfOverFun)
            game['level2stock' + i].on('pointerout', escarfOutFun)
            game['level2stock' + i].on('pointerdown', scarfFun)
            game['level2stock' + i].on('pointerup', etopupFun8)
        }

        function escarfOverFun(ev) {
            this.setScale(1.05)
            if (darr2[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }

        }

        function escarfOutFun(ev) {
            this.setScale(1)
            if (darr2[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun8(ev) {
            this.setScale(1.05)
            if (darr2[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }
        }

        function scarfFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr2[8] == parseInt(sno)) {
                dracstock.setFrame(0)
                darr2[8] = 0
            } else {
                darr2[8] = parseInt(sno)
                dracstock.setFrame(parseInt(sno))

            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level2bag' + i].on('pointerover', ebagOverFun)
            game['level2bag' + i].on('pointerout', ebagOutFun)
            game['level2bag' + i].on('pointerdown', level2bagFun)
            game['level2bag' + i].on('pointerup', etopupFun10)
        }

        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr2[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr2[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun10(ev) {
            this.setScale(1.05)
            if (darr2[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }
        }

        function level2bagFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr2[9] == parseInt(sno)) {
                dracbag.setFrame(0)
                //                dracbbag.setFrame(0)
                darr2[9] = 0
            } else {
                darr2[9] = parseInt(sno)
                dracbag.setFrame(parseInt(sno))
                //                dracbbag.setFrame(parseInt(sno))
            }
            if (darr2[7] > 0 && darr2[9] > 0) {
                dracfbag.setFrame(darr2[9])
            } else {
                dracfbag.setFrame(0)
            }
            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 1; i <= 8; i++) {
            game['level2hat' + i].on('pointerover', ehatOverFun)
            game['level2hat' + i].on('pointerout', ehatOutFun)
            game['level2hat' + i].on('pointerdown', level2hatFun)
            game['level2hat' + i].on('pointerup', etopupFun11)
        }

        function ehatOverFun(ev) {
            this.setScale(1.05)
            if (darr2[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function ehatOutFun(ev) {
            this.setScale(1)
            if (darr2[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun11(ev) {
            this.setScale(1.05)
            if (darr2[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function level2hatFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr2[10] == parseInt(sno)) {
                draccacc.setFrame(0)
                dracbacc.setFrame(0)
                darr2[10] = 0
            } else {
                darr2[10] = parseInt(sno)
                draccacc.setFrame(parseInt(sno))
                dracbacc.setFrame(0)
            }
            if (darr2[10] == 8) {
                dracbacc.setFrame(1)
            } else {
                dracbacc.setFrame(0)
            }
            if (darr2[10] == 8 && darr2[1] >= 0) {
                drachair.setFrame(darr2[1] + 9)
            } else {
                drachair.setFrame(darr2[1])
            }


            if (darr2[10] == 8 && darr2[11] > 0) {
                dracheadacc.setFrame(0)
                darr2[11] = 0
            } else {
                dracheadacc.setFrame(darr2[11])
            }
            //            dracheadacc.setFrame(0)
            //                darr2[11] = 0
            btnvisFun()
            activecat()
            activeglow()
        }



        function btnvisFun() {

            if (btnstart1 && done2.visible == false) {
                done2.visible = true
                done2.setScale(0)
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    scaleX: 1,
                    scaleY: 1,
                    ease: 'Linear',
                    duration: 500,
                });
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    angle: -360,
                    ease: 'Linear',
                    duration: 500,
                });

            }
        }

    }

    larrow.on('pointerdown', larrowdownstart)

    function larrowdownstart() {
        playsoundeffects('clickss')
        if (game['level2top' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level2top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level2top' + i].visible = true
            }

            if (darr2[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr2[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level2top' + 7].visible) {
            level2dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level2top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level2top' + i].visible = true
            }
            if (darr2[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr2[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level2bottom' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level2bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level2bottom' + i].visible = true
            }
            if (darr2[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr2[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level2bottom' + 7].visible) {
            level2dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level2bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level2bottom' + i].visible = true
            }
            if (darr2[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr2[6] != 0) {
                levelbottommark.alpha = 1
            }
        }


        if (game['level2hat' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level2hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level2hat' + i].visible = true
            }
            if (darr2[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr2[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level2hat' + 5].visible) {
            level2dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level2hat' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level2hat' + i].visible = false
            }

            if (darr2[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr2[10] != 0) {
                levelhatmark.alpha = 1
            }
        }
        if (game['level2over' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level2over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level2over' + i].visible = true
            }
            if (darr2[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr2[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level2over' + 5].visible) {
            level2dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level2over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level2over' + i].visible = false
            }

            if (darr2[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr2[7] != 0) {
                levelovermark.alpha = 1
            }
        }
        if (game['level2hair' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level2hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level2hair' + i].visible = true
            }

            if (darr2[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr2[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level2hair' + 5].visible) {
            level2dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level2hair' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level2hair' + i].visible = false
            }
            if (darr2[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr2[1] != 0) {
                levelhairmark.alpha = 1
            }
        }

        if (game['level2stock' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level2stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level2stock' + i].visible = true
            }

            if (darr2[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr2[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level2stock' + 5].visible) {
            level2dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level2stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level2stock' + i].visible = true
            }
            if (darr2[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr2[8] != 0) {
                levelstockmark.alpha = 1
            }
        }



    }
    rarrow.on('pointerdown', rarrowdownstart)

    function rarrowdownstart() {
        playsoundeffects('clickss')
        if (game['level2top' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level2top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level2top' + i].visible = true
            }

            if (darr2[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr2[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level2top' + 7].visible) {
            level2dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level2top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level2top' + i].visible = true
            }
            if (darr2[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr2[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level2bottom' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level2bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level2bottom' + i].visible = true
            }
            if (darr2[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr2[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level2bottom' + 7].visible) {
            level2dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level2bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level2bottom' + i].visible = true
            }
            if (darr2[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr2[6] != 0) {
                levelbottommark.alpha = 1
            }
        }


        if (game['level2hat' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level2hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level2hat' + i].visible = true
            }
            if (darr2[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr2[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level2hat' + 5].visible) {
            level2dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level2hat' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level2hat' + i].visible = false
            }

            if (darr2[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr2[10] != 0) {
                levelhatmark.alpha = 1
            }
        }
        if (game['level2over' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level2over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level2over' + i].visible = true
            }
            if (darr2[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr2[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level2over' + 5].visible) {
            level2dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level2over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level2over' + i].visible = false
            }

            if (darr2[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr2[7] != 0) {
                levelovermark.alpha = 1
            }
        }
        if (game['level2hair' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level2hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level2hair' + i].visible = true
            }

            if (darr2[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr2[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level2hair' + 5].visible) {
            level2dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level2hair' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level2hair' + i].visible = false
            }
            if (darr2[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr2[1] != 0) {
                levelhairmark.alpha = 1
            }
        }

        if (game['level2stock' + 1].visible) {
            level2dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level2stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level2stock' + i].visible = true
            }

            if (darr2[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr2[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level2stock' + 5].visible) {
            level2dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level2stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level2stock' + i].visible = true
            }
            if (darr2[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr2[8] != 0) {
                levelstockmark.alpha = 1
            }
        }






    }

    level2back.on('pointerdown', level2backstart)

    function level2backstart() {
        level2lable.setFrame(0)
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        playsoundeffects('clickss')

        rarrow.visible = false
        level2back.visible = false
        larrow.visible = false
        level2dots.visible = false
        level2dots.setFrame(0)
        level2dots1.visible = false
        level2dots1.setFrame(0)
        for (i = 11; i >= 1; i--) {
            game['level2cat' + i].visible = true
        }

        for (i = 12; i >= 1; i--) {
            game['level2top' + i].visible = false
            game['level2bottom' + i].visible = false

        }
        for (i = 8; i >= 1; i--) {
            game['level2hair' + i].visible = false
            game['level2over' + i].visible = false
            game['level2hat' + i].visible = false
            game['level2stock' + i].visible = false

        }
        for (i = 6; i >= 1; i--) {

            game['level2chain' + i].visible = false
            game['level2stud' + i].visible = false
            game['level2bag' + i].visible = false
            game['level2glass' + i].visible = false
            game['level2acc' + i].visible = false

        }
        for (i = 11; i >= 1; i--) {
            game['level2cat' + i].setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
        }
        activecat()
        activeglow()
    }
    level2delete.on('pointerdown', level2deletestart)

    function level2deletestart() {
        playsoundeffects('clickss')



        dractop.setFrame(0)
        dractopshade.setFrame(0)
        drachtop.setFrame(0)
        darr2[0] = 0
        dracbhair.setFrame(0)
        drachair.setFrame(0)
        darr2[1] = 0
        dracchain.setFrame(0)
        darr2[2] = 0
        dracstud.setFrame(0)
        darr2[3] = 0
        dracmacc.setFrame(0)
        darr2[4] = 0
        dracacc.setFrame(0)
        darr2[5] = 0
        dracheadacc.setFrame(0)
        darr2[11] = 0
        dracglass.setFrame(0)
        darr2[12] = 0
        dracbottom.setFrame(0)
        dracbottomshade.setFrame(0)
        darr2[6] = 0
        dracover.setFrame(0)
        dracovershade.setFrame(0)
        drachover.setFrame(0)
        dracfbag.setFrame(0)
        darr2[7] = 0
        dracstock.setFrame(0)
        darr2[8] = 0
        dracbag.setFrame(0)
        dracbbag.setFrame(0)
        darr2[9] = 0
        draccacc.setFrame(0)
        dracbacc.setFrame(0)
        darr2[10] = 0



        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        activecat()
        activeglow()
    }
    for (i = 11; i >= 1; i--) {
        game['level2cat' + i].on('pointerover', levelcatoverstart)
        game['level2cat' + i].on('pointerout', levelcatoutstart)
        game['level2cat' + i].on('pointerdown', levelcatdownstart)
    }


    function levelcatoverstart(ev) {
        this.setScale(1.05)
    }

    function levelcatoutstart(ev) {
        this.setScale(1)
        activecat()
    }

    function levelcatdownstart(ev) {
        rarrow.visible = false
        larrow.visible = false
        level2dots.visible = false
        level2dots.setFrame(0)
        level2dots1.visible = false
        level2back.visible = false
        level2dots1.setFrame(0)
        activecat()
        activeglow()
        playsoundeffects('clickss')
        sno = this.texture.key.substr(9)
        glowarr[0] = parseInt(sno)
        for (i = 1; i <= 11; i++) {
            game['level2cat' + i].setFrame(0)
        }



        if (parseInt(sno) == 1) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //            if (darr2[0] > 0 && darr2[0] < 6) {
            leveltopmark.visible = true
            //            }
            level2lable.setFrame(1)
            level2back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level2dots.visible = true
            level2dots.setFrame(0)
            for (i = 1; i <= 11; i++) {
                game['level2cat' + i].visible = false
            }
            game['level2cat' + 1].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }


            for (i = 1; i <= 6; i++) {
                game['level2top' + i].visible = true
            }

        } else if (parseInt(sno) == 2) {
            level2lable.setFrame(2)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //            if (darr2[6] > 0 && darr2[6] < 6) {
            levelbottommark.visible = true
            //            }
            level2back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level2dots.visible = true
            level2dots.setFrame(0)
            game['level2cat' + 2].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }

            for (i = 1; i <= 6; i++) {
                game['level2bottom' + i].visible = true
            }

        } else if (parseInt(sno) == 3) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //            if (darr2[9] > 0 && darr2[9] < 6) {
            levelglassmark.visible = true
            //            }

            level2lable.setFrame(3)
            level2back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }
            game['level2cat' + 3].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }

            for (i = 1; i <= 6; i++) {
                game['level2glass' + i].visible = true
            }
        } else if (parseInt(sno) == 4) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //            if (darr2[1] > 0 && darr2[1] < 6) {
            levelovermark.visible = true
            //            }
            level2lable.setFrame(4)
            level2back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level2dots.visible = true
            level2dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }
            game['level2cat' + 4].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }

            for (i = 1; i <= 4; i++) {
                game['level2over' + i].visible = true
            }
        } else if (parseInt(sno) == 5) {
            level2lable.setFrame(5)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //            if (darr2[7] > 0) {
            levelhairmark.visible = true
            //            }
            level2back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level2dots.visible = true
            level2dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }
            game['level2cat' + 5].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level2hair' + i].visible = true
            }
        } else if (parseInt(sno) == 6) {
            level2lable.setFrame(6)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //            if (darr2[10] > 0 && darr2[10] < 6) {
            levelbagmark.visible = true
            //            }

            level2back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }

            game['level2cat' + 6].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level2bag' + i].visible = true
            }
        } else if (parseInt(sno) == 7) {
            level2lable.setFrame(7)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //
            //            if (darr2[4] > 0 && darr2[4] < 6) {
            levelstockmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level2dots.visible = true
            level2dots.setFrame(0)

            level2back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }

            game['level2cat' + 7].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level2stock' + i].visible = true
            }
        } else if (parseInt(sno) == 8) {
            level2lable.setFrame(8)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //
            //            if (darr2[8] > 0 && darr2[8] < 6) {
            levelhatmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level2dots.visible = true
            level2dots.setFrame(0)

            level2back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }

            game['level2cat' + 8].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level2hat' + i].visible = true
            }
        } else if (parseInt(sno) == 9) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //
            //            if (darr2[5] > 0 && darr2[5] < 6) {
            levelaccmark.visible = true
            levelheadmark.visible = true
            //            }

            level2lable.setFrame(9)
            level2back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }

            game['level2cat' + 9].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level2acc' + i].visible = true
            }
        } else if (parseInt(sno) == 10) {
            level2lable.setFrame(10)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //            if (darr2[2] > 0 && darr2[2] < 6) {
            levelchainmark.visible = true
            //            }
            level2back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }

            game['level2cat' + 10].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level2chain' + i].visible = true
            }
        } else if (parseInt(sno) == 11) {
            level2lable.setFrame(11)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //            if (darr2[3] > 0 && darr2[3] < 6) {
            levelstudmark.visible = true
            //            }
            level2back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].visible = false
            }

            game['level2cat' + 11].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level2cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level2top' + i].visible = false
                game['level2bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level2hair' + i].visible = false
                game['level2over' + i].visible = false
                game['level2hat' + i].visible = false
                game['level2stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level2chain' + i].visible = false
                game['level2stud' + i].visible = false
                game['level2bag' + i].visible = false
                game['level2glass' + i].visible = false
                game['level2acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level2stud' + i].visible = true
            }
        }





    }

    done2.on('pointerover', done2overstart)
    done2.on('pointerout', done2outstart)
    done2.on('pointerdown', done2downstart)
    done2.on('pointerup', done2upstart)

    function done2overstart() {
        done2.anims.play('done2')
    }

    function done2outstart() {
        done2.anims.stop('done2')
    }

    function done2upstart() {
        this.setScale(1.05)
    }

    function done2downstart() {
        if (!startgame6 && loadFinish) {
            startgame6 = true
            playsoundeffects('clickss')
            done2.anims.stop('done2')
            done2.setFrame(10)
            if (level == 2) {
                level = 3
            }
            //            darr2[11] = dracbacc.frame.name
            //            darr2[12] = draccacc.frame.name
            //            darr2[13] = dracbhair.frame.name
            //            darr2[14] = drachair.frame.name
            //            darr2[16] = dracover.frame.name
            //            darr2[17] = dracovershade.frame.name
            //            darr2[18] = dractop.frame.name
            //            darr2[19] = dracbottom.frame.name
            //            darr2[20] = dracchain.frame.name
            //            darr2[21] = dracstud.frame.name
            //            darr2[22] = dracacc.frame.name
            //
            //            darr2[25] = dracstock.frame.name
            //            darr2[26] = dracmacc.frame.name
            //            darr2[27] = dracbottomshade.frame.name
            //            darr2[28] = dractopshade.frame.name
            saveFile()
            fillbackground.visible = true
            fillbackground.visible = true
            fillbackground.visible = true
            cupboardgroup.visible = false
            done2.visible = false
            rarrow.visible = false
            larrow.visible = false
            game.scene.scenes[pageNo].tweens.add({
                targets: level2grp,
                x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 200,
                ease: 'Back.easeOut',
                duration: 700,
                onComplete: doneclickstart1,
                callbackScope: this
            });
        }
    }

    function doneclickstart1() {
        level2grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 200
        dollgliter.x = 640
        dollgliter.y = 300
        playsoundeffects('complete');
        dollgliter.anims.load('dollgliter')
        dollgliter.anims.play('dollgliter')
        dollgliter.on('animationcomplete', dollglitercomplete, this);
    }

    function dollglitercomplete() {
        setTimeout(doneclickstart3, 500)
    }

    function doneclickstart3() {
        transitionIn();
    }
    game.scene.scenes[pageNo].tweens.add({
        targets: dracbhair,
        y: dracbhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: drachead,
        y: drachead.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: draceye,
        y: draceye.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: draceyetop,
        y: draceyetop.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });

    game.scene.scenes[pageNo].tweens.add({
        targets: draclips,
        y: draclips.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: draceblink,
        y: draceblink.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: dracebrow,
        y: dracebrow.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: drachair,
        y: drachair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: dracstud,
        y: dracstud.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    if (darr2[11] > 0) {
        game.scene.scenes[pageNo].tweens.add({
            targets: dracheadacc,
            y: dracheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
    }
    game.scene.scenes[pageNo].tweens.add({
        targets: dracbacc,
        y: dracbacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    //    game.scene.scenes[pageNo].tweens.add({
    //        targets: dracbacktatto,
    //        y: dracbacktatto.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    //     game.scene.scenes[pageNo].tweens.add({
    //        targets: dracfronttattoo,
    //        y: dracfronttattoo.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    game.scene.scenes[pageNo].tweens.add({
        targets: dracglass,
        y: dracglass.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: draccacc,
        y: draccacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });





    draceblink.setFrame(esarr[0] + 1)
    t1 = game.scene.scenes[pageNo].time.addEvent({
        delay: 100,
        callback: dracheadanimation11,
        callbackScope: this
    })

    function dracheadanimation11() {
        draceblink.setFrame(esarr[0])
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 5000,
            callback: dracheadanimation1,
            callbackScope: this
        })
    }

    function dracheadanimation1() {
        game.scene.scenes[pageNo].tweens.add({
            targets: dracstud,
            y: dracstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //         game.scene.scenes[pageNo].tweens.add({
        //        targets: dracacc,
        //        y: dracacc.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: dracbacc,
            y: dracbacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        if (darr2[11] > 0) {
            game.scene.scenes[pageNo].tweens.add({
                targets: dracheadacc,
                y: dracheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }

        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: dracfronttattoo,
        //        y: dracfronttattoo.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: dracglass,
            y: dracglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draccacc,
            y: draccacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: dracebrow,
            y: dracebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: dracbhair,
            y: dracbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: drachead,
            y: drachead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draceye,
            y: draceye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draceyetop,
            y: draceyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: draclips,
            y: draclips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draceblink,
            y: draceblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: drachair,
            y: drachair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        draceblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 100,
            callback: dracheadanimation11,
            callbackScope: this
        })

        function dracheadanimation1() {
            draceblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: dracheadanimation1,
                callbackScope: this
            })
        }
    }
}


var startgame7 = false
var btnstart1 = false
var btnstart2 = false
var btnstart3 = false
var btnstart4 = false
var btnstart5 = false
var cupboardstart = false
var glowarr = [0, 0, 0, 0]
var level3 = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function level3() {
        Phaser.Scene.call(this, {
            key: 'level3'
        });
    },
    preload: function () {
        loadFinish = false
        pageNo = 7
        dollIn = true
        cupboardstart = false
        settingval = false
        startgame7 = false
        btnstart1 = false
        btnstart2 = false
        btnstart3 = false
        btnstart4 = false
        btnstart5 = false
        glowarr = [0, 0, 0, 0]
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }
        this.cameras.main.setBounds(0, 0, world.width, world.height)
        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        level3background = this.add.image(0, 0, 'level3background').setOrigin(0, 0)
        level3background.x = safeArea.x - 300


        level3panel = this.add.sprite(496, 46, 'level1panel').setOrigin(0, 0)
        level3back = this.add.sprite(438, 362, 'level1back').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level3back.visible = false
        level3delete = this.add.sprite(439, 106, 'level1delete').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level3camera = this.add.sprite(439, 180, 'level1camera').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level3lable = this.add.sprite(489, 69, 'level1lable').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level3dots = this.add.sprite(612, 432, 'level1dots').setOrigin(0, 0)
        level3dots.visible = false
        level3dots1 = this.add.sprite(593, 432, 'level1dots1').setOrigin(0, 0)
        level3dots1.visible = true

        var edrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var edryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level3top' + i] = this.add.sprite(edrxrr[i], edryrr[i], 'level3top' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3top' + i].visible = false;
        }
        var ebrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level3bottom' + i] = this.add.sprite(ebrxrr[i], ebryrr[i], 'level3bottom' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3bottom' + i].visible = false;
        }
        var ehaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ehayrr = [, 205, 205, 327, 327, 209, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level3hair' + i] = this.add.sprite(ehaxrr[i], ehayrr[i], 'level3hair' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3hair' + i].visible = false;
        }
        var eovaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var eovayrr = [, 205, 205, 327.5, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level3over' + i] = this.add.sprite(eovaxrr[i], eovayrr[i], 'level3over' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3over' + i].visible = false;
        }
        var haaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var haayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level3hat' + i] = this.add.sprite(haaxrr[i], haayrr[i], 'level1hat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3hat' + i].visible = false;
        }
        var scarfaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var scarfayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level3stock' + i] = this.add.sprite(scarfaxrr[i], scarfayrr[i], 'level1stock' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3stock' + i].visible = false;
        }

        var ebgaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebgayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level3chain' + i] = this.add.sprite(ebgaxrr[i], ebgayrr[i], 'level3chain' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3chain' + i].visible = false
        }
        var estaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level3stud' + i] = this.add.sprite(estaxrr[i], estayrr[i], 'level3stud' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3stud' + i].visible = false;
        }

        var estgaxrr = [, 592, 707.5, 591.5, 707.5, 592, 707.5]
        var estgayrr = [, 183, 183, 289, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level3acc' + i] = this.add.sprite(estgaxrr[i], estgayrr[i], 'level3acc' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3acc' + i].visible = false;
        }
        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level3bag' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level3bag' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3bag' + i].visible = false;
        }

        var estglxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estglyrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level3glass' + i] = this.add.sprite(estglxrr[i], estglyrr[i], 'level3glass' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level3glass' + i].visible = false;
        }


        leveltopmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelbottommark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelovermark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelhatmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelbagmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelstockmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)


        levelhairmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelchainmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelstudmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelglassmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)

        levelaccmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelheadmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)



        leveltopmark.visible = false
        levelbottommark.visible = false
        levelovermark.visible = false
        levelhatmark.visible = false
        levelbagmark.visible = false
        levelstockmark.visible = false
        levelhairmark.visible = false
        levelchainmark.visible = false
        levelstudmark.visible = false
        levelglassmark.visible = false
        levelaccmark.visible = false
        levelheadmark.visible = false

        var cdaxrr = [, 518, 597, 681, 521, 602, 679, 520, 597, 676, 561, 647]
        var cdayrr = [, 118, 111, 110, 195, 197, 200, 283, 275, 283, 361, 363]
        for (i = 11; i >= 1; i--) {
            game['level3cat' + i] = this.add.sprite(cdaxrr[i], cdayrr[i], 'level1cat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
            game['level3cat' + i].x += parseFloat(game['level3cat' + i].width / 2)
            game['level3cat' + i].y += parseFloat(game['level3cat' + i].height / 2)
        }

        rarrow = this.add.sprite(530.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        rarrow.setScale(-0.9, 0.9)
        larrow = this.add.sprite(750.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        larrow.setScale(0.9, 0.9)
        rarrow.visible = false
        larrow.visible = false
        level3dots.visible = false

        //        game['level3cat' + 1].setFrame(1)
        fillbackground = game.scene.scenes[pageNo].add.image(0, 0, 'settingbackground').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        fillbackground.visible = false
        //        clawhand
        clawbacc = this.add.sprite(339, 30, 'clawbacc').setOrigin(0, 0)
        clawbhair = this.add.sprite(273, 50, 'clawbhair').setOrigin(0.5, 0)
        clawbhair.x += parseFloat(clawbhair.width / 2)
        clawbody = this.add.sprite(241, 165, 'clawbody').setOrigin(0, 0)
        clawhead = this.add.sprite(357, 69, 'clawhead').setOrigin(0, 0)
        clawebrow = this.add.sprite(376, 101, 'clawebrow').setOrigin(0, 0)
        claweyetop = this.add.sprite(377, 108, 'claweyetop').setOrigin(0, 0)

        claweye = this.add.sprite(375, 118, 'claweye').setOrigin(0, 0)
        clawlips = this.add.sprite(398, 143, 'clawlips').setOrigin(0, 0)
        claweblink = this.add.sprite(378, 121, 'claweblink').setOrigin(0, 0)
        clawtop = this.add.sprite(279, 165, 'clawtop').setOrigin(0, 0)
        clawbottom = this.add.sprite(266, 261, 'clawbottom').setOrigin(0, 0)
        clawover = this.add.sprite(271, 180, 'clawover').setOrigin(0, 0)
        clawhair = this.add.sprite(306, 30, 'clawhair').setOrigin(0, 0)
        clawchain = this.add.sprite(382, 173, 'clawchain').setOrigin(0, 0)
        clawstud = this.add.sprite(339, 128, 'clawstud').setOrigin(0, 0)
        clawhtop = this.add.sprite(279, 288, 'clawhtop').setOrigin(0, 0)
        clawstock = this.add.sprite(271, 373, 'clawstock').setOrigin(0, 0)
        clawacc = this.add.sprite(198, 23, 'clawacc').setOrigin(0, 0)
        clawheadacc = this.add.sprite(198, 23, 'clawacc').setOrigin(0, 0)
        clawmacc = this.add.sprite(198, 23, 'clawacc').setOrigin(0, 0)
        clawglass = this.add.sprite(366, 110, 'clawglass').setOrigin(0, 0)
        clawbag = this.add.sprite(222, 292, 'clawbag').setOrigin(0, 0)


        clawbottomshade = this.add.sprite(295, 275, 'clawbottomshade').setOrigin(0, 0)
        clawtopshade = this.add.sprite(277, 181, 'clawtopshade').setOrigin(0, 0)
        clawovershade = this.add.sprite(275, 185, 'clawovershade').setOrigin(0, 0)

        clawcacc = this.add.sprite(329, 23, 'clawcacc').setOrigin(0, 0)
        level3grp = this.add.container()
        level3grp.add(clawbacc)

        level3grp.add(clawbhair)

        level3grp.add(clawbody)
        level3grp.add(clawhead)
        level3grp.add(claweye)
        level3grp.add(claweyetop)
        level3grp.add(clawlips)
        level3grp.add(clawebrow)
        level3grp.add(claweblink)
        level3grp.add(clawbottomshade)
        level3grp.add(clawtopshade)
        level3grp.add(clawovershade)
        level3grp.add(clawhtop)
        level3grp.add(clawstock)
        level3grp.add(clawbottom)
        level3grp.add(clawtop)
        level3grp.add(clawover)
        level3grp.add(clawbag)
        level3grp.add(clawmacc)
        level3grp.add(clawchain)
        level3grp.add(clawhair)
        level3grp.add(clawacc)
        level3grp.add(clawheadacc)
        level3grp.add(clawstud)
        level3grp.add(clawcacc)
        level3grp.add(clawglass)


        clawbacc.setFrame(darr3[10])
        clawcacc.setFrame(darr3[10])
        clawbhair.setFrame(darr3[1])
        clawhair.setFrame(darr3[1])
        clawover.setFrame(darr3[7])
        clawovershade.setFrame(darr3[7])
        clawtop.setFrame(darr3[0])
        clawbottom.setFrame(darr3[6])
        clawchain.setFrame(darr3[2])
        clawstud.setFrame(darr3[3])
        clawstock.setFrame(darr3[8])
        clawbag.setFrame(darr3[9])
        clawmacc.setFrame(darr3[4])
        clawheadacc.setFrame(darr3[11])
        clawglass.setFrame(darr3[12])
        clawbottomshade.setFrame(darr3[6])
        clawtopshade.setFrame(darr3[0])
        clawhtop.setFrame(darr3[0])

        if ((darr3[7] > 0) && darr3[0] >= 0) {
            clawtop.setFrame(darr3[0] + 13)
            clawhtop.setFrame(0)
        }
        if ((darr3[10] == 7 || darr3[10] == 8) && darr3[1] >= 0) {
            clawhair.setFrame(darr3[1] + 9)
        } else {
            clawhair.setFrame(darr3[1])
        }
        if (darr3[11] > 0 && darr3[10] == 8) {
            darr3[10] = 0
            clawcacc.setFrame(0)
            clawbacc.setFrame(0)
            clawhair.setFrame(darr3[1])
        } else {
            clawcacc.setFrame(darr3[10])
            clawbacc.setFrame(darr3[10])
        }
        if (darr3[6] == 0 && darr3[7] > 0) {
            clawbottom.setFrame(13)
        } else if (darr3[6] == 2 && darr3[7] > 0) {
            clawbottom.setFrame(14)
        } else if (darr3[6] == 5 && darr3[7] > 0) {
            clawbottom.setFrame(15)
        } else if (darr3[6] == 6 && darr3[7] > 0) {
            clawbottom.setFrame(16)
        } else if (darr3[6] == 9 && darr3[7] > 0) {
            clawbottom.setFrame(17)
        } else if (darr3[6] == 10 && darr3[7] > 0) {
            clawbottom.setFrame(18)
        }
        if ((darr3[10] == 7 || darr3[10] == 8) && darr3[1] >= 0) {
            clawhair.setFrame(darr3[1] + 9)
        } else {
            clawhair.setFrame(darr3[1])
        }
        if (darr3[10] == 8 && darr3[11] > 0) {
            darr3[11] = 0
            clawheadacc.setFrame(0)
        } else {
            clawheadacc.setFrame(darr3[11])
        }

        level3grp.x = -800
        cupboardgroup = this.add.container()
        cupboardgroup.add(level3panel)
        cupboardgroup.add(level3dots)
        cupboardgroup.add(level3dots1)
        cupboardgroup.add(larrow)
        cupboardgroup.add(rarrow)

        for (i = 12; i >= 1; i--) {
            cupboardgroup.add(game['level3top' + i])
            cupboardgroup.add(game['level3bottom' + i])

        }
        for (i = 8; i >= 1; i--) {
            cupboardgroup.add(game['level3hair' + i])
            cupboardgroup.add(game['level3stock' + i])
            cupboardgroup.add(game['level3hat' + i])
            cupboardgroup.add(game['level3over' + i])

        }
        for (i = 6; i >= 1; i--) {

            cupboardgroup.add(game['level3chain' + i])
            cupboardgroup.add(game['level3stud' + i])
            cupboardgroup.add(game['level3acc' + i])
            cupboardgroup.add(game['level3glass' + i])
            cupboardgroup.add(game['level3bag' + i])

        }


        for (i = 11; i >= 1; i--) {
            cupboardgroup.add(game['level3cat' + i])

        }
        cupboardgroup.add(leveltopmark)
        cupboardgroup.add(levelbottommark)
        cupboardgroup.add(levelovermark)
        cupboardgroup.add(levelhatmark)
        cupboardgroup.add(levelbagmark)
        cupboardgroup.add(levelaccmark)
        cupboardgroup.add(levelglassmark)
        cupboardgroup.add(levelhairmark)
        cupboardgroup.add(levelchainmark)
        cupboardgroup.add(levelstudmark)
        cupboardgroup.add(levelstockmark)
        cupboardgroup.add(levelheadmark)
        cupboardgroup.add(level3back)
        cupboardgroup.add(level3delete)
        cupboardgroup.add(level3camera)
        cupboardgroup.add(level3lable)





        rarrow.visible = false
        level3back.visible = false
        larrow.visible = false
        level3dots.visible = false
        level3dots.setFrame(0)
        level3dots1.visible = false
        level3dots1.setFrame(0)
        cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)

        clawbhair.angle = 1
        game.scene.scenes[pageNo].tweens.add({
            targets: clawbhair,
            angle: -1,
            ease: 'Linear',
            duration: 3000,
            repeat: -1,
            yoyo: true,
        });
        this.time.addEvent({
            delay: 2000,
            callback: level3dressdollanimation1,
            callbackScope: this
        })

        function level3dressdollanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: level3grp,
                y: 1.003,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: level3grp,
                y: level3grp.y - 1.5,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            this.time.addEvent({
                delay: 3000,
                callback: level3dressdollanimation1,
                callbackScope: this
            })
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: clawebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: claweye,
            x: 375,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: claweyestart1,
            callbackScope: this
        });

        function claweyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: clawebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: claweye,
                x: 377,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: claweyestart2,
                callbackScope: this
            });
        }

        function claweyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: clawebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: claweye,
                x: 375,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: claweyestart3,
                callbackScope: this
            });
        }

        function claweyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: clawebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: claweye,
                x: 373,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: claweyestart4,
                callbackScope: this
            });
        }

        function claweyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: clawebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: claweye,
                x: 375,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: claweyestart1,
                callbackScope: this
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            x: rarrow.x + 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            x: larrow.x - 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });


        camerabg = this.add.image(0, 0, 'camerabg').setOrigin(0, 0)
        camerabg.x = safeArea.x - 300
        camerabg.alpha = 0
        dressgliter = this.add.sprite(430.85, 304.9, 'dressgliter').setOrigin(0.5, 0.5)
        anim = this.anims.create({
            key: 'dressgliter',
            frames: this.anims.generateFrameNumbers('dressgliter', {
                start: 0,
                end: 32
            }),
            frameRate: 30,
        });
        dressgliter.setBlendMode(Phaser.BlendModes.ADD);
        dollgliter = this.add.sprite(273, 72, 'dollgliter');
        anim = this.anims.create({
            key: 'dollgliter',
            frames: this.anims.generateFrameNumbers('dollgliter', {
                start: 0,
                end: 36
            }),
            frameRate: 30,
        });
        done2 = this.add.sprite(640, 540, 'done2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'done2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('done2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        done2.anims.load('done2')

        done2.visible = false
        level3grp.add(dressgliter)
        level3grp.add(dollgliter)
        cupboardgroup.add(done2)
        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;
        });

        this.load.spritesheet('hopebackhat', 'assets/level4/doll/bhacc.png', {
            frameWidth: 180,
            frameHeight: 99
        });
        this.load.spritesheet('hopebagover', 'assets/level4/doll/bagover.png', {
            frameWidth: 49,
            frameHeight: 63
        });

        this.load.image('hopebody', 'assets/level4/doll/body.png');
        this.load.image('hopehead', 'assets/level4/doll/head.png');
        this.load.image('hopehand', 'assets/level4/doll/hand.png');

        this.load.image('hopeebrow', 'assets/level4/doll/ebrow.png');
        this.load.image('hopeeyetop', 'assets/level4/doll/eyetop.png');
        this.load.image('hopeeye', 'assets/level4/doll/eye.png');
        this.load.image('hopelips', 'assets/level4/doll/lips.png');

        this.load.spritesheet('hopeeblink', 'assets/level4/doll/eblink.png', {
            frameWidth: 115,
            frameHeight: 51
        });

        this.load.spritesheet('hopetop', 'assets/level4/doll/top.png', {
            frameWidth: 153,
            frameHeight: 230
        });
        this.load.spritesheet('hopebottom', 'assets/level4/doll/bottom.png', {
            frameWidth: 233,
            frameHeight: 426
        });
        this.load.spritesheet('hopeover', 'assets/level4/doll/over.png', {
            frameWidth: 196,
            frameHeight: 235
        });
        this.load.spritesheet('hopehair', 'assets/level4/doll/hair.png', {
            frameWidth: 217,
            frameHeight: 304
        });
        this.load.spritesheet('hopebhair', 'assets/level4/doll/bhair.png', {
            frameWidth: 225,
            frameHeight: 453
        });
        this.load.spritesheet('hopechain', 'assets/level4/doll/chain.png', {
            frameWidth: 58,
            frameHeight: 62
        });
        this.load.spritesheet('hopestud', 'assets/level4/doll/stud.png', {
            frameWidth: 134,
            frameHeight: 72
        });


        this.load.spritesheet('hopeheadacc', 'assets/level4/doll/headacc.png', {
            frameWidth: 172,
            frameHeight: 118
        });
        this.load.spritesheet('hopeacc', 'assets/level4/doll/acc.png', {
            frameWidth: 236,
            frameHeight: 463
        });
        this.load.spritesheet('hopeglass', 'assets/level4/doll/glass.png', {
            frameWidth: 108,
            frameHeight: 58
        });
        this.load.spritesheet('hopebottomshade', 'assets/level4/doll/bottomshade.png', {
            frameWidth: 200,
            frameHeight: 415
        });
        this.load.spritesheet('hopetopshade', 'assets/level4/doll/topshade.png', {
            frameWidth: 166,
            frameHeight: 235
        });
        this.load.spritesheet('hopeovershade', 'assets/level4/doll/overshade.png', {
            frameWidth: 188,
            frameHeight: 229
        });


        this.load.spritesheet('hopebag', 'assets/level4/doll/bag.png', {
            frameWidth: 260,
            frameHeight: 391
        });
        this.load.spritesheet('hopebbag', 'assets/level4/doll/bbag.png', {
            frameWidth: 120,
            frameHeight: 153
        });
        this.load.spritesheet('hopestock', 'assets/level4/doll/stock.png', {
            frameWidth: 225,
            frameHeight: 360
        });

        this.load.spritesheet('hopehover', 'assets/level4/doll/handover.png', {
            frameWidth: 122,
            frameHeight: 147
        });

        this.load.spritesheet('hopehtop', 'assets/level4/doll/handtop.png', {
            frameWidth: 57,
            frameHeight: 127
        });


        this.load.start();
        level3background.x = safeArea.x - 300
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            level3background.x = safeArea.x - 300
            camerabg.x = safeArea.x - 300



            if (!cupboardstart) {
                cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)
            } else {
                cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            }
            if (!startgame7) {
                level3grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 180
            } else {
                level3grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 10
            }
            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25
        })
        resize()
    },
    update: function () {
        resize()
    },
});

function level3start() {
    activecat()



    setTimeout(dressdollgrpstartani, 100)

    function dressdollgrpstartani() {
        playsoundeffects('dollin');
        game.scene.scenes[pageNo].tweens.add({
            targets: level3grp,
            x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 180,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: level3dressclickstart1,
            callbackScope: this
        });
    }

    function level3dressclickstart1() {
        level3grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 180
        cupboardstart = true
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            scaleX: -1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            scaleX: 1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
            onComplete: level3topclickstart1,
            callbackScope: this
        });
    }

    function activeglow() {
        if (darr3[0] > 0) {
            leveltopmark.x = game['level3top' + darr3[0]].x
            leveltopmark.y = game['level3top' + darr3[0]].y
        }

        if (darr3[1] > 0) {
            levelhairmark.x = game['level3hair' + darr3[1]].x
            levelhairmark.y = game['level3hair' + darr3[1]].y
        }

        if (darr3[2] > 0) {
            levelchainmark.x = game['level3chain' + darr3[2]].x
            levelchainmark.y = game['level3chain' + darr3[2]].y
        }
        if (darr3[3] > 0) {
            levelstudmark.x = game['level3stud' + darr3[3]].x
            levelstudmark.y = game['level3stud' + darr3[3]].y
        }
        if (darr3[4] > 0) {
            levelaccmark.x = game['level3acc' + darr3[4]].x
            levelaccmark.y = game['level3acc' + darr3[4]].y
        }

        if (darr3[11] > 0) {
            levelheadmark.x = game['level3acc' + darr3[11]].x
            levelheadmark.y = game['level3acc' + darr3[11]].y
        }


        if (darr3[6] > 0) {
            levelbottommark.x = game['level3bottom' + darr3[6]].x
            levelbottommark.y = game['level3bottom' + darr3[6]].y
        }
        if (darr3[7] > 0) {
            levelovermark.x = game['level3over' + darr3[7]].x
            levelovermark.y = game['level3over' + darr3[7]].y
        }

        if (darr3[8] > 0) {
            levelstockmark.x = game['level3stock' + darr3[8]].x
            levelstockmark.y = game['level3stock' + darr3[8]].y
        }
        if (darr3[9] > 0) {
            levelbagmark.x = game['level3bag' + darr3[9]].x
            levelbagmark.y = game['level3bag' + darr3[9]].y
        }
        if (darr3[10] > 0) {
            levelhatmark.x = game['level3hat' + darr3[10]].x
            levelhatmark.y = game['level3hat' + darr3[10]].y
        }
        if (darr3[12] > 0) {
            levelglassmark.x = game['level3glass' + darr3[12]].x
            levelglassmark.y = game['level3glass' + darr3[12]].y
        }

    }

    function activecat() {
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        levelheadmark.alpha = 0
        for (i = 12; i >= 1; i--) {
            game['level3top' + i].alpha = 1
            game['level3bottom' + i].alpha = 1

        }
        for (i = 8; i >= 1; i--) {
            game['level3hair' + i].alpha = 1
            game['level3stock' + i].alpha = 1
            game['level3over' + i].alpha = 1
            game['level3hat' + i].alpha = 1

        }
        for (i = 6; i >= 1; i--) {

            game['level3chain' + i].alpha = 1
            game['level3stud' + i].alpha = 1
            game['level3acc' + i].alpha = 1
            game['level3glass' + i].alpha = 1
            game['level3bag' + i].alpha = 1

        }
        if (darr3[0] > 0) {
            leveltopmark.x = game['level3top' + darr3[0]].x
            leveltopmark.y = game['level3top' + darr3[0]].y
        }

        if (darr3[1] > 0) {
            levelhairmark.x = game['level3hair' + darr3[1]].x
            levelhairmark.y = game['level3hair' + darr3[1]].y
        }

        if (darr3[2] > 0) {
            levelchainmark.x = game['level3chain' + darr3[2]].x
            levelchainmark.y = game['level3chain' + darr3[2]].y
        }
        if (darr3[3] > 0) {
            levelstudmark.x = game['level3stud' + darr3[3]].x
            levelstudmark.y = game['level3stud' + darr3[3]].y
        }
        if (darr3[4] > 0) {
            levelaccmark.x = game['level3acc' + darr3[4]].x
            levelaccmark.y = game['level3acc' + darr3[4]].y
        }

        if (darr3[11] > 0) {
            levelheadmark.x = game['level3acc' + darr3[11]].x
            levelheadmark.y = game['level3acc' + darr3[11]].y
        }


        if (darr3[6] > 0) {
            levelbottommark.x = game['level3bottom' + darr3[6]].x
            levelbottommark.y = game['level3bottom' + darr3[6]].y
        }
        if (darr3[7] > 0) {
            levelovermark.x = game['level3over' + darr3[7]].x
            levelovermark.y = game['level3over' + darr3[7]].y
        }

        if (darr3[8] > 0) {
            levelstockmark.x = game['level3stock' + darr3[8]].x
            levelstockmark.y = game['level3stock' + darr3[8]].y
        }
        if (darr3[9] > 0) {
            levelbagmark.x = game['level3bag' + darr3[9]].x
            levelbagmark.y = game['level3bag' + darr3[9]].y
        }
        if (darr3[10] > 0) {
            levelhatmark.x = game['level3hat' + darr3[10]].x
            levelhatmark.y = game['level3hat' + darr3[10]].y
        }
        if (darr3[12] > 0) {
            levelglassmark.x = game['level3glass' + darr3[12]].x
            levelglassmark.y = game['level3glass' + darr3[12]].y
        }

        for (i = 1; i <= 11; i++) {
            game['level3cat' + i].setFrame(0)
        }


        if (darr3[0] > 0) {
            game['level3top' + darr3[0]].alpha = 0.5
            game['level3cat' + 1].setFrame(1)
            if (game['level3top' + 1].visible && darr3[0] < 7 && darr3[0] != 0) {
                leveltopmark.alpha = 1
            } else if (game['level3top' + 7].visible && darr3[0] > 6 && darr3[0] != 0) {
                leveltopmark.alpha = 1
            } else {
                leveltopmark.alpha = 0
            }

        }


        if (darr3[6] > 0) {
            game['level3bottom' + darr3[6]].alpha = 0.5
            game['level3cat' + 2].setFrame(1)
            if (game['level3bottom' + 1].visible && darr3[6] < 7 && darr3[6] != 0) {
                levelbottommark.alpha = 1
            } else if (game['level3bottom' + 7].visible && darr3[6] > 6 && darr3[6] != 0) {
                levelbottommark.alpha = 1
            } else {
                levelbottommark.alpha = 0
            }

        }

        if (darr3[1] > 0) {
            game['level3hair' + darr3[1]].alpha = 0.5
            game['level3cat' + 5].setFrame(1)
            if (game['level3hair' + 1].visible && darr3[1] < 5 && darr3[1] != 0) {
                levelhairmark.alpha = 1
            } else if (game['level3hair' + 5].visible && darr3[1] > 4 && darr3[1] != 0) {
                levelhairmark.alpha = 1
            } else {
                levelhairmark.alpha = 0
            }

        }



        if (darr3[10] > 0) {
            game['level3hat' + darr3[10]].alpha = 0.5
            game['level3cat' + 8].setFrame(1)
            if (game['level3hat' + 1].visible && darr3[10] < 5 && darr3[10] != 0) {
                levelhatmark.alpha = 1
            } else if (game['level3hat' + 5].visible && darr3[10] > 4 && darr3[10] != 0) {
                levelhatmark.alpha = 1
            } else {
                levelhatmark.alpha = 0
            }

        }
        if (darr3[8] > 0) {
            game['level3stock' + darr3[8]].alpha = 0.5
            game['level3cat' + 7].setFrame(1)
            if (game['level3stock' + 1].visible && darr3[8] < 5 && darr3[8] != 0) {
                levelstockmark.alpha = 1
            } else if (game['level3stock' + 5].visible && darr3[8] > 4 && darr3[8] != 0) {
                levelstockmark.alpha = 1
            } else {
                levelstockmark.alpha = 0
            }

        }



        if (darr3[9] > 0) {
            game['level3bag' + darr3[9]].alpha = 0.5
            game['level3cat' + 6].setFrame(1)
            if (game['level3bag' + 1].visible && darr3[9] != 0) {
                levelbagmark.alpha = 1
            } else {
                levelbagmark.alpha = 0
            }
        }
        if (darr3[2] > 0) {
            game['level3chain' + darr3[2]].alpha = 0.5
            game['level3cat' + 10].setFrame(1)
            if (game['level3chain' + 1].visible && darr3[2] != 0) {
                levelchainmark.alpha = 1
            } else {
                levelchainmark.alpha = 0
            }
        }
        if (darr3[3] > 0) {
            game['level3stud' + darr3[3]].alpha = 0.5
            game['level3cat' + 11].setFrame(1)
            if (game['level3stud' + 1].visible && darr3[3] != 0) {
                levelstudmark.alpha = 1
            } else {
                levelstudmark.alpha = 0
            }
        }
        if (darr3[12] > 0) {
            game['level3glass' + darr3[12]].alpha = 0.5
            game['level3cat' + 3].setFrame(1)
            if (game['level3glass' + 1].visible && darr3[12] != 0) {
                levelglassmark.alpha = 1
            } else {
                levelglassmark.alpha = 0
            }
        }

        //        

        if (darr3[7] > 0) {
            game['level3over' + darr3[7]].alpha = 0.5
            game['level3cat' + 4].setFrame(1)
            if (game['level3over' + 1].visible && darr3[7] < 5 && darr3[7] != 0) {
                levelovermark.alpha = 1
            } else if (game['level3over' + 5].visible && darr3[7] > 4 && darr3[7] != 0) {
                levelovermark.alpha = 1
            } else {
                levelovermark.alpha = 0
            }

        }

        if (darr3[4] > 0) {
            game['level3acc' + darr3[4]].alpha = 0.5
            game['level3cat' + 9].setFrame(1)
            if (game['level3acc' + 2].visible && darr3[4] > 0 && darr3[4] < 5 && darr3[4] != 0) {
                levelaccmark.alpha = 1
            } else if (game['level3acc' + 6].visible && darr3[4] > 4 && darr3[4] < 7 && darr3[4] != 0) {
                levelaccmark.alpha = 1
            } else {
                levelaccmark.alpha = 0
            }

        }



        if (darr3[11] > 0) {
            game['level3acc' + darr3[11]].alpha = 0.5
            game['level3cat' + 9].setFrame(1)
            if (game['level3acc' + 5].visible && darr3[11] != 0) {
                levelheadmark.alpha = 1
            } else {
                levelheadmark.alpha = 0
            }
        }


    }



    function level3topclickstart1() {
        level3grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 180
        cupboardstart = true

        cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
            onComplete: level3topclickstart,
            callbackScope: this
        });
    }

    function level3topclickstart() {


        for (i = 12; i >= 1; i--) {
            game['level3top' + i].on('pointerover', etopOverFun)
            game['level3top' + i].on('pointerout', etopOutFun)
            game['level3top' + i].on('pointerdown', etopFun1)
            game['level3top' + i].on('pointerup', etopupFun)
        }

        function etopOverFun(ev) {
            this.setScale(1.05)
            if (darr3[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }

        }

        function etopOutFun(ev) {
            this.setScale(1)
            if (darr3[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun(ev) {
            this.setScale(1.05)
            if (darr3[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }
        }

        function etopFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr3[0] == parseInt(sno)) {
                clawtop.setFrame(0)
                clawtopshade.setFrame(0)
                clawhtop.setFrame(0)
                darr3[0] = 0
            } else {
                darr3[0] = parseInt(sno)
                clawtop.setFrame(parseInt(sno))
                clawtopshade.setFrame(parseInt(sno))
                clawhtop.setFrame(parseInt(sno))
            }

            if ((darr3[7] > 0) && darr3[0] >= 0) {
                clawtop.setFrame(darr3[0] + 13)
                clawhtop.setFrame(0)
            }
            btnvisFun()
            activecat()
            activeglow()
        }


        for (i = 8; i >= 1; i--) {
            game['level3hair' + i].on('pointerover', ehairOverFun)
            game['level3hair' + i].on('pointerout', ehairOutFun)
            game['level3hair' + i].on('pointerdown', hairFun)
            game['level3hair' + i].on('pointerup', etopupFun1)
        }

        function ehairOverFun(ev) {
            this.setScale(1.05)
            if (darr3[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function ehairOutFun(ev) {
            this.setScale(1)
            if (darr3[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun1(ev) {
            this.setScale(1.05)
            if (darr3[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function hairFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr3[1] == parseInt(sno)) {
                clawbhair.setFrame(0)
                clawhair.setFrame(0)
                darr3[1] = 0
            } else {
                darr3[1] = parseInt(sno)
                clawbhair.setFrame(parseInt(sno))
                clawhair.setFrame(parseInt(sno))

            }
            if ((darr3[10] == 7 || darr3[10] == 8) && darr3[1] >= 0) {
                clawhair.setFrame(darr3[1] + 9)
            } else {
                clawhair.setFrame(darr3[1])
            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level3chain' + i].on('pointerover', echainOverFun)
            game['level3chain' + i].on('pointerout', echainOutFun)
            game['level3chain' + i].on('pointerup', etopupFun2)
            game['level3chain' + i].on('pointerdown', chainFun)
        }

        function echainOverFun(ev) {
            this.setScale(1.05)
            if (darr3[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function echainOutFun(ev) {
            this.setScale(1)
            if (darr3[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun2(ev) {
            this.setScale(1.05)
            if (darr3[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function chainFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart3 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)

            if (darr3[2] == parseInt(sno)) {
                clawchain.setFrame(0)
                darr3[2] = 0
            } else {
                darr3[2] = parseInt(sno)
                clawchain.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()

        }
        for (i = 6; i >= 1; i--) {
            game['level3stud' + i].on('pointerover', estudOverFun)
            game['level3stud' + i].on('pointerout', estudOutFun)
            game['level3stud' + i].on('pointerup', etopupFun3)
            game['level3stud' + i].on('pointerdown', studFun)
        }

        function estudOverFun(ev) {
            this.setScale(1.05)
            if (darr3[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function estudOutFun(ev) {
            this.setScale(1)
            if (darr3[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun3(ev) {
            this.setScale(1.05)
            if (darr3[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function studFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr3[3] == parseInt(sno)) {
                clawstud.setFrame(0)
                darr3[3] = 0
            } else {
                darr3[3] = parseInt(sno)
                clawstud.setFrame(parseInt(sno))
            }
            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 3; i >= 1; i--) {
            game['level3acc' + i].on('pointerover', eaccOverFun)
            game['level3acc' + i].on('pointerout', eaccOutFun)
            game['level3acc' + i].on('pointerup', etopupFun4)
            game['level3acc' + i].on('pointerdown', accFun)
        }
        for (i = 6; i >= 5; i--) {
            game['level3acc' + i].on('pointerover', eaccOverFun)
            game['level3acc' + i].on('pointerout', eaccOutFun)
            game['level3acc' + i].on('pointerup', etopupFun4)
            game['level3acc' + i].on('pointerdown', accFun)
        }

        function eaccOverFun(ev) {
            this.setScale(1.05)
            if (darr3[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }

        }

        function eaccOutFun(ev) {
            this.setScale(1)
            if (darr3[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun4(ev) {
            this.setScale(1.05)
            if (darr3[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }

        }

        function accFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr3[4] == parseInt(sno)) {
                clawmacc.setFrame(0)
                darr3[4] = 0
            } else {
                darr3[4] = parseInt(sno)
                clawmacc.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }



        for (i = 4; i >= 4; i--) {
            game['level3acc' + i].on('pointerover', eheadOverFun)
            game['level3acc' + i].on('pointerout', eheadOutFun)
            game['level3acc' + i].on('pointerup', eacctopupFun)
            game['level3acc' + i].on('pointerdown', headFun)
        }

        function eheadOverFun(ev) {
            this.setScale(1.05)
            if (darr3[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1.05)
            }

        }

        function eheadOutFun(ev) {
            this.setScale(1)
            if (darr3[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function eacctopupFun(ev) {
            this.setScale(1.05)
            if (darr3[11] == this.texture.key.substr(9)) {
                levelheadmark.setScale(1.05)
            }

        }

        function headFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr3[11] == parseInt(sno)) {
                clawheadacc.setFrame(0)
                darr3[11] = 0
            } else {
                darr3[11] = parseInt(sno)
                clawheadacc.setFrame(parseInt(sno))
            }

            if (darr3[11] > 0 && darr3[10] == 8) {
                darr3[10] = 0
                clawcacc.setFrame(0)
                clawbacc.setFrame(0)
                clawhair.setFrame(darr3[1])
            } else {
                clawcacc.setFrame(darr3[10])
                clawbacc.setFrame(darr3[10])
            }

            //            clawhair.setFrame(darr3[1] + 9)
            //            if (darr3[11] == 4 && darr3[1] >= 0) {
            //                clawhair.setFrame(darr3[1])
            //            }
            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 6; i >= 1; i--) {
            game['level3glass' + i].on('pointerover', eglassOverFun)
            game['level3glass' + i].on('pointerout', eglassOutFun)
            game['level3glass' + i].on('pointerup', eglasstopupFun)
            game['level3glass' + i].on('pointerdown', glassFun)
        }

        function eglassOverFun(ev) {
            this.setScale(1.05)
            if (darr3[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function eglassOutFun(ev) {
            this.setScale(1)
            if (darr3[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function eglasstopupFun(ev) {
            this.setScale(1.05)
            if (darr3[12] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function glassFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            console.log(77)
            if (darr3[12] == parseInt(sno)) {
                clawglass.setFrame(0)
                darr3[12] = 0
            } else {
                darr3[12] = parseInt(sno)
                clawglass.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 12; i >= 1; i--) {
            game['level3bottom' + i].on('pointerover', ebottomOverFun)
            game['level3bottom' + i].on('pointerout', ebottomOutFun)
            game['level3bottom' + i].on('pointerdown', bottomFun)
            game['level3bottom' + i].on('pointerup', etopupFun6)
        }

        function ebottomOverFun(ev) {
            this.setScale(1.05)
            if (darr3[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function ebottomOutFun(ev) {
            this.setScale(1)
            if (darr3[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun6(ev) {
            this.setScale(1.05)
            if (darr3[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function bottomFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(12)
            if (darr3[6] == parseInt(sno)) {
                clawbottom.setFrame(0)
                clawbottomshade.setFrame(0)
                darr3[6] = 0
            } else {
                darr3[6] = parseInt(sno)
                clawbottom.setFrame(parseInt(sno))
                clawbottomshade.setFrame(parseInt(sno))
            }

            if (darr3[6] == 0 && darr3[7] > 0) {
                clawbottom.setFrame(13)
            } else if (darr3[6] == 2 && darr3[7] > 0) {
                clawbottom.setFrame(14)
            } else if (darr3[6] == 5 && darr3[7] > 0) {
                clawbottom.setFrame(15)
            } else if (darr3[6] == 6 && darr3[7] > 0) {
                clawbottom.setFrame(16)
            } else if (darr3[6] == 9 && darr3[7] > 0) {
                clawbottom.setFrame(17)
            } else if (darr3[6] == 10 && darr3[7] > 0) {
                clawbottom.setFrame(18)
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level3over' + i].on('pointerover', eoverOverFun)
            game['level3over' + i].on('pointerout', eoverOutFun)
            game['level3over' + i].on('pointerdown', overFun)
            game['level3over' + i].on('pointerup', etopupFun7)
        }

        function eoverOverFun(ev) {
            this.setScale(1.05)
            if (darr3[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function eoverOutFun(ev) {
            this.setScale(1)
            if (darr3[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun7(ev) {
            this.setScale(1.05)
            if (darr3[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function overFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr3[7] == parseInt(sno)) {
                clawover.setFrame(0)
                clawovershade.setFrame(0)
                darr3[7] = 0
            } else {
                darr3[7] = parseInt(sno)
                clawover.setFrame(parseInt(sno))

                clawovershade.setFrame(parseInt(sno))
            }

            if ((darr3[7] > 0) && darr3[0] >= 0) {
                clawtop.setFrame(darr3[0] + 13)
                clawhtop.setFrame(0)
            }

            if (darr3[6] == 0 && darr3[7] > 0) {
                clawbottom.setFrame(13)
            } else if (darr3[6] == 2 && darr3[7] > 0) {
                clawbottom.setFrame(14)
            } else if (darr3[6] == 5 && darr3[7] > 0) {
                clawbottom.setFrame(15)
            } else if (darr3[6] == 6 && darr3[7] > 0) {
                clawbottom.setFrame(16)
            } else if (darr3[6] == 9 && darr3[7] > 0) {
                clawbottom.setFrame(17)
            } else if (darr3[6] == 10 && darr3[7] > 0) {
                clawbottom.setFrame(18)
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level3stock' + i].on('pointerover', escarfOverFun)
            game['level3stock' + i].on('pointerout', escarfOutFun)
            game['level3stock' + i].on('pointerdown', scarfFun)
            game['level3stock' + i].on('pointerup', etopupFun8)
        }

        function escarfOverFun(ev) {
            this.setScale(1.05)
            if (darr3[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }

        }

        function escarfOutFun(ev) {
            this.setScale(1)
            if (darr3[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun8(ev) {
            this.setScale(1.05)
            if (darr3[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }
        }

        function scarfFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr3[8] == parseInt(sno)) {
                clawstock.setFrame(0)
                darr3[8] = 0
            } else {
                darr3[8] = parseInt(sno)
                clawstock.setFrame(parseInt(sno))

            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level3bag' + i].on('pointerover', ebagOverFun)
            game['level3bag' + i].on('pointerout', ebagOutFun)
            game['level3bag' + i].on('pointerdown', level3bagFun)
            game['level3bag' + i].on('pointerup', etopupFun10)
        }

        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr3[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr3[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun10(ev) {
            this.setScale(1.05)
            if (darr3[9] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }
        }

        function level3bagFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr3[9] == parseInt(sno)) {
                clawbag.setFrame(0)
                darr3[9] = 0
            } else {
                darr3[9] = parseInt(sno)
                clawbag.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 1; i <= 8; i++) {
            game['level3hat' + i].on('pointerover', ehatOverFun)
            game['level3hat' + i].on('pointerout', ehatOutFun)
            game['level3hat' + i].on('pointerdown', level3hatFun)
            game['level3hat' + i].on('pointerup', etopupFun11)
        }

        function ehatOverFun(ev) {
            this.setScale(1.05)
            if (darr3[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function ehatOutFun(ev) {
            this.setScale(1)
            if (darr3[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun11(ev) {
            this.setScale(1.05)
            if (darr3[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function level3hatFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr3[10] == parseInt(sno)) {
                clawcacc.setFrame(0)
                clawbacc.setFrame(0)
                darr3[10] = 0
            } else {
                darr3[10] = parseInt(sno)
                clawcacc.setFrame(parseInt(sno))
                clawbacc.setFrame(parseInt(sno))
            }

            if ((darr3[10] == 7 || darr3[10] == 8) && darr3[1] >= 0) {
                clawhair.setFrame(darr3[1] + 9)
            } else {
                clawhair.setFrame(darr3[1])
            }
            if (darr3[10] == 8 && darr3[11] > 0) {
                darr3[11] = 0
                clawheadacc.setFrame(0)
            } else {
                clawheadacc.setFrame(darr3[11])
            }
            //            clawheadacc.setFrame(0)
            //                darr3[11] = 0
            btnvisFun()
            activecat()
            activeglow()
        }



        function btnvisFun() {

            if (btnstart1 && done2.visible == false) {
                done2.visible = true
                done2.setScale(0)
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    scaleX: 1,
                    scaleY: 1,
                    ease: 'Linear',
                    duration: 500,
                });
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    angle: -360,
                    ease: 'Linear',
                    duration: 500,
                });

            }
        }

    }

    larrow.on('pointerdown', larrowdownstart)

    function larrowdownstart() {
        playsoundeffects('clickss')
        if (game['level3top' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level3top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level3top' + i].visible = true
            }

            if (darr3[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr3[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level3top' + 7].visible) {
            level3dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level3top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level3top' + i].visible = true
            }
            if (darr3[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr3[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level3bottom' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level3bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level3bottom' + i].visible = true
            }
            if (darr3[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr3[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level3bottom' + 7].visible) {
            level3dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level3bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level3bottom' + i].visible = true
            }
            if (darr3[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr3[6] != 0) {
                levelbottommark.alpha = 1
            }
        }


        if (game['level3hat' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level3hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level3hat' + i].visible = true
            }
            if (darr3[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr3[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level3hat' + 5].visible) {
            level3dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level3hat' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level3hat' + i].visible = false
            }

            if (darr3[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr3[10] != 0) {
                levelhatmark.alpha = 1
            }
        }
        if (game['level3over' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level3over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level3over' + i].visible = true
            }
            if (darr3[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr3[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level3over' + 5].visible) {
            level3dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level3over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level3over' + i].visible = false
            }

            if (darr3[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr3[7] != 0) {
                levelovermark.alpha = 1
            }
        }
        if (game['level3hair' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level3hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level3hair' + i].visible = true
            }

            if (darr3[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr3[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level3hair' + 5].visible) {
            level3dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level3hair' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level3hair' + i].visible = false
            }
            if (darr3[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr3[1] != 0) {
                levelhairmark.alpha = 1
            }
        }

        if (game['level3stock' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level3stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level3stock' + i].visible = true
            }

            if (darr3[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr3[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level3stock' + 5].visible) {
            level3dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level3stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level3stock' + i].visible = true
            }
            if (darr3[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr3[8] != 0) {
                levelstockmark.alpha = 1
            }
        }



    }
    rarrow.on('pointerdown', rarrowdownstart)

    function rarrowdownstart() {
        playsoundeffects('clickss')
        if (game['level3top' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level3top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level3top' + i].visible = true
            }

            if (darr3[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr3[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level3top' + 7].visible) {
            level3dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level3top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level3top' + i].visible = true
            }
            if (darr3[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr3[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level3bottom' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level3bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level3bottom' + i].visible = true
            }
            if (darr3[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr3[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level3bottom' + 7].visible) {
            level3dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level3bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level3bottom' + i].visible = true
            }
            if (darr3[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr3[6] != 0) {
                levelbottommark.alpha = 1
            }
        }


        if (game['level3hat' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level3hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level3hat' + i].visible = true
            }
            if (darr3[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr3[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level3hat' + 5].visible) {
            level3dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level3hat' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level3hat' + i].visible = false
            }

            if (darr3[10] > 6) {
                levelhatmark.alpha = 0
            } else if (darr3[10] != 0) {
                levelhatmark.alpha = 1
            }
        }
        if (game['level3over' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level3over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level3over' + i].visible = true
            }
            if (darr3[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr3[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level3over' + 5].visible) {
            level3dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level3over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level3over' + i].visible = false
            }

            if (darr3[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr3[7] != 0) {
                levelovermark.alpha = 1
            }
        }
        if (game['level3hair' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level3hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level3hair' + i].visible = true
            }

            if (darr3[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr3[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level3hair' + 5].visible) {
            level3dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level3hair' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level3hair' + i].visible = false
            }
            if (darr3[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr3[1] != 0) {
                levelhairmark.alpha = 1
            }
        }

        if (game['level3stock' + 1].visible) {
            level3dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level3stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level3stock' + i].visible = true
            }

            if (darr3[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr3[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level3stock' + 5].visible) {
            level3dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level3stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level3stock' + i].visible = true
            }
            if (darr3[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr3[8] != 0) {
                levelstockmark.alpha = 1
            }
        }






    }

    level3back.on('pointerdown', level3backstart)

    function level3backstart() {
        level3lable.setFrame(0)
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        playsoundeffects('clickss')

        rarrow.visible = false
        level3back.visible = false
        larrow.visible = false
        level3dots.visible = false
        level3dots.setFrame(0)
        level3dots1.visible = false
        level3dots1.setFrame(0)
        for (i = 11; i >= 1; i--) {
            game['level3cat' + i].visible = true
        }

        for (i = 12; i >= 1; i--) {
            game['level3top' + i].visible = false
            game['level3bottom' + i].visible = false

        }
        for (i = 8; i >= 1; i--) {
            game['level3hair' + i].visible = false
            game['level3over' + i].visible = false
            game['level3hat' + i].visible = false
            game['level3stock' + i].visible = false

        }
        for (i = 6; i >= 1; i--) {

            game['level3chain' + i].visible = false
            game['level3stud' + i].visible = false
            game['level3bag' + i].visible = false
            game['level3glass' + i].visible = false
            game['level3acc' + i].visible = false

        }
        for (i = 11; i >= 1; i--) {
            game['level3cat' + i].setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
        }
        activecat()
        activeglow()
    }

    level3camera.on('pointerdown', cameradownstart)

    function cameradownstart() {
        playsoundeffects('clickss')


        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level3grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) + 40,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: cameradown1,
            callbackScope: this
        });


    }

    function cameradown1() {


        clickmute.visible = false
        soundmute.visible = false


        cupboardgroup.visible = false
        done2.visible = false
        level3back.visible = false
        level3delete.visible = false
        level3camera.visible = false



        game.scene.scenes[pageNo].tweens.add({
            targets: camerabg,
            alpha: 1,
            ease: 'Linear',
            duration: 50,
            repeat: 2,
            yoyo: true
        });
        setTimeout(hideAction, 500)

        function hideAction() {

            clickmute.visible = true
            soundmute.visible = true

            cupboardgroup.visible = true
            if (btnstart1) {
                done2.visible = true
            }
            level3back.visible = true
            level3delete.visible = true
            level3camera.visible = true
            setTimeout(cameradown2, 500)
        }
        var canvas;

        function exportCanvasAsPNG(id, fileName, dataUrl) {
            var canvasElement = document.getElementById(id);
            var MIME_TYPE = "image/png";
            var imgURL = dataUrl;
            var dlLink = document.createElement('a');
            dlLink.download = fileName;
            dlLink.href = imgURL;
            dlLink.dataset.downloadurl = [MIME_TYPE, dlLink.download, dlLink.href].join(':');
            document.body.appendChild(dlLink);
            dlLink.click();
            document.body.removeChild(dlLink);
        }
        game.renderer.snapshot(function (image) {
            var imgSrcs;
            imgSrcs = image.src
            exportCanvasAsPNG(canvas, 'monster-girls-back-to-school', imgSrcs);
        });
    }

    function cameradown2() {
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level3grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) - 180,
            ease: 'Back.easeOut',
            duration: 700,

        });
    }




    level3delete.on('pointerdown', level3deletestart)

    function level3deletestart() {
        playsoundeffects('clickss')



        clawtop.setFrame(0)
        clawtopshade.setFrame(0)
        clawhtop.setFrame(0)
        darr3[0] = 0
        clawbhair.setFrame(0)
        clawhair.setFrame(0)
        darr3[1] = 0
        clawchain.setFrame(0)
        darr3[2] = 0
        clawstud.setFrame(0)
        darr3[3] = 0
        clawmacc.setFrame(0)
        darr3[4] = 0
        clawacc.setFrame(0)
        darr3[5] = 0
        clawheadacc.setFrame(0)
        darr3[11] = 0
        clawglass.setFrame(0)
        darr3[12] = 0
        clawbottom.setFrame(0)
        clawbottomshade.setFrame(0)
        darr3[6] = 0
        clawover.setFrame(0)
        clawovershade.setFrame(0)
        darr3[7] = 0
        clawstock.setFrame(0)
        darr3[8] = 0
        clawbag.setFrame(0)
        darr3[9] = 0
        clawcacc.setFrame(0)
        clawbacc.setFrame(0)
        darr3[10] = 0



        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelaccmark.alpha = 0
        levelstockmark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelglassmark.alpha = 0
        levelbagmark.alpha = 0
        levelhatmark.alpha = 0
        activecat()
        activeglow()
    }
    for (i = 11; i >= 1; i--) {
        game['level3cat' + i].on('pointerover', levelcatoverstart)
        game['level3cat' + i].on('pointerout', levelcatoutstart)
        game['level3cat' + i].on('pointerdown', levelcatdownstart)
    }


    function levelcatoverstart(ev) {
        this.setScale(1.05)
    }

    function levelcatoutstart(ev) {
        this.setScale(1)
        activecat()
    }

    function levelcatdownstart(ev) {
        rarrow.visible = false
        larrow.visible = false
        level3dots.visible = false
        level3dots.setFrame(0)
        level3dots1.visible = false
        level3back.visible = false
        level3dots1.setFrame(0)
        activecat()
        activeglow()
        playsoundeffects('clickss')
        sno = this.texture.key.substr(9)
        glowarr[0] = parseInt(sno)
        for (i = 1; i <= 11; i++) {
            game['level3cat' + i].setFrame(0)
        }




        if (parseInt(sno) == 1) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //            if (darr3[0] > 0 && darr3[0] < 6) {
            leveltopmark.visible = true
            //            }
            level3lable.setFrame(1)
            level3back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level3dots.visible = true
            level3dots.setFrame(0)
            for (i = 1; i <= 11; i++) {
                game['level3cat' + i].visible = false
            }
            //                game['level3cat' + 1].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }


            for (i = 1; i <= 6; i++) {
                game['level3top' + i].visible = true
            }

        } else if (parseInt(sno) == 2) {
            level3lable.setFrame(2)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //            if (darr3[6] > 0 && darr3[6] < 6) {
            levelbottommark.visible = true
            //            }
            level3back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level3dots.visible = true
            level3dots.setFrame(0)
            //                game['level3cat' + 2].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }

            for (i = 1; i <= 6; i++) {
                game['level3bottom' + i].visible = true
            }

        } else if (parseInt(sno) == 3) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //            if (darr3[9] > 0 && darr3[9] < 6) {
            levelglassmark.visible = true
            //            }

            level3lable.setFrame(3)
            level3back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }
            //                game['level3cat' + 3].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }

            for (i = 1; i <= 6; i++) {
                game['level3glass' + i].visible = true
            }
        } else if (parseInt(sno) == 4) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //            if (darr3[1] > 0 && darr3[1] < 6) {
            levelovermark.visible = true
            //            }
            level3lable.setFrame(4)
            level3back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level3dots.visible = true
            level3dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }
            //                game['level3cat' + 4].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }

            for (i = 1; i <= 4; i++) {
                game['level3over' + i].visible = true
            }
        } else if (parseInt(sno) == 5) {
            level3lable.setFrame(5)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //            if (darr3[7] > 0) {
            levelhairmark.visible = true
            //            }
            level3back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level3dots.visible = true
            level3dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }
            //                game['level3cat' + 5].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level3hair' + i].visible = true
            }
        } else if (parseInt(sno) == 6) {
            level3lable.setFrame(6)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //            if (darr3[10] > 0 && darr3[10] < 6) {
            levelbagmark.visible = true
            //            }

            level3back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }

            //                game['level3cat' + 6].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level3bag' + i].visible = true
            }
        } else if (parseInt(sno) == 7) {
            level3lable.setFrame(7)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //
            //            if (darr3[4] > 0 && darr3[4] < 6) {
            levelstockmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level3dots.visible = true
            level3dots.setFrame(0)

            level3back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }

            //                game['level3cat' + 7].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level3stock' + i].visible = true
            }
        } else if (parseInt(sno) == 8) {
            level3lable.setFrame(8)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //
            //            if (darr3[8] > 0 && darr3[8] < 6) {
            levelhatmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level3dots.visible = true
            level3dots.setFrame(0)

            level3back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }

            //                game['level3cat' + 8].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level3hat' + i].visible = true
            }
        } else if (parseInt(sno) == 9) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false
            //
            //            if (darr3[5] > 0 && darr3[5] < 6) {
            levelaccmark.visible = true
            levelheadmark.visible = true
            //            }

            level3lable.setFrame(9)
            level3back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }

            //                game['level3cat' + 9].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level3acc' + i].visible = true
            }
        } else if (parseInt(sno) == 10) {
            level3lable.setFrame(10)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //            if (darr3[2] > 0 && darr3[2] < 6) {
            levelchainmark.visible = true
            //            }
            level3back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }

            //                game['level3cat' + 10].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level3chain' + i].visible = true
            }
        } else if (parseInt(sno) == 11) {
            level3lable.setFrame(11)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelbagmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelaccmark.visible = false
            levelheadmark.visible = false

            //            if (darr3[3] > 0 && darr3[3] < 6) {
            levelstudmark.visible = true
            //            }
            level3back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].visible = false
            }

            //                game['level3cat' + 11].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level3cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level3top' + i].visible = false
                game['level3bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level3hair' + i].visible = false
                game['level3over' + i].visible = false
                game['level3hat' + i].visible = false
                game['level3stock' + i].visible = false

            }
            for (i = 6; i >= 1; i--) {

                game['level3chain' + i].visible = false
                game['level3stud' + i].visible = false
                game['level3bag' + i].visible = false
                game['level3glass' + i].visible = false
                game['level3acc' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level3stud' + i].visible = true
            }
        }




    }

    done2.on('pointerover', done2overstart)
    done2.on('pointerout', done2outstart)
    done2.on('pointerdown', done2downstart)
    done2.on('pointerup', done2upstart)

    function done2overstart() {
        done2.anims.play('done2')
    }

    function done2outstart() {
        done2.anims.stop('done2')
    }

    function done2upstart() {
        this.setScale(1.05)
    }

    function done2downstart() {
        if (!startgame7 && loadFinish) {
            startgame7 = true
            playsoundeffects('clickss')
            done2.anims.stop('done2')
            done2.setFrame(10)
            if (level == 3) {
                level = 4
            }
            //            darr3[11] = clawbacc.frame.name
            //            darr3[12] = clawcacc.frame.name
            //            darr3[13] = clawbhair.frame.name
            //            darr3[14] = clawhair.frame.name
            //            darr3[16] = clawover.frame.name
            //            darr3[17] = clawovershade.frame.name
            //            darr3[18] = clawtop.frame.name
            //            darr3[19] = clawbottom.frame.name
            //            darr3[20] = clawchain.frame.name
            //            darr3[21] = clawstud.frame.name
            //            darr3[22] = clawacc.frame.name
            //
            //            darr3[25] = clawstock.frame.name
            //            darr3[26] = clawmacc.frame.name
            //            darr3[27] = clawbottomshade.frame.name
            //            darr3[28] = clawtopshade.frame.name
            saveFile()
            fillbackground.visible = true
            fillbackground.visible = true
            fillbackground.visible = true
            cupboardgroup.visible = false
            done2.visible = false
            rarrow.visible = false
            larrow.visible = false
            game.scene.scenes[pageNo].tweens.add({
                targets: level3grp,
                x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 10,
                ease: 'Back.easeOut',
                duration: 700,
                onComplete: doneclickstart1,
                callbackScope: this
            });
        }
    }

    function doneclickstart1() {
        level3grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 10
        dollgliter.x = 440
        dollgliter.y = 300
        playsoundeffects('complete');
        dollgliter.anims.load('dollgliter')
        dollgliter.anims.play('dollgliter')
        dollgliter.on('animationcomplete', dollglitercomplete, this);
    }

    function dollglitercomplete() {
        setTimeout(doneclickstart3, 500)
    }

    function doneclickstart3() {
        transitionIn();
    }
    game.scene.scenes[pageNo].tweens.add({
        targets: clawbhair,
        y: clawbhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: clawhead,
        y: clawhead.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: claweye,
        y: claweye.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: claweyetop,
        y: claweyetop.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });

    game.scene.scenes[pageNo].tweens.add({
        targets: clawlips,
        y: clawlips.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: claweblink,
        y: claweblink.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: clawebrow,
        y: clawebrow.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: clawhair,
        y: clawhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: clawstud,
        y: clawstud.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    //    game.scene.scenes[pageNo].tweens.add({
    //        targets: clawacc,
    //        y: clawacc.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    game.scene.scenes[pageNo].tweens.add({
        targets: clawbacc,
        y: clawbacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    if (darr3[11] > 0) {
        game.scene.scenes[pageNo].tweens.add({
            targets: clawheadacc,
            y: clawheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
    }
    //     game.scene.scenes[pageNo].tweens.add({
    //        targets: clawfronttattoo,
    //        y: clawfronttattoo.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    game.scene.scenes[pageNo].tweens.add({
        targets: clawglass,
        y: clawglass.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: clawcacc,
        y: clawcacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });





    claweblink.setFrame(esarr[0] + 1)
    t1 = game.scene.scenes[pageNo].time.addEvent({
        delay: 100,
        callback: clawheadanimation11,
        callbackScope: this
    })

    function clawheadanimation11() {
        claweblink.setFrame(esarr[0])
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 5000,
            callback: clawheadanimation1,
            callbackScope: this
        })
    }

    function clawheadanimation1() {
        game.scene.scenes[pageNo].tweens.add({
            targets: clawstud,
            y: clawstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //         game.scene.scenes[pageNo].tweens.add({
        //        targets: clawacc,
        //        y: clawacc.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawbacc,
            y: clawbacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });



        if (darr3[11] > 0) {
            game.scene.scenes[pageNo].tweens.add({
                targets: clawheadacc,
                y: clawheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }

        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: clawfronttattoo,
        //        y: clawfronttattoo.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawglass,
            y: clawglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawcacc,
            y: clawcacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawebrow,
            y: clawebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawbhair,
            y: clawbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawhead,
            y: clawhead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: claweye,
            y: claweye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: claweyetop,
            y: claweyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: clawlips,
            y: clawlips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: claweblink,
            y: claweblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawhair,
            y: clawhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        claweblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 100,
            callback: clawheadanimation11,
            callbackScope: this
        })

        function clawheadanimation1() {
            claweblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: clawheadanimation1,
                callbackScope: this
            })
        }
    }
}

var startgame8 = false
var btnstart1 = false
var btnstart2 = false
var btnstart3 = false
var btnstart4 = false
var btnstart5 = false
var cupboardstart = false
var glowarr = [0, 0, 0, 0]
var level4 = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function level4() {
        Phaser.Scene.call(this, {
            key: 'level4'
        });
    },
    preload: function () {
        loadFinish = false
        pageNo = 8
        dollIn = true
        cupboardstart = false
        settingval = false
        startgame8 = false
        btnstart1 = false
        btnstart2 = false
        btnstart3 = false
        btnstart4 = false
        btnstart5 = false
        glowarr = [0, 0, 0, 0]
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }
        this.cameras.main.setBounds(0, 0, world.width, world.height)
        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        level4background = this.add.image(0, 0, 'level4background').setOrigin(0, 0)
        level4background.x = safeArea.x - 300


        level4panel = this.add.sprite(496, 46, 'level1panel').setOrigin(0, 0)
        level4back = this.add.sprite(438, 362, 'level1back').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level4back.visible = false
        level4delete = this.add.sprite(439, 106, 'level1delete').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level4camera = this.add.sprite(439, 180, 'level1camera').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level4lable = this.add.sprite(489, 69, 'level1lable').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level4dots = this.add.sprite(612, 432, 'level1dots').setOrigin(0, 0)
        level4dots.visible = false
        level4dots1 = this.add.sprite(593, 432, 'level1dots1').setOrigin(0, 0)
        level4dots1.visible = true



        var eovaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var eovayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level4over' + i] = this.add.sprite(eovaxrr[i], eovayrr[i], 'level4over' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4over' + i].visible = false;
        }
        var edrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var edryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level4top' + i] = this.add.sprite(edrxrr[i], edryrr[i], 'level4top' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4top' + i].visible = false;
        }
        var ebrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level4bottom' + i] = this.add.sprite(ebrxrr[i], ebryrr[i], 'level4bottom' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4bottom' + i].visible = false;
        }
        var hraaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var hraayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level4hair' + i] = this.add.sprite(hraaxrr[i], hraayrr[i], 'level4hair' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4hair' + i].visible = false;
        }
        var haaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var haayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level4hat' + i] = this.add.sprite(haaxrr[i], haayrr[i], 'level1hat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4hat' + i].visible = false;
        }

        var saaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var saayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level4stock' + i] = this.add.sprite(saaxrr[i], saayrr[i], 'level1stock' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4stock' + i].visible = false;
        }

        var ebgaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebgayrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 6; i >= 1; i--) {
            game['level4chain' + i] = this.add.sprite(ebgaxrr[i], ebgayrr[i], 'level4chain' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4chain' + i].visible = false
        }
        var estaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estayrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 6; i >= 1; i--) {
            game['level4stud' + i] = this.add.sprite(estaxrr[i], estayrr[i], 'level4stud' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4stud' + i].visible = false;
        }

        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level4bag' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level4bag' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4bag' + i].visible = false;
        }
        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level4glass' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level4glass' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4glass' + i].visible = false;
        }

        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level4acc' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level4acc' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level4acc' + i].visible = false;
        }





        leveltopmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        leveltopmark.visible = false
        levelbottommark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelbottommark.visible = false
        levelovermark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelovermark.visible = false
        levelhatmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelhatmark.visible = false
        levelglassmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelglassmark.visible = false
        levelaccmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelaccmark.visible = false
        levelacc1mark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelacc1mark.visible = false
        levelacc2mark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelacc2mark.visible = false

        levelhairmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelhairmark.visible = false
        levelchainmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelchainmark.visible = false
        levelstudmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelstudmark.visible = false
        levelstockmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelstockmark.visible = false
        levelbagmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelbagmark.visible = false

        var cdaxrr = [, 518, 597, 681, 521, 602, 679, 520, 597, 676, 561, 647]
        var cdayrr = [, 118, 111, 110, 195, 197, 200, 283, 275, 283, 361, 363]

        for (i = 11; i >= 1; i--) {
            game['level4cat' + i] = this.add.sprite(cdaxrr[i], cdayrr[i], 'level1cat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
            game['level4cat' + i].x += parseFloat(game['level4cat' + i].width / 2)
            game['level4cat' + i].y += parseFloat(game['level4cat' + i].height / 2)
        }

        rarrow = this.add.sprite(530.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        rarrow.setScale(-0.9, 0.9)
        larrow = this.add.sprite(750.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        larrow.setScale(0.9, 0.9)
        rarrow.visible = false
        larrow.visible = false
        level4dots.visible = false



        //        game['level4cat' + 1].setFrame(1)
        fillbackground = game.scene.scenes[pageNo].add.image(0, 0, 'settingbackground').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        fillbackground.visible = false
        //        hopehand





        hopebackhat = this.add.sprite(320, 70, 'hopebackhat').setOrigin(0, 0)

        hopebody = this.add.sprite(321, 152, 'hopebody').setOrigin(0, 0)
        hopehead = this.add.sprite(343, 63, 'hopehead').setOrigin(0, 0)
        hopeebrow = this.add.sprite(363, 106, 'hopeebrow').setOrigin(0, 0)
        hopeeyetop = this.add.sprite(365, 117, 'hopeeyetop').setOrigin(0, 0)

        hopeeye = this.add.sprite(370, 123, 'hopeeye').setOrigin(0, 0)
        hopelips = this.add.sprite(391, 148, 'hopelips').setOrigin(0, 0)
        hopeeblink = this.add.sprite(353, 116, 'hopeeblink').setOrigin(0, 0)
        hopetop = this.add.sprite(345, 173, 'hopetop').setOrigin(0, 0)
        hopebottom = this.add.sprite(296, 280, 'hopebottom').setOrigin(0, 0)
        hopeover = this.add.sprite(310, 174, 'hopeover').setOrigin(0, 0)
        hopehair = this.add.sprite(304, 21, 'hopehair').setOrigin(0, 0)
        hopebhair = this.add.sprite(303, 31, 'hopebhair').setOrigin(0, 0)
        hopechain = this.add.sprite(378, 180, 'hopechain').setOrigin(0, 0)
        hopestud = this.add.sprite(344, 135, 'hopestud').setOrigin(0, 0)
        hopehand = this.add.sprite(333, 179, 'hopehand').setOrigin(0, 0)
        hopeglass = this.add.sprite(356, 114, 'hopeglass').setOrigin(0, 0)
        hopestock = this.add.sprite(321, 393, 'hopestock').setOrigin(0, 0)
        hopebag = this.add.sprite(305, 173, 'hopebag').setOrigin(0, 0)
        hopebbag = this.add.sprite(322, 184, 'hopebbag').setOrigin(0, 0)
        hopebagover = this.add.sprite(406, 178, 'hopebagover').setOrigin(0, 0)

        hopeacc = this.add.sprite(335, 42, 'hopeacc').setOrigin(0, 0)
        hopemacc = this.add.sprite(335, 42, 'hopeacc').setOrigin(0, 0)
        hopehacc = this.add.sprite(335, 42, 'hopeacc').setOrigin(0, 0)
        hopeheadacc = this.add.sprite(321, 18, 'hopeheadacc').setOrigin(0, 0)

        hopebottomshade = this.add.sprite(322, 288, 'hopebottomshade').setOrigin(0, 0)
        hopetopshade = this.add.sprite(329, 174, 'hopetopshade').setOrigin(0, 0)
        hopeovershade = this.add.sprite(314, 178, 'hopeovershade').setOrigin(0, 0)


        hopehtop = this.add.sprite(328, 197, 'hopehtop').setOrigin(0, 0)
        hopehover = this.add.sprite(329, 174, 'hopehover').setOrigin(0, 0)



        level4grp = this.add.container()
        level4grp.add(hopebackhat)
        level4grp.add(hopebhair)
        level4grp.add(hopebbag)
        level4grp.add(hopebody)
        level4grp.add(hopehead)
        level4grp.add(hopeeye)
        level4grp.add(hopeeyetop)
        level4grp.add(hopelips)
        level4grp.add(hopeebrow)
        level4grp.add(hopeeblink)
        level4grp.add(hopeovershade)
        level4grp.add(hopebottomshade)
        level4grp.add(hopetopshade)
        level4grp.add(hopehtop)
        level4grp.add(hopehover)
        level4grp.add(hopestock)
        level4grp.add(hopebottom)
        level4grp.add(hopetop)
        level4grp.add(hopechain)
        level4grp.add(hopeover)
        level4grp.add(hopebag)
        level4grp.add(hopebagover)
        level4grp.add(hopehair)
        level4grp.add(hopeacc)
        level4grp.add(hopemacc)
        level4grp.add(hopehacc)
        level4grp.add(hopehand)
        level4grp.add(hopestud)
        level4grp.add(hopeglass)
        level4grp.add(hopeheadacc)

        level4grp.x = -800

        hopebackhat.setFrame(darr4[10])
        hopehair.setFrame(darr4[1])
        hopeover.setFrame(darr4[7])
        hopehover.setFrame(darr4[7])
        //        hopebagover.setFrame(darr4[7])
        hopeovershade.setFrame(darr4[7])
        hopetop.setFrame(darr4[0])
        hopehtop.setFrame(darr4[0])
        hopebottom.setFrame(darr4[6])
        hopechain.setFrame(darr4[2])
        hopestud.setFrame(darr4[3])
        hopestock.setFrame(darr4[8])
        hopeglass.setFrame(darr4[9])
        hopebag.setFrame(darr4[5])
        hopebottomshade.setFrame(darr4[6])
        hopetopshade.setFrame(darr4[0])
        hopebhair.setFrame(darr4[1])
        hopebbag.setFrame(darr4[5])
        hopeacc.setFrame(darr4[4])
        hopemacc.setFrame(darr4[12])
        hopehacc.setFrame(darr4[11])
        hopeheadacc.setFrame(darr4[10])

        if (darr4[7] > 0) {
            hopetop.setFrame(darr4[0] + 13)
            hopehtop.setFrame(darr4[0] + 13)
        } else {
            hopetop.setFrame(darr4[0])
            hopehtop.setFrame(darr4[0])
        }

        if (darr4[10] == 8) {
            hopehair.setFrame(darr4[1] + 9)
        } else {
            hopehair.setFrame(darr4[1])
        }

        if (darr4[10] == 8 && darr4[1] == 6) {
            hopebhair.setFrame(9)
        } else {
            hopebhair.setFrame(darr4[1])
        }
        if (darr4[4] > 0 && (darr4[5] >= 1 && darr4[5] < 5)) {
            darr4[5] = 0
            hopebag.setFrame(0)
        } else {
            hopebag.setFrame(darr4[5])

        }
        if (darr4[11] == 6 && darr4[10] == 8) {
            hopeheadacc.setFrame(0)
            hopebackhat.setFrame(0)
            hopehair.setFrame(darr4[1])
            darr4[10] = 0
        } else {
            hopeheadacc.setFrame(darr4[10])
            hopebackhat.setFrame(darr4[10])
        }
        if (darr4[5] > 0) {
            darr4[4] = 0
            hopeacc.setFrame(0)
        } else {
            hopeacc.setFrame(darr4[4])

        }

        if (darr4[10] == 8) {
            hopehair.setFrame(darr4[1] + 9)
        } else {
            hopehair.setFrame(darr4[1])
        }

        if (darr4[10] == 8 && darr4[1] == 6) {
            hopebhair.setFrame(9)
        } else {
            hopebhair.setFrame(darr4[1])
        }


        if (darr4[11] == 6 && darr4[10] == 8) {
            hopehacc.setFrame(0)
            darr4[11] = 0
        } else {
            hopehacc.setFrame(darr4[11])

        }



        cupboardgroup = this.add.container()
        cupboardgroup.add(level4panel)
        cupboardgroup.add(level4dots)
        cupboardgroup.add(level4dots1)
        cupboardgroup.add(larrow)
        cupboardgroup.add(rarrow)

        for (i = 12; i >= 1; i--) {
            cupboardgroup.add(game['level4top' + i])
            cupboardgroup.add(game['level4bottom' + i])

        }
        for (i = 8; i >= 1; i--) {
            cupboardgroup.add(game['level4hat' + i])
            cupboardgroup.add(game['level4stock' + i])
            cupboardgroup.add(game['level4hair' + i])
            cupboardgroup.add(game['level4over' + i])
        }
        for (i = 6; i >= 1; i--) {

            cupboardgroup.add(game['level4bag' + i])
            cupboardgroup.add(game['level4acc' + i])
            cupboardgroup.add(game['level4glass' + i])
            cupboardgroup.add(game['level4chain' + i])
            cupboardgroup.add(game['level4stud' + i])

        }


        for (i = 11; i >= 1; i--) {
            cupboardgroup.add(game['level4cat' + i])

        }
        cupboardgroup.add(leveltopmark)
        cupboardgroup.add(levelbottommark)
        cupboardgroup.add(levelovermark)
        cupboardgroup.add(levelhatmark)
        cupboardgroup.add(levelglassmark)
        cupboardgroup.add(levelbagmark)
        cupboardgroup.add(levelstockmark)
        cupboardgroup.add(levelhairmark)
        cupboardgroup.add(levelchainmark)
        cupboardgroup.add(levelstudmark)
        cupboardgroup.add(levelaccmark)
        cupboardgroup.add(levelacc1mark)
        cupboardgroup.add(levelacc2mark)
        cupboardgroup.add(level4back)
        cupboardgroup.add(level4delete)
        cupboardgroup.add(level4camera)
        cupboardgroup.add(level4lable)


        rarrow.visible = false
        level4back.visible = false
        larrow.visible = false
        level4dots.visible = false
        level4dots.setFrame(0)
        level4dots1.visible = false
        level4dots1.setFrame(0)
        cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)


        this.time.addEvent({
            delay: 2000,
            callback: level4dressdollanimation1,
            callbackScope: this
        })

        function level4dressdollanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: level4grp,
                y: 1.003,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: level4grp,
                y: level4grp.y - 1.5,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            this.time.addEvent({
                delay: 3000,
                callback: level4dressdollanimation1,
                callbackScope: this
            })
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeeye,
            x: 370,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: hopeeyestart1,
            callbackScope: this
        });

        function hopeeyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                x: 373,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: hopeeyestart2,
                callbackScope: this
            });
        }

        function hopeeyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                x: 370,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: hopeeyestart3,
                callbackScope: this
            });
        }

        function hopeeyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                x: 367,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: hopeeyestart4,
                callbackScope: this
            });
        }

        function hopeeyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                x: 370,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: hopeeyestart1,
                callbackScope: this
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            x: rarrow.x + 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            x: larrow.x - 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });



        camerabg = this.add.image(0, 0, 'camerabg').setOrigin(0, 0)
        camerabg.x = safeArea.x - 300
        camerabg.alpha = 0
        dressgliter = this.add.sprite(400, 304.9, 'dressgliter').setOrigin(0.5, 0.5)
        anim = this.anims.create({
            key: 'dressgliter',
            frames: this.anims.generateFrameNumbers('dressgliter', {
                start: 0,
                end: 32
            }),
            frameRate: 30,
        });
        dressgliter.setBlendMode(Phaser.BlendModes.ADD);
        dollgliter = this.add.sprite(273, 72, 'dollgliter');
        anim = this.anims.create({
            key: 'dollgliter',
            frames: this.anims.generateFrameNumbers('dollgliter', {
                start: 0,
                end: 36
            }),
            frameRate: 30,
        });
        done2 = this.add.sprite(640, 540, 'done2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'done2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('done2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        done2.anims.load('done2')

        done2.visible = false
        level4grp.add(dressgliter)
        level4grp.add(dollgliter)
        cupboardgroup.add(done2)
        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;
        });

        this.load.spritesheet('jiminbhair', 'assets/level5/doll/bhair.png', {
            frameWidth: 227,
            frameHeight: 299
        });


        this.load.image('jiminbody', 'assets/level5/doll/body.png');
        this.load.image('jiminhead', 'assets/level5/doll/head.png');

        this.load.image('jiminebrow', 'assets/level5/doll/ebrow.png');
        this.load.image('jimineyetop', 'assets/level5/doll/eyetop.png');
        this.load.image('jimineye', 'assets/level5/doll/eye.png');
        this.load.image('jiminlips', 'assets/level5/doll/lips.png');

        this.load.spritesheet('jimineblink', 'assets/level5/doll/eblink.png', {
            frameWidth: 106,
            frameHeight: 48
        });
        this.load.spritesheet('jiminhand', 'assets/level5/doll/hand.png', {
            frameWidth: 192,
            frameHeight: 219
        });

        this.load.spritesheet('jimintop', 'assets/level5/doll/top.png', {
            frameWidth: 224,
            frameHeight: 232
        });
        this.load.spritesheet('jiminhandtop', 'assets/level5/doll/handtop.png', {
            frameWidth: 174,
            frameHeight: 129
        });
        this.load.spritesheet('jiminbottom', 'assets/level5/doll/bottom.png', {
            frameWidth: 264,
            frameHeight: 439
        });
        this.load.spritesheet('jiminover', 'assets/level5/doll/over.png', {
            frameWidth: 237,
            frameHeight: 237
        });
        this.load.spritesheet('jiminhandover', 'assets/level5/doll/handover.png', {
            frameWidth: 225,
            frameHeight: 150
        });
        this.load.spritesheet('jiminhair', 'assets/level5/doll/hair.png', {
            frameWidth: 227,
            frameHeight: 197
        });
        this.load.spritesheet('jiminchain', 'assets/level5/doll/chain.png', {
            frameWidth: 98,
            frameHeight: 89
        });
        this.load.spritesheet('jiminstud', 'assets/level5/doll/stud.png', {
            frameWidth: 133,
            frameHeight: 75
        });


        this.load.spritesheet('jiminacc', 'assets/level5/doll/acc.png', {
            frameWidth: 181,
            frameHeight: 471
        });
        this.load.spritesheet('jiminheadacc', 'assets/level5/doll/headacc.png', {
            frameWidth: 172,
            frameHeight: 115
        });
        this.load.spritesheet('jiminbottomshade', 'assets/level5/doll/bottomshade.png', {
            frameWidth: 199,
            frameHeight: 438
        });
        this.load.spritesheet('jimintopshade', 'assets/level5/doll/topshade.png', {
            frameWidth: 220,
            frameHeight: 229
        });
        this.load.spritesheet('jiminovershade', 'assets/level5/doll/overshade.png', {
            frameWidth: 152,
            frameHeight: 224
        });

        this.load.spritesheet('jiminhairshade', 'assets/level5/doll/hairshade.png', {
            frameWidth: 117,
            frameHeight: 80
        });
        this.load.spritesheet('jiminglass', 'assets/level5/doll/glass.png', {
            frameWidth: 114,
            frameHeight: 72
        });
        this.load.spritesheet('jiminbag', 'assets/level5/doll/bag.png', {
            frameWidth: 145,
            frameHeight: 166
        });
        this.load.spritesheet('jiminstock', 'assets/level5/doll/stock.png', {
            frameWidth: 203,
            frameHeight: 396
        });
        this.load.spritesheet('jiminbacc', 'assets/level5/doll/bacc.png', {
            frameWidth: 151,
            frameHeight: 134
        });



        this.load.start();
        level4background.x = safeArea.x - 300
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            level4background.x = safeArea.x - 300
            camerabg.x = safeArea.x - 300


            if (!cupboardstart) {
                cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)
            } else {
                cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            }
            if (!startgame8) {
                level4grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 180
            } else {
                level4grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 20
            }


            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25
        })
        resize()
    },
    update: function () {
        resize()
    },
});

function level4start() {
    activecat()

    setTimeout(dressdollgrpstartani, 100)

    function dressdollgrpstartani() {
        playsoundeffects('dollin');
        game.scene.scenes[pageNo].tweens.add({
            targets: level4grp,
            x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 180,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: level4dressclickstart1,
            callbackScope: this
        });
    }

    function level4dressclickstart1() {
        level4grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 180
        cupboardstart = true
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            scaleX: -1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            scaleX: 1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
            onComplete: level4topclickstart1,
            callbackScope: this
        });
    }

    function activeglow() {
        if (darr4[0] > 0) {
            leveltopmark.x = game['level4top' + darr4[0]].x
            leveltopmark.y = game['level4top' + darr4[0]].y
        }

        if (darr4[1] > 0) {
            levelhairmark.x = game['level4hair' + darr4[1]].x
            levelhairmark.y = game['level4hair' + darr4[1]].y
        }

        if (darr4[2] > 0) {
            levelchainmark.x = game['level4chain' + darr4[2]].x
            levelchainmark.y = game['level4chain' + darr4[2]].y
        }
        if (darr4[3] > 0) {
            levelstudmark.x = game['level4stud' + darr4[3]].x
            levelstudmark.y = game['level4stud' + darr4[3]].y
        }
        if (darr4[5] > 0) {
            levelbagmark.x = game['level4bag' + darr4[5]].x
            levelbagmark.y = game['level4bag' + darr4[5]].y
        }
        if (darr4[4] > 0) {
            levelaccmark.x = game['level4acc' + darr4[4]].x
            levelaccmark.y = game['level4acc' + darr4[4]].y
        }
        if (darr4[11] > 0) {
            levelacc1mark.x = game['level4acc' + darr4[11]].x
            levelacc1mark.y = game['level4acc' + darr4[11]].y
        }
        if (darr4[12] > 0) {
            levelacc2mark.x = game['level4acc' + darr4[12]].x
            levelacc2mark.y = game['level4acc' + darr4[12]].y
        }
        if (darr4[6] > 0) {
            levelbottommark.x = game['level4bottom' + darr4[6]].x
            levelbottommark.y = game['level4bottom' + darr4[6]].y
        }
        if (darr4[7] > 0) {
            levelovermark.x = game['level4over' + darr4[7]].x
            levelovermark.y = game['level4over' + darr4[7]].y
        }

        if (darr4[8] > 0) {
            levelstockmark.x = game['level4stock' + darr4[8]].x
            levelstockmark.y = game['level4stock' + darr4[8]].y
        }
        if (darr4[9] > 0) {
            levelglassmark.x = game['level4glass' + darr4[9]].x
            levelglassmark.y = game['level4glass' + darr4[9]].y
        }
        if (darr4[10] > 0) {
            levelhatmark.x = game['level4hat' + darr4[10]].x
            levelhatmark.y = game['level4hat' + darr4[10]].y
        }
    }

    function activecat() {
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        for (i = 12; i >= 1; i--) {
            game['level4top' + i].alpha = 1
            game['level4bottom' + i].alpha = 1

        }
        for (i = 8; i >= 1; i--) {
            game['level4hair' + i].alpha = 1
            game['level4hat' + i].alpha = 1
            game['level4stock' + i].alpha = 1
            game['level4over' + i].alpha = 1


        }
        for (i = 6; i >= 1; i--) {
            game['level4bag' + i].alpha = 1

            game['level4chain' + i].alpha = 1
            game['level4stud' + i].alpha = 1
            game['level4glass' + i].alpha = 1
            game['level4acc' + i].alpha = 1
        }

        for (i = 1; i <= 11; i++) {
            game['level4cat' + i].setFrame(0)
        }

        if (darr4[0] > 0) {
            game['level4top' + darr4[0]].alpha = 0.5
            game['level4cat' + 1].setFrame(1)
            if (game['level4top' + 1].visible && darr4[0] < 7 && darr4[0] != 0) {
                leveltopmark.alpha = 1
            } else if (game['level4top' + 7].visible && darr4[0] > 6 && darr4[0] != 0) {
                leveltopmark.alpha = 1
            } else {
                leveltopmark.alpha = 0
            }

        }


        if (darr4[6] > 0) {
            game['level4bottom' + darr4[6]].alpha = 0.5
            game['level4cat' + 2].setFrame(1)
            if (game['level4bottom' + 1].visible && darr4[6] < 7 && darr4[6] != 0) {
                levelbottommark.alpha = 1
            } else if (game['level4bottom' + 7].visible && darr4[6] > 6 && darr4[6] != 0) {
                levelbottommark.alpha = 1
            } else {
                levelbottommark.alpha = 0
            }

        }

        if (darr4[1] > 0) {
            game['level4hair' + darr4[1]].alpha = 0.5
            game['level4cat' + 5].setFrame(1)
            if (game['level4hair' + 1].visible && darr4[1] < 5 && darr4[1] != 0) {
                levelhairmark.alpha = 1
            } else if (game['level4hair' + 7].visible && darr4[1] > 4 && darr4[1] != 0) {
                levelhairmark.alpha = 1
            } else {
                levelhairmark.alpha = 0
            }

        }


        if (darr4[10] > 0) {
            game['level4hat' + darr4[10]].alpha = 0.5
            game['level4cat' + 8].setFrame(1)
            if (game['level4hat' + 1].visible && darr4[10] < 5 && darr4[10] != 0) {
                levelhatmark.alpha = 1
            } else if (game['level4hat' + 7].visible && darr4[10] > 4 && darr4[10] != 0) {
                levelhatmark.alpha = 1
            } else {
                levelhatmark.alpha = 0
            }

        }



        if (darr4[9] > 0) {
            game['level4glass' + darr4[9]].alpha = 0.5
            game['level4cat' + 3].setFrame(1)
            if (game['level4glass' + 1].visible && darr4[9] < 5 && darr4[9] != 0) {
                levelglassmark.alpha = 1
            } else if (game['level4glass' + 5].visible && darr4[9] > 4 && darr4[9] != 0) {
                levelglassmark.alpha = 1
            } else {
                levelglassmark.alpha = 0
            }

        }
        if (darr4[7] > 0) {
            game['level4over' + darr4[7]].alpha = 0.5
            game['level4cat' + 4].setFrame(1)
            if (game['level4over' + 1].visible && darr4[7] != 0) {
                levelovermark.alpha = 1
            } else if (game['level4over' + 5].visible && darr4[7] > 4 && darr4[7] != 0) {
                levelovermark.alpha = 1
            } else {
                levelovermark.alpha = 0
            }
        }

        if (darr4[4] > 0) {
            game['level4acc' + darr4[4]].alpha = 0.5
            game['level4cat' + 9].setFrame(1)
            if (game['level4acc' + 1].visible && darr4[4] != 0) {
                levelaccmark.alpha = 1
                console.log(darr4[4])
            } else {
                levelaccmark.alpha = 0
            }

        }

        if (darr4[11] > 0) {
            game['level4acc' + darr4[11]].alpha = 0.5
            game['level4cat' + 9].setFrame(1)
            if (game['level4acc' + 1].visible && darr4[11] != 0) {
                levelacc1mark.alpha = 1
            } else {
                levelacc1mark.alpha = 0
            }

        }
        if (darr4[12] > 0) {
            game['level4acc' + darr4[12]].alpha = 0.5
            game['level4cat' + 9].setFrame(1)
            if (game['level4acc' + 1].visible && darr4[12] != 0) {
                levelacc2mark.alpha = 1
            } else {
                levelacc2mark.alpha = 0
            }


        }




        if (darr4[8] > 0) {
            game['level4stock' + darr4[8]].alpha = 0.5
            game['level4cat' + 7].setFrame(1)
            if (game['level4stock' + 1].visible && darr4[8] < 5 && darr4[8] != 0) {
                levelstockmark.alpha = 1
            } else if (game['level4stock' + 7].visible && darr4[8] > 4 && darr4[8] != 0) {
                levelstockmark.alpha = 1
            } else {
                levelstockmark.alpha = 0
            }

        }


        if (darr4[5] > 0) {
            game['level4bag' + darr4[5]].alpha = 0.5
            game['level4cat' + 6].setFrame(1)
            if (game['level4bag' + 1].visible && darr4[5] < 5 && darr4[5] != 0) {
                levelbagmark.alpha = 1
            } else if (game['level4bag' + 5].visible && darr4[5] > 4 && darr4[5] != 0) {
                levelbagmark.alpha = 1
            } else {
                levelbagmark.alpha = 0
            }

        }

        if (darr4[2] > 0) {
            game['level4chain' + darr4[2]].alpha = 0.5
            game['level4cat' + 10].setFrame(1)
            if (game['level4chain' + 1].visible && darr4[2] < 7 && darr4[2] != 0) {
                levelchainmark.alpha = 1
            } else {
                levelchainmark.alpha = 0
            }

        }
        if (darr4[3] > 0) {
            game['level4stud' + darr4[3]].alpha = 0.5
            game['level4cat' + 11].setFrame(1)
            if (game['level4stud' + 1].visible && darr4[3] < 7 && darr4[3] != 0) {
                levelstudmark.alpha = 1
            } else {
                levelstudmark.alpha = 0
            }

        }



    }



    function level4topclickstart1() {
        level4grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 180
        cupboardstart = true

        cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
            onComplete: level4topclickstart,
            callbackScope: this
        });
    }

    function level4topclickstart() {


        for (i = 12; i >= 1; i--) {
            game['level4top' + i].on('pointerover', etopOverFun)
            game['level4top' + i].on('pointerout', etopOutFun)
            game['level4top' + i].on('pointerdown', etopFun1)
            game['level4top' + i].on('pointerup', etopupFun)
        }

        function etopOverFun(ev) {
            this.setScale(1.05)
            if (darr4[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }

        }

        function etopOutFun(ev) {
            this.setScale(1)
            if (darr4[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun(ev) {
            this.setScale(1.05)
            if (darr4[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }
        }

        function etopFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr4[0] == parseInt(sno)) {
                hopetop.setFrame(0)
                hopetopshade.setFrame(0)
                hopehtop.setFrame(0)
                darr4[0] = 0
            } else {
                darr4[0] = parseInt(sno)
                hopetop.setFrame(parseInt(sno))
                hopehtop.setFrame(parseInt(sno))
                hopetopshade.setFrame(parseInt(sno))
            }

            if (darr4[7] > 0) {
                hopetop.setFrame(darr4[0] + 13)
                hopehtop.setFrame(darr4[0] + 13)
            } else {
                hopetop.setFrame(darr4[0])
                hopehtop.setFrame(darr4[0])
            }


            btnvisFun()
            activecat()
            activeglow()
        }


        for (i = 8; i >= 1; i--) {
            game['level4hair' + i].on('pointerover', ehairOverFun)
            game['level4hair' + i].on('pointerout', ehairOutFun)
            game['level4hair' + i].on('pointerdown', hairFun)
            game['level4hair' + i].on('pointerup', etopupFun1)
        }

        function ehairOverFun(ev) {
            this.setScale(1.05)
            if (darr4[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function ehairOutFun(ev) {
            this.setScale(1)
            if (darr4[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun1(ev) {
            this.setScale(1.05)
            if (darr4[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function hairFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr4[1] == parseInt(sno)) {
                hopehair.setFrame(0)
                hopebhair.setFrame(0)
                darr4[1] = 0
            } else {
                darr4[1] = parseInt(sno)
                hopehair.setFrame(parseInt(sno))
                hopebhair.setFrame(parseInt(sno))

            }

            if (darr4[10] == 8) {
                hopehair.setFrame(darr4[1] + 9)
            } else {
                hopehair.setFrame(darr4[1])
            }

            if (darr4[10] == 8 && darr4[1] == 6) {
                hopebhair.setFrame(9)
            } else {
                hopebhair.setFrame(darr4[1])
            }

            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level4chain' + i].on('pointerover', echainOverFun)
            game['level4chain' + i].on('pointerout', echainOutFun)
            game['level4chain' + i].on('pointerup', etopupFun2)
            game['level4chain' + i].on('pointerdown', chainFun)
        }

        function echainOverFun(ev) {
            this.setScale(1.05)
            if (darr4[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function echainOutFun(ev) {
            this.setScale(1)
            if (darr4[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun2(ev) {
            this.setScale(1.05)
            if (darr4[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function chainFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart3 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)

            if (darr4[2] == parseInt(sno)) {
                hopechain.setFrame(0)
                darr4[2] = 0
            } else {
                darr4[2] = parseInt(sno)
                hopechain.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()

        }
        for (i = 6; i >= 1; i--) {
            game['level4stud' + i].on('pointerover', estudOverFun)
            game['level4stud' + i].on('pointerout', estudOutFun)
            game['level4stud' + i].on('pointerup', etopupFun3)
            game['level4stud' + i].on('pointerdown', studFun)
        }

        function estudOverFun(ev) {
            this.setScale(1.05)
            if (darr4[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function estudOutFun(ev) {
            this.setScale(1)
            if (darr4[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun3(ev) {
            this.setScale(1.05)
            if (darr4[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function studFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr4[3] == parseInt(sno)) {
                hopestud.setFrame(0)
                darr4[3] = 0
            } else {
                darr4[3] = parseInt(sno)
                hopestud.setFrame(parseInt(sno))
            }
            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 5; i >= 3; i--) {
            game['level4acc' + i].on('pointerover', ebagOverFun)
            game['level4acc' + i].on('pointerout', ebagOutFun)
            game['level4acc' + i].on('pointerup', etopupFun4)
            game['level4acc' + i].on('pointerdown', accFun)
        }
        for (i = 1; i >= 1; i--) {
            game['level4acc' + i].on('pointerover', ebagOverFun)
            game['level4acc' + i].on('pointerout', ebagOutFun)
            game['level4acc' + i].on('pointerup', etopupFun4)
            game['level4acc' + i].on('pointerdown', accFun)
        }

        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr4[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }
            if (darr4[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1.05)
            }
            if (darr4[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1.05)
            }

        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr4[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1)
            }
            if (darr4[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1)
            }
            if (darr4[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun4(ev) {
            this.setScale(1.05)
            if (darr4[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }
            if (darr4[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1.05)
            }
            if (darr4[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1.05)
            }

        }

        function accFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr4[4] == parseInt(sno)) {

                hopeacc.setFrame(0)
                darr4[4] = 0
            } else {
                darr4[4] = parseInt(sno)
                hopeacc.setFrame(parseInt(sno))

            }
            if (darr4[4] > 0 && (darr4[5] >= 1 && darr4[5] < 5)) {
                darr4[5] = 0
                hopebag.setFrame(0)
            } else {
                hopebag.setFrame(darr4[5])

            }



            btnvisFun()
            activecat()
            activeglow()
        }


        for (i = 2; i >= 2; i--) {
            game['level4acc' + i].on('pointerover', ebagOverFun)
            game['level4acc' + i].on('pointerout', ebagOutFun)
            game['level4acc' + i].on('pointerup', etopupFun4)
            game['level4acc' + i].on('pointerdown', accFun2)
        }

        function accFun2(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr4[12] == parseInt(sno)) {

                hopemacc.setFrame(0)
                darr4[12] = 0
            } else {
                darr4[12] = parseInt(sno)
                hopemacc.setFrame(parseInt(sno))

            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 6; i--) {
            game['level4acc' + i].on('pointerover', ebagOverFun)
            game['level4acc' + i].on('pointerout', ebagOutFun)
            game['level4acc' + i].on('pointerup', etopupFun4)
            game['level4acc' + i].on('pointerdown', accFun1)
        }

        function accFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr4[11] == parseInt(sno)) {

                hopehacc.setFrame(0)
                darr4[11] = 0
            } else {
                darr4[11] = parseInt(sno)
                hopehacc.setFrame(parseInt(sno))

            }



            if (darr4[11] == 6 && darr4[10] == 8) {
                hopeheadacc.setFrame(0)
                hopebackhat.setFrame(0)
                hopehair.setFrame(darr4[1])
                darr4[10] = 0
            } else {
                hopeheadacc.setFrame(darr4[10])
                hopebackhat.setFrame(darr4[10])
            }



            btnvisFun()
            activecat()
            activeglow()
        }




        for (i = 6; i >= 1; i--) {
            game['level4bag' + i].on('pointerover', ebagOverFun)
            game['level4bag' + i].on('pointerout', ebagOutFun)
            game['level4bag' + i].on('pointerup', etopupFun5)
            game['level4bag' + i].on('pointerdown', bagFun)
        }

        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr4[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr4[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun5(ev) {
            this.setScale(1.05)
            if (darr4[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function bagFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr4[5] == parseInt(sno)) {
                hopebag.setFrame(0)
                hopebbag.setFrame(0)
                darr4[5] = 0
            } else {
                darr4[5] = parseInt(sno)
                hopebag.setFrame(parseInt(sno))
                hopebbag.setFrame(parseInt(sno))
            }

            if (darr4[5] > 0) {
                darr4[4] = 0
                hopeacc.setFrame(0)
            } else {
                hopeacc.setFrame(darr4[4])

            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 12; i >= 1; i--) {
            game['level4bottom' + i].on('pointerover', ebottomOverFun)
            game['level4bottom' + i].on('pointerout', ebottomOutFun)
            game['level4bottom' + i].on('pointerdown', bottomFun)
            game['level4bottom' + i].on('pointerup', etopupFun6)
        }

        function ebottomOverFun(ev) {
            this.setScale(1.05)
            if (darr4[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function ebottomOutFun(ev) {
            this.setScale(1)
            if (darr4[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun6(ev) {
            this.setScale(1.05)
            if (darr4[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function bottomFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(12)
            if (darr4[6] == parseInt(sno)) {
                hopebottom.setFrame(0)
                hopebottomshade.setFrame(0)
                darr4[6] = 0
            } else {
                darr4[6] = parseInt(sno)
                hopebottom.setFrame(parseInt(sno))
                hopebottomshade.setFrame(parseInt(sno))
            }


            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level4over' + i].on('pointerover', eoverOverFun)
            game['level4over' + i].on('pointerout', eoverOutFun)
            game['level4over' + i].on('pointerdown', overFun)
            game['level4over' + i].on('pointerup', etopupFun7)
        }

        function eoverOverFun(ev) {
            this.setScale(1.05)
            if (darr4[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function eoverOutFun(ev) {
            this.setScale(1)
            if (darr4[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun7(ev) {
            this.setScale(1.05)
            if (darr4[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function overFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr4[7] == parseInt(sno)) {
                hopeover.setFrame(0)
                hopebagover.setFrame(0)
                hopeovershade.setFrame(0)
                hopehover.setFrame(0)
                darr4[7] = 0
            } else {
                darr4[7] = parseInt(sno)
                hopeover.setFrame(parseInt(sno))
                //                hopebagover.setFrame(parseInt(sno))
                hopehover.setFrame(parseInt(sno))
            }

            if (darr4[7] > 0) {
                hopetop.setFrame(darr4[0] + 13)
                hopehtop.setFrame(darr4[0] + 13)
            } else {
                hopetop.setFrame(darr4[0])
                hopehtop.setFrame(darr4[0])
            }
            //            if ((darr4[7] == 1 || darr4[7] == 2 || darr4[7] == 3 || darr4[7] == 4 || darr4[7] == 5 || darr4[7] == 6) && darr4[0] >= 0) {
            //                hopetop.setFrame(darr4[0] + 13)
            //                hopehtop.setFrame(darr4[0] + 13)
            //            } else {
            //                hopetop.setFrame(darr4[0])
            //                hopehtop.setFrame(darr4[0])
            //            }




            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level4stock' + i].on('pointerover', escarfOverFun)
            game['level4stock' + i].on('pointerout', escarfOutFun)
            game['level4stock' + i].on('pointerdown', scarfFun)
            game['level4stock' + i].on('pointerup', etopupFun8)
        }

        function escarfOverFun(ev) {
            this.setScale(1.05)
            if (darr4[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }

        }

        function escarfOutFun(ev) {
            this.setScale(1)
            if (darr4[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun8(ev) {
            this.setScale(1.05)
            if (darr4[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }
        }

        function scarfFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr4[8] == parseInt(sno)) {
                hopestock.setFrame(0)
                darr4[8] = 0
            } else {
                darr4[8] = parseInt(sno)
                hopestock.setFrame(parseInt(sno))

            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level4glass' + i].on('pointerover', eglassOverFun)
            game['level4glass' + i].on('pointerout', eglassOutFun)
            game['level4glass' + i].on('pointerdown', level4glassFun)
            game['level4glass' + i].on('pointerup', etopupFun10)
        }

        function eglassOverFun(ev) {
            this.setScale(1.05)
            if (darr4[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function eglassOutFun(ev) {
            this.setScale(1)
            if (darr4[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun10(ev) {
            this.setScale(1.05)
            if (darr4[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }
        }

        function level4glassFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr4[9] == parseInt(sno)) {
                hopeglass.setFrame(0)

                darr4[9] = 0
            } else {
                darr4[9] = parseInt(sno)

                hopeglass.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 1; i <= 8; i++) {
            game['level4hat' + i].on('pointerover', ehatOverFun)
            game['level4hat' + i].on('pointerout', ehatOutFun)
            game['level4hat' + i].on('pointerdown', level4hatFun)
            game['level4hat' + i].on('pointerup', etopupFun11)
        }

        function ehatOverFun(ev) {
            this.setScale(1.05)
            if (darr4[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function ehatOutFun(ev) {
            this.setScale(1)
            if (darr4[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun11(ev) {
            this.setScale(1.05)
            if (darr4[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function level4hatFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr4[10] == parseInt(sno)) {

                hopeheadacc.setFrame(0)
                hopebackhat.setFrame(0)
                darr4[10] = 0
            } else {
                darr4[10] = parseInt(sno)

                hopeheadacc.setFrame(parseInt(sno))
                hopebackhat.setFrame(parseInt(sno))

            }

            if (darr4[10] == 8) {
                hopehair.setFrame(darr4[1] + 9)
            } else {
                hopehair.setFrame(darr4[1])
            }

            if (darr4[10] == 8 && darr4[1] == 6) {
                hopebhair.setFrame(9)
            } else {
                hopebhair.setFrame(darr4[1])
            }


            if (darr4[11] == 6 && darr4[10] == 8) {
                hopehacc.setFrame(0)
                darr4[11] = 0
            } else {
                hopehacc.setFrame(darr4[11])

            }
            btnvisFun()
            activecat()
            activeglow()
        }



        function btnvisFun() {

            if (btnstart1 && done2.visible == false) {
                done2.visible = true
                done2.setScale(0)
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    scaleX: 1,
                    scaleY: 1,
                    ease: 'Linear',
                    duration: 500,
                });
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    angle: -360,
                    ease: 'Linear',
                    duration: 500,
                });

            }
        }

    }

    larrow.on('pointerdown', larrowdownstart)

    function larrowdownstart() {
        playsoundeffects('clickss')
        if (game['level4top' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level4top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level4top' + i].visible = true
            }

            if (darr4[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr4[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level4top' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level4top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level4top' + i].visible = true
            }
            if (darr4[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr4[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level4bottom' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level4bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level4bottom' + i].visible = true
            }
            if (darr4[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr4[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level4bottom' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level4bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level4bottom' + i].visible = true
            }
            if (darr4[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr4[6] != 0) {
                levelbottommark.alpha = 1
            }
        }

        if (game['level4hair' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level4hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level4hair' + i].visible = true
            }

            if (darr4[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr4[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level4hair' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level4hair' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level4hair' + i].visible = true
            }
            if (darr4[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr4[1] != 0) {
                levelhairmark.alpha = 1
            }
        }



        if (game['level4over' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level4over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level4over' + i].visible = true
            }
            if (darr4[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr4[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level4over' + 5].visible) {
            level4dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level4over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level4over' + i].visible = false
            }

            if (darr4[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr4[7] != 0) {
                levelovermark.alpha = 1
            }
        }



        if (game['level4stock' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level4stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level4stock' + i].visible = true
            }

            if (darr4[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr4[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level4stock' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level4stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level4stock' + i].visible = true
            }
            if (darr4[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr4[8] != 0) {
                levelstockmark.alpha = 1
            }
        }





        if (game['level4hat' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level4hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level4hat' + i].visible = true
            }
            if (darr4[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr4[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level4hat' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level4hat' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level4hat' + i].visible = true
            }

            if (darr4[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr4[10] != 0) {
                levelhatmark.alpha = 1
            }
        }


    }
    rarrow.on('pointerdown', rarrowdownstart)

    function rarrowdownstart() {
        playsoundeffects('clickss')
        if (game['level4top' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level4top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level4top' + i].visible = true
            }

            if (darr4[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr4[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level4top' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level4top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level4top' + i].visible = true
            }
            if (darr4[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr4[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level4bottom' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level4bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level4bottom' + i].visible = true
            }
            if (darr4[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr4[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level4bottom' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level4bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level4bottom' + i].visible = true
            }
            if (darr4[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr4[6] != 0) {
                levelbottommark.alpha = 1
            }
        }


        if (game['level4hat' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level4hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level4hat' + i].visible = true
            }
            if (darr4[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr4[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level4hat' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level4hat' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level4hat' + i].visible = true
            }

            if (darr4[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr4[10] != 0) {
                levelhatmark.alpha = 1
            }
        }

        if (game['level4hair' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level4hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level4hair' + i].visible = true
            }

            if (darr4[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr4[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level4hair' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level4hair' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level4hair' + i].visible = true
            }
            if (darr4[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr4[1] != 0) {
                levelhairmark.alpha = 1
            }
        }


        if (game['level4over' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level4over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level4over' + i].visible = true
            }
            if (darr4[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr4[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level4over' + 5].visible) {
            level4dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level4over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level4over' + i].visible = false
            }

            if (darr4[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr4[7] != 0) {
                levelovermark.alpha = 1
            }
        }



        if (game['level4stock' + 1].visible) {
            level4dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level4stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level4stock' + i].visible = true
            }

            if (darr4[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr4[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level4stock' + 7].visible) {
            level4dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level4stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level4stock' + i].visible = true
            }
            if (darr4[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr4[8] != 0) {
                levelstockmark.alpha = 1
            }
        }




    }

    level4back.on('pointerdown', level4backstart)

    function level4backstart() {
        level4lable.setFrame(0)
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        playsoundeffects('clickss')

        rarrow.visible = false
        level4back.visible = false
        larrow.visible = false
        level4dots.visible = false
        level4dots.setFrame(0)
        level4dots1.visible = false
        level4dots1.setFrame(0)
        for (i = 11; i >= 1; i--) {
            game['level4cat' + i].setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
        }
        for (i = 11; i >= 1; i--) {
            game['level4cat' + i].visible = true
        }

        for (i = 12; i >= 1; i--) {
            game['level4top' + i].visible = false
            game['level4bottom' + i].visible = false

        }
        for (i = 8; i >= 1; i--) {
            game['level4hair' + i].visible = false
            game['level4hat' + i].visible = false
            game['level4stock' + i].visible = false
            game['level4over' + i].visible = false
        }
        for (i = 6; i >= 1; i--) {
            game['level4glass' + i].visible = false
            game['level4acc' + i].visible = false
            game['level4chain' + i].visible = false
            game['level4stud' + i].visible = false
            game['level4bag' + i].visible = false

        }

        activecat()
        activeglow()
    }

    level4camera.on('pointerdown', cameradownstart)

    function cameradownstart() {
        playsoundeffects('clickss')


        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level4grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) + 10,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: cameradown1,
            callbackScope: this
        });


    }

    function cameradown1() {

        clickmute.visible = false
        soundmute.visible = false


        cupboardgroup.visible = false
        done2.visible = false
        level4back.visible = false
        level4delete.visible = false
        level4camera.visible = false



        game.scene.scenes[pageNo].tweens.add({
            targets: camerabg,
            alpha: 1,
            ease: 'Linear',
            duration: 50,
            repeat: 2,
            yoyo: true
        });
        setTimeout(hideAction, 500)

        function hideAction() {

            clickmute.visible = true
            soundmute.visible = true

            cupboardgroup.visible = true
            if (btnstart1) {
                done2.visible = true
            }
            level4back.visible = true
            level4delete.visible = true
            level4camera.visible = true
            setTimeout(cameradown2, 500)
        }
        var canvas;

        function exportCanvasAsPNG(id, fileName, dataUrl) {
            var canvasElement = document.getElementById(id);
            var MIME_TYPE = "image/png";
            var imgURL = dataUrl;
            var dlLink = document.createElement('a');
            dlLink.download = fileName;
            dlLink.href = imgURL;
            dlLink.dataset.downloadurl = [MIME_TYPE, dlLink.download, dlLink.href].join(':');
            document.body.appendChild(dlLink);
            dlLink.click();
            document.body.removeChild(dlLink);
        }
        game.renderer.snapshot(function (image) {
            var imgSrcs;
            imgSrcs = image.src
            exportCanvasAsPNG(canvas, 'monster-girls-back-to-school', imgSrcs);
        });
    }

    function cameradown2() {
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level4grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) - 180,
            ease: 'Back.easeOut',
            duration: 700,

        });
    }


    level4delete.on('pointerdown', level4deletestart)

    function level4deletestart() {
        playsoundeffects('clickss')

        hopetop.setFrame(0)
        hopetopshade.setFrame(0)
        hopehtop.setFrame(0)
        hopehair.setFrame(0)
        hopebhair.setFrame(0)
        hopechain.setFrame(0)
        hopestud.setFrame(0)
        hopeacc.setFrame(0)
        hopemacc.setFrame(0)
        hopehacc.setFrame(0)
        hopebag.setFrame(0)
        hopebbag.setFrame(0)
        hopebottom.setFrame(0)
        hopebottomshade.setFrame(0)
        hopeover.setFrame(0)
        hopebagover.setFrame(0)
        hopeovershade.setFrame(0)
        hopehover.setFrame(0)
        hopestock.setFrame(0)
        hopeglass.setFrame(0)
        hopeheadacc.setFrame(0)
        hopebackhat.setFrame(0)

        darr4[0] = 0
        darr4[1] = 0
        darr4[2] = 0
        darr4[3] = 0
        darr4[4] = 0
        darr4[5] = 0
        darr4[6] = 0
        darr4[7] = 0
        darr4[8] = 0
        darr4[9] = 0
        darr4[10] = 0
        darr4[11] = 0
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        activecat()
        activeglow()
    }
    for (i = 11; i >= 1; i--) {
        game['level4cat' + i].on('pointerover', levelcatoverstart)
        game['level4cat' + i].on('pointerout', levelcatoutstart)
        game['level4cat' + i].on('pointerdown', levelcatdownstart)
    }


    function levelcatoverstart(ev) {
        this.setScale(1.05)
    }

    function levelcatoutstart(ev) {
        this.setScale(1)
        activecat()
    }

    function levelcatdownstart(ev) {
        rarrow.visible = false
        larrow.visible = false
        level4dots.visible = false
        level4dots.setFrame(0)
        level4dots1.visible = false
        level4back.visible = false
        level4dots1.setFrame(0)
        activecat()
        activeglow()
        playsoundeffects('clickss')
        sno = this.texture.key.substr(9)
        glowarr[0] = parseInt(sno)
        for (i = 1; i <= 11; i++) {
            game['level4cat' + i].setFrame(0)
        }


        if (parseInt(sno) == 1) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[0] > 0 && darr4[0] < 6) {
            leveltopmark.visible = true
            //            }
            level4lable.setFrame(1)
            level4back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level4dots.visible = true
            level4dots.setFrame(0)
            for (i = 1; i <= 11; i++) {
                game['level4cat' + i].visible = false
            }
            //                game['level4cat' + 1].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }


            for (i = 1; i <= 6; i++) {
                game['level4top' + i].visible = true
            }

        } else if (parseInt(sno) == 2) {
            level4lable.setFrame(2)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[6] > 0 && darr4[6] < 6) {
            levelbottommark.visible = true
            //            }
            level4back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level4dots.visible = true
            level4dots.setFrame(0)
            //                game['level4cat' + 2].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level4bottom' + i].visible = true
            }

        } else if (parseInt(sno) == 3) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[9] > 0 && darr4[9] < 6) {
            levelglassmark.visible = true
            //            }

            level4lable.setFrame(3)
            level4back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }
            //                game['level4cat' + 3].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level4glass' + i].visible = true
            }
        } else if (parseInt(sno) == 4) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //
            //            if (darr4[1] > 0 && darr4[1] < 6) {
            levelovermark.visible = true
            //            }
            level4lable.setFrame(4)
            rarrow.visible = true
            larrow.visible = true
            level4dots.visible = true
            level4dots.setFrame(0)
            level4back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }
            //                game['level4cat' + 4].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level4over' + i].visible = true
            }
        } else if (parseInt(sno) == 5) {
            level4lable.setFrame(5)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[7] > 0) {
            levelhairmark.visible = true
            //            }
            level4back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level4dots.visible = true
            level4dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }
            //                game['level4cat' + 5].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level4hair' + i].visible = true
            }
        } else if (parseInt(sno) == 6) {
            level4lable.setFrame(6)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[10] > 0 && darr4[10] < 6) {
            levelbagmark.visible = true
            //            }

            level4back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }

            //                game['level4cat' + 6].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level4bag' + i].visible = true
            }
        } else if (parseInt(sno) == 7) {
            level4lable.setFrame(7)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[4] > 0 && darr4[4] < 6) {
            levelstockmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level4dots.visible = true
            level4dots.setFrame(0)

            level4back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }

            //                game['level4cat' + 7].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level4stock' + i].visible = true
            }
        } else if (parseInt(sno) == 8) {
            level4lable.setFrame(8)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //
            //            if (darr4[8] > 0 && darr4[8] < 6) {
            levelhatmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level4dots.visible = true
            level4dots.setFrame(0)

            level4back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }

            //                game['level4cat' + 8].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level4hat' + i].visible = true
            }
        } else if (parseInt(sno) == 9) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //

            levelaccmark.visible = true
            levelacc1mark.visible = true
            levelacc2mark.visible = true


            level4lable.setFrame(9)
            level4back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }

            //                game['level4cat' + 9].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level4acc' + i].visible = true
            }
        } else if (parseInt(sno) == 10) {
            level4lable.setFrame(10)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[2] > 0 && darr4[2] < 6) {
            levelchainmark.visible = true
            //            }
            level4back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }

            //                game['level4cat' + 10].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level4chain' + i].visible = true
            }
        } else if (parseInt(sno) == 11) {
            level4lable.setFrame(11)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[3] > 0 && darr4[3] < 6) {
            levelstudmark.visible = true
            //            }
            level4back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].visible = false
            }

            //                game['level4cat' + 11].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level4cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level4top' + i].visible = false
                game['level4bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level4hair' + i].visible = false
                game['level4hat' + i].visible = false
                game['level4stock' + i].visible = false
                game['level4over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level4glass' + i].visible = false
                game['level4acc' + i].visible = false
                game['level4chain' + i].visible = false
                game['level4stud' + i].visible = false
                game['level4bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level4stud' + i].visible = true
            }
        }





    }

    done2.on('pointerover', done2overstart)
    done2.on('pointerout', done2outstart)
    done2.on('pointerdown', done2downstart)
    done2.on('pointerup', done2upstart)

    function done2overstart() {
        done2.anims.play('done2')
    }

    function done2outstart() {
        done2.anims.stop('done2')
    }

    function done2upstart() {
        this.setScale(1.05)
    }

    function done2downstart() {
        if (!startgame8 && loadFinish) {
            startgame8 = true
            playsoundeffects('clickss')
            done2.anims.stop('done2')
            done2.setFrame(10)
            if (level == 4) {
                level = 5
            }
            //            darr4[11] = hopebackhat.frame.name
            //            darr4[12] = hopehat.frame.name
            //            darr4[13] = hopehair.frame.name
            //            darr4[14] = hopeover.frame.name
            //            darr4[15] = hopeovershade.frame.name
            //            darr4[16] = hopetop.frame.name
            //            darr4[17] = hopebottom.frame.name
            //            darr4[18] = hopechain.frame.name
            //            darr4[19] = hopestud.frame.name
            //            darr4[20] = hopestock.frame.name
            //            darr4[21] = hopefrontacco.frame.name
            //            darr4[22] = hopebackacc.frame.name
            //            darr4[23] = hopeglass.frame.name
            //            darr4[24] = hopebag.frame.name
            //            darr4[25] = hopebottomshade.frame.name
            //            darr4[26] = hopetopshade.frame.name
            //            darr4[27] = hopeglassshade.frame.name
            //
            //            darr4[28] = hopehtop.frame.name
            //            darr4[29] = hopehover.frame.name
            //            darr4[30] = hopebackover.frame.name

            saveFile()
            fillbackground.visible = true
            fillbackground.visible = true
            fillbackground.visible = true
            cupboardgroup.visible = false
            done2.visible = false
            rarrow.visible = false
            larrow.visible = false
            game.scene.scenes[pageNo].tweens.add({
                targets: level4grp,
                x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 20,
                ease: 'Back.easeOut',
                duration: 700,
                onComplete: doneclickstart1,
                callbackScope: this
            });
        }
    }

    function doneclickstart1() {
        level4grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 20
        dollgliter.x = 440
        dollgliter.y = 300
        playsoundeffects('complete');
        dollgliter.anims.load('dollgliter')
        dollgliter.anims.play('dollgliter')
        dollgliter.on('animationcomplete', dollglitercomplete, this);
    }

    function dollglitercomplete() {
        setTimeout(doneclickstart3, 500)
    }

    function doneclickstart3() {
        transitionIn();
    }

    game.scene.scenes[pageNo].tweens.add({
        targets: hopehead,
        y: hopehead.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopeeye,
        y: hopeeye.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopeeyetop,
        y: hopeeyetop.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });

    game.scene.scenes[pageNo].tweens.add({
        targets: hopelips,
        y: hopelips.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopeeblink,
        y: hopeeblink.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopeebrow,
        y: hopeebrow.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopehair,
        y: hopehair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopebhair,
        y: hopebhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopestud,
        y: hopestud.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    //    game.scene.scenes[pageNo].tweens.add({
    //        targets: hopestock,
    //        y: hopestock.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopebackhat,
        y: hopebackhat.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopeheadacc,
        y: hopeheadacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    if (darr4[11] == 6) {
        game.scene.scenes[pageNo].tweens.add({
            targets: hopehacc,
            y: hopehacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
    }


    //     game.scene.scenes[pageNo].tweens.add({
    //        targets: hopefrontacco,
    //        y: hopefrontacco.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    game.scene.scenes[pageNo].tweens.add({
        targets: hopeglass,
        y: hopeglass.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    //    game.scene.scenes[pageNo].tweens.add({
    //        targets: hopehat,
    //        y: hopehat.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });





    hopeeblink.setFrame(esarr[0] + 1)
    t1 = game.scene.scenes[pageNo].time.addEvent({
        delay: 100,
        callback: hopeheadanimation11,
        callbackScope: this
    })

    function hopeheadanimation11() {
        hopeeblink.setFrame(esarr[0])
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 5000,
            callback: hopeheadanimation1,
            callbackScope: this
        })
    }

    function hopeheadanimation1() {
        game.scene.scenes[pageNo].tweens.add({
            targets: hopestud,
            y: hopestud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //         game.scene.scenes[pageNo].tweens.add({
        //        targets: hopestock,
        //        y: hopestock.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopebackhat,
            y: hopebackhat.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeheadacc,
            y: hopeheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        if (darr4[11] == 6) {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopehacc,
                y: hopehacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }
        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: hopefrontacco,
        //        y: hopefrontacco.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeglass,
            y: hopeglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //        game.scene.scenes[pageNo].tweens.add({
        //            targets: hopehat,
        //            y: hopehat.y + 2,
        //            ease: 'Linear',
        //            duration: 100,
        //            repeat: 0,
        //            yoyo: true,
        //        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeebrow,
            y: hopeebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: hopehead,
            y: hopehead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeeye,
            y: hopeeye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeeyetop,
            y: hopeeyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: hopelips,
            y: hopelips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeeblink,
            y: hopeeblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopehair,
            y: hopehair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopebhair,
            y: hopebhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        hopeeblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 100,
            callback: hopeheadanimation11,
            callbackScope: this
        })

        function hopeheadanimation1() {
            hopeeblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: hopeheadanimation1,
                callbackScope: this
            })
        }
    }
}

var startgame9 = false
var btnstart1 = false
var btnstart2 = false
var btnstart3 = false
var btnstart4 = false
var btnstart5 = false
var cupboardstart = false
var glowarr = [0, 0, 0, 0]
var level5 = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function level5() {
        Phaser.Scene.call(this, {
            key: 'level5'
        });
    },
    preload: function () {
        loadFinish = false
        pageNo = 9
        dollIn = true
        cupboardstart = false
        settingval = false
        startgame9 = false
        btnstart1 = false
        btnstart2 = false
        btnstart3 = false
        btnstart4 = false
        btnstart5 = false
        glowarr = [0, 0, 0, 0]
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }
        this.cameras.main.setBounds(0, 0, world.width, world.height)
        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        level5background = this.add.image(0, 0, 'level5background').setOrigin(0, 0)
        level5background.x = safeArea.x - 300


        level5panel = this.add.sprite(496, 46, 'level1panel').setOrigin(0, 0)
        level5back = this.add.sprite(438, 362, 'level1back').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level5back.visible = false
        level5delete = this.add.sprite(439, 106, 'level1delete').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level5camera = this.add.sprite(439, 180, 'level1camera').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level5lable = this.add.sprite(489, 69, 'level1lable').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level5dots = this.add.sprite(612, 432, 'level1dots').setOrigin(0, 0)
        level5dots.visible = false
        level5dots1 = this.add.sprite(593, 432, 'level1dots1').setOrigin(0, 0)
        level5dots1.visible = true

        var eovaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var eovayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level5over' + i] = this.add.sprite(eovaxrr[i], eovayrr[i], 'level5over' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5over' + i].visible = false;
        }
        var edrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var edryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level5top' + i] = this.add.sprite(edrxrr[i], edryrr[i], 'level5top' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5top' + i].visible = false;
        }
        var ebrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level5bottom' + i] = this.add.sprite(ebrxrr[i], ebryrr[i], 'level5bottom' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5bottom' + i].visible = false;
        }
        var hraaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var hraayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level5hair' + i] = this.add.sprite(hraaxrr[i], hraayrr[i], 'level5hair' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5hair' + i].visible = false;
        }
        var haaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var haayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level5hat' + i] = this.add.sprite(haaxrr[i], haayrr[i], 'level1hat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5hat' + i].visible = false;
        }

        var saaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var saayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level5stock' + i] = this.add.sprite(saaxrr[i], saayrr[i], 'level1stock' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5stock' + i].visible = false;
        }

        var ebgaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebgayrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 6; i >= 1; i--) {
            game['level5chain' + i] = this.add.sprite(ebgaxrr[i], ebgayrr[i], 'level5chain' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5chain' + i].visible = false
        }
        var estaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estayrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 6; i >= 1; i--) {
            game['level5stud' + i] = this.add.sprite(estaxrr[i], estayrr[i], 'level5stud' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5stud' + i].visible = false;
        }

        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level5bag' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level5bag' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5bag' + i].visible = false;
        }
        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level5glass' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level5glass' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5glass' + i].visible = false;
        }

        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level5acc' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level5acc' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level5acc' + i].visible = false;
        }



        leveltopmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        leveltopmark.visible = false
        levelbottommark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelbottommark.visible = false
        levelovermark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelovermark.visible = false
        levelhatmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelhatmark.visible = false
        levelglassmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelglassmark.visible = false
        levelaccmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelaccmark.visible = false
        levelacc1mark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelacc1mark.visible = false
        levelacc2mark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelacc2mark.visible = false
        levelacc3mark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelacc3mark.visible = false
        levelacc4mark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelacc4mark.visible = false

        levelhairmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelhairmark.visible = false
        levelchainmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelchainmark.visible = false
        levelstudmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelstudmark.visible = false
        levelstockmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelstockmark.visible = false
        levelbagmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelbagmark.visible = false


        var cdaxrr = [, 518, 597, 681, 521, 602, 679, 520, 597, 676, 561, 647]
        var cdayrr = [, 118, 111, 110, 195, 197, 200, 283, 275, 283, 361, 363]
        for (i = 11; i >= 1; i--) {
            game['level5cat' + i] = this.add.sprite(cdaxrr[i], cdayrr[i], 'level1cat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
            game['level5cat' + i].x += parseFloat(game['level5cat' + i].width / 2)
            game['level5cat' + i].y += parseFloat(game['level5cat' + i].height / 2)
        }

        rarrow = this.add.sprite(530.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        rarrow.setScale(-0.9, 0.9)
        larrow = this.add.sprite(750.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        larrow.setScale(0.9, 0.9)
        rarrow.visible = false
        larrow.visible = false
        level5dots.visible = false

        //        game['level5cat' + 1].setFrame(1)
        fillbackground = game.scene.scenes[pageNo].add.image(0, 0, 'settingbackground').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        fillbackground.visible = false
        //        jiminhand
        jiminbhair = this.add.sprite(44, 67, 'jiminbhair').setOrigin(0, 0)
        jiminbacc = this.add.sprite(80, 21, 'jiminbacc').setOrigin(0, 0)


        jiminbody = this.add.sprite(35, 163, 'jiminbody').setOrigin(0, 0)
        jiminhead = this.add.sprite(90, 69, 'jiminhead').setOrigin(0, 0)
        jiminebrow = this.add.sprite(101, 113, 'jiminebrow').setOrigin(0, 0)
        jimineyetop = this.add.sprite(105, 121, 'jimineyetop').setOrigin(0, 0)

        jimineye = this.add.sprite(117, 137, 'jimineye').setOrigin(0, 0)
        jiminlips = this.add.sprite(123, 157, 'jiminlips').setOrigin(0, 0)
        jimineblink = this.add.sprite(98, 125, 'jimineblink').setOrigin(0, 0)
        jimintop = this.add.sprite(69, 184, 'jimintop').setOrigin(0, 0)
        jiminbottom = this.add.sprite(30, 296, 'jiminbottom').setOrigin(0, 0)
        jiminover = this.add.sprite(63, 180, 'jiminover').setOrigin(0, 0)
        jiminhandover = this.add.sprite(71, 266, 'jiminhandover').setOrigin(0, 0)
        jiminhandtop = this.add.sprite(86, 282, 'jiminhandtop').setOrigin(0, 0)
        jiminhand = this.add.sprite(73, 271, 'jiminhand').setOrigin(0, 0)
        jiminhair = this.add.sprite(39, 22, 'jiminhair').setOrigin(0, 0)
        jiminchain = this.add.sprite(95, 184, 'jiminchain').setOrigin(0, 0)
        jiminstud = this.add.sprite(83, 131, 'jiminstud').setOrigin(0, 0)
        jiminglass = this.add.sprite(93, 114, 'jiminglass').setOrigin(0, 0)
        jiminstock = this.add.sprite(39, 392, 'jiminstock').setOrigin(0, 0)
        jiminbag = this.add.sprite(55, 417, 'jiminbag').setOrigin(0, 0)
        jiminacc = this.add.sprite(70, 60, 'jiminacc').setOrigin(0, 0)
        jiminhacc = this.add.sprite(70, 60, 'jiminacc').setOrigin(0, 0)
        jiminmacc = this.add.sprite(70, 60, 'jiminacc').setOrigin(0, 0)
        jiminheadacc = this.add.sprite(71, 31, 'jiminheadacc').setOrigin(0, 0)


        jiminbottomshade = this.add.sprite(40, 297, 'jiminbottomshade').setOrigin(0, 0)
        jimintopshade = this.add.sprite(69, 191, 'jimintopshade').setOrigin(0, 0)
        jiminovershade = this.add.sprite(89, 193, 'jiminovershade').setOrigin(0, 0)


        jiminhairshade = this.add.sprite(94, 81, 'jiminhairshade').setOrigin(0, 0)




        level5grp = this.add.container()
        level5grp.add(jiminbacc)
        level5grp.add(jiminbhair)
        level5grp.add(jiminbody)
        level5grp.add(jiminhead)
        level5grp.add(jimineye)
        level5grp.add(jimineyetop)
        level5grp.add(jiminlips)
        level5grp.add(jiminebrow)
        level5grp.add(jimineblink)
        level5grp.add(jiminbottomshade)
        level5grp.add(jimintopshade)
        level5grp.add(jiminovershade)
        level5grp.add(jiminhairshade)
        level5grp.add(jiminstock)
        level5grp.add(jiminbottom)
        level5grp.add(jimintop)
        level5grp.add(jiminover)

        level5grp.add(jiminmacc)
        level5grp.add(jiminacc)
        level5grp.add(jiminhand)
        level5grp.add(jiminhandtop)
        level5grp.add(jiminhandover)
        level5grp.add(jiminchain)
        level5grp.add(jiminhair)
        level5grp.add(jiminbag)
        level5grp.add(jiminstud)
        level5grp.add(jiminglass)
        level5grp.add(jiminheadacc)

        level5grp.add(jiminhacc)





        jiminbhair.setFrame(darr5[1])
        jiminhair.setFrame(darr5[1])
        jiminhairshade.setFrame(darr5[1])
        jiminover.setFrame(darr5[7])
        jiminhandover.setFrame(darr5[7])
        jiminovershade.setFrame(darr5[7])
        jimintop.setFrame(darr5[0])
        jiminhandtop.setFrame(darr5[0])
        jimintopshade.setFrame(darr5[0])
        jiminbottom.setFrame(darr5[6])
        jiminbottomshade.setFrame(darr5[6])
        jiminchain.setFrame(darr5[2])
        jiminstud.setFrame(darr5[3])
        jiminstock.setFrame(darr5[8])
        jiminacc.setFrame(darr5[4])
        jiminhacc.setFrame(darr5[11])
        jiminmacc.setFrame(darr5[12])
        jiminbacc.setFrame(darr5[10])
        jiminheadacc.setFrame(darr5[10])
        jiminglass.setFrame(darr5[9])
        jiminbag.setFrame(darr5[5])



        if (darr5[7] > 0) {
            jiminhandtop.setFrame(darr5[0] + 13)
            jimintop.setFrame(darr5[0] + 13)
        } else {
            jiminhandtop.setFrame(darr5[0])
            jimintop.setFrame(darr5[0])

        }
        if (darr5[10] == 7 || darr5[10] == 8) {
            jiminhair.setFrame(darr5[1] + 9)
        } else {
            jiminhair.setFrame(darr5[1])
        }

        if (darr5[10] == 8 && darr5[11] > 0) {
            darr5[10] = 0
            jiminheadacc.setFrame(0)
            jiminbacc.setFrame(0)
            jiminhair.setFrame(darr5[1])
        } else {
            jiminheadacc.setFrame(darr5[10])
            jiminbacc.setFrame(darr5[10])
        }
        if (darr5[5] > 0) {
            jiminhand.setFrame(1)
        } else {
            jiminhand.setFrame(0)
        }

        if (darr5[12] == 6 && darr5[5] > 0) {
            jiminbag.setFrame(0)
            jiminhand.setFrame(0)
            darr5[5] = 0
        } else {
            jiminbag.setFrame(darr5[5])

        }
        if (darr5[12] == 6 && darr5[5] > 0) {
            jiminmacc.setFrame(0)
            darr5[12] = 0
        } else {
            jiminmacc.setFrame(darr5[12])

        }




        level5grp.x = -800
        cupboardgroup = this.add.container()
        cupboardgroup.add(level5panel)
        cupboardgroup.add(level5dots)
        cupboardgroup.add(level5dots1)
        cupboardgroup.add(larrow)
        cupboardgroup.add(rarrow)

        for (i = 12; i >= 1; i--) {
            cupboardgroup.add(game['level5top' + i])
            cupboardgroup.add(game['level5bottom' + i])

        }
        for (i = 8; i >= 1; i--) {
            cupboardgroup.add(game['level5hat' + i])
            cupboardgroup.add(game['level5stock' + i])
            cupboardgroup.add(game['level5hair' + i])
            cupboardgroup.add(game['level5over' + i])
        }
        for (i = 6; i >= 1; i--) {

            cupboardgroup.add(game['level5bag' + i])
            cupboardgroup.add(game['level5acc' + i])
            cupboardgroup.add(game['level5glass' + i])
            cupboardgroup.add(game['level5chain' + i])
            cupboardgroup.add(game['level5stud' + i])

        }

        for (i = 11; i >= 1; i--) {
            cupboardgroup.add(game['level5cat' + i])

        }
        cupboardgroup.add(leveltopmark)
        cupboardgroup.add(levelbottommark)
        cupboardgroup.add(levelovermark)
        cupboardgroup.add(levelhatmark)
        cupboardgroup.add(levelglassmark)
        cupboardgroup.add(levelbagmark)
        cupboardgroup.add(levelstockmark)
        cupboardgroup.add(levelhairmark)
        cupboardgroup.add(levelchainmark)
        cupboardgroup.add(levelstudmark)
        cupboardgroup.add(levelaccmark)
        cupboardgroup.add(levelacc1mark)
        cupboardgroup.add(levelacc2mark)
        cupboardgroup.add(level5back)
        cupboardgroup.add(level5delete)
        cupboardgroup.add(level5camera)
        cupboardgroup.add(level5lable)




        rarrow.visible = false
        level5back.visible = false
        larrow.visible = false
        level5dots.visible = false
        level5dots.setFrame(0)
        level5dots1.visible = false
        level5dots1.setFrame(0)
        cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)


        this.time.addEvent({
            delay: 2000,
            callback: level5dressdollanimation1,
            callbackScope: this
        })

        function level5dressdollanimation1() {

            game.scene.scenes[pageNo].tweens.add({
                targets: level5grp,
                y: 1.003,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: level5grp,
                y: level5grp.y - 1.5,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            this.time.addEvent({
                delay: 3000,
                callback: level5dressdollanimation1,
                callbackScope: this
            })
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jimineye,
            x: 117,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: jimineyestart1,
            callbackScope: this
        });

        function jimineyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                x: 120,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: jimineyestart2,
                callbackScope: this
            });
        }

        function jimineyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                x: 117,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: jimineyestart3,
                callbackScope: this
            });
        }

        function jimineyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                x: 114,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: jimineyestart4,
                callbackScope: this
            });
        }

        function jimineyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                x: 117,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: jimineyestart1,
                callbackScope: this
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            x: rarrow.x + 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            x: larrow.x - 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });




        camerabg = this.add.image(0, 0, 'camerabg').setOrigin(0, 0)
        camerabg.x = safeArea.x - 300
        camerabg.alpha = 0
        dressgliter = this.add.sprite(180, 304.9, 'dressgliter').setOrigin(0.5, 0.5)
        anim = this.anims.create({
            key: 'dressgliter',
            frames: this.anims.generateFrameNumbers('dressgliter', {
                start: 0,
                end: 32
            }),
            frameRate: 30,
        });
        dressgliter.setBlendMode(Phaser.BlendModes.ADD);
        dollgliter = this.add.sprite(230, 72, 'dollgliter');
        anim = this.anims.create({
            key: 'dollgliter',
            frames: this.anims.generateFrameNumbers('dollgliter', {
                start: 0,
                end: 36
            }),
            frameRate: 30,
        });
        done2 = this.add.sprite(640, 540, 'done2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'done2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('done2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        done2.anims.load('done2')

        done2.visible = false
        level5grp.add(dressgliter)
        level5grp.add(dollgliter)
        cupboardgroup.add(done2)
        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;
        });

        this.load.spritesheet('vbhair', 'assets/level6/doll/bhair.png', {
            frameWidth: 298,
            frameHeight: 241
        });

        this.load.image('vbody', 'assets/level6/doll/body.png');
        this.load.image('vhead', 'assets/level6/doll/head.png');

        this.load.image('vebrow', 'assets/level6/doll/ebrow.png');
        this.load.image('veyetop', 'assets/level6/doll/eyetop.png');
        this.load.image('veye', 'assets/level6/doll/eye.png');
        this.load.image('vlips', 'assets/level6/doll/lips.png');

        this.load.spritesheet('veblink', 'assets/level6/doll/eblink.png', {
            frameWidth: 96,
            frameHeight: 43
        });

        this.load.spritesheet('vtop', 'assets/level6/doll/top.png', {
            frameWidth: 150,
            frameHeight: 158
        });
        this.load.spritesheet('vhtop', 'assets/level6/doll/htop.png', {
            frameWidth: 132,
            frameHeight: 258
        });
        this.load.spritesheet('vbhtop', 'assets/level6/doll/bhtop.png', {
            frameWidth: 69,
            frameHeight: 51
        });
        this.load.spritesheet('vbottom', 'assets/level6/doll/bottom.png', {
            frameWidth: 215,
            frameHeight: 434
        });
        this.load.spritesheet('vover', 'assets/level6/doll/over.png', {
            frameWidth: 192,
            frameHeight: 247
        });
        this.load.spritesheet('vhover', 'assets/level6/doll/hover.png', {
            frameWidth: 129,
            frameHeight: 254
        });
        this.load.spritesheet('vbhover', 'assets/level6/doll/bhover.png', {
            frameWidth: 73,
            frameHeight: 131
        });
        this.load.spritesheet('vhair', 'assets/level6/doll/hair.png', {
            frameWidth: 259,
            frameHeight: 292
        });
        this.load.spritesheet('vchain', 'assets/level6/doll/chain.png', {
            frameWidth: 65,
            frameHeight: 65
        });
        this.load.spritesheet('vstud', 'assets/level6/doll/stud.png', {
            frameWidth: 136,
            frameHeight: 76
        });


        this.load.spritesheet('vheadacc', 'assets/level6/doll/headacc.png', {
            frameWidth: 158,
            frameHeight: 124
        });
        this.load.spritesheet('vacc', 'assets/level6/doll/acc.png', {
            frameWidth: 219,
            frameHeight: 495
        });
        this.load.spritesheet('vbheadacc', 'assets/level6/doll/bhacc.png', {
            frameWidth: 164,
            frameHeight: 85
        });
        this.load.spritesheet('vglass', 'assets/level6/doll/glass.png', {
            frameWidth: 117,
            frameHeight: 72
        });
        this.load.spritesheet('vhand', 'assets/level6/doll/hand.png', {
            frameWidth: 145,
            frameHeight: 307
        });
        this.load.spritesheet('vstock', 'assets/level6/doll/stock.png', {
            frameWidth: 209,
            frameHeight: 390
        });
        this.load.spritesheet('vbottomshade', 'assets/level6/doll/bottomshade.png', {
            frameWidth: 195,
            frameHeight: 347
        });
        this.load.spritesheet('vtopshade', 'assets/level6/doll/topshade.png', {
            frameWidth: 167,
            frameHeight: 154
        });
        this.load.spritesheet('vhtopshade', 'assets/level6/doll/htopshade.png', {
            frameWidth: 94,
            frameHeight: 172
        });
        this.load.spritesheet('vovershade', 'assets/level6/doll/overshade.png', {
            frameWidth: 167,
            frameHeight: 240
        });
        this.load.spritesheet('vhovershade', 'assets/level6/doll/hovershade.png', {
            frameWidth: 76,
            frameHeight: 122
        });

        this.load.spritesheet('vbag', 'assets/level6/doll/bag.png', {
            frameWidth: 157,
            frameHeight: 173
        });



        this.load.start();
        level5background.x = safeArea.x - 300
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            level5background.x = safeArea.x - 300
            camerabg.x = safeArea.x - 300


            if (!cupboardstart) {
                cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)
            } else {
                cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            }
            if (!startgame9) {
                level5grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 40
            } else {
                level5grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 240
            }
            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25
        })
        resize()
    },
    update: function () {
        resize()
    },
});

function level5start() {
    activecat()


    setTimeout(dressdollgrpstartani, 100)

    function dressdollgrpstartani() {
        playsoundeffects('dollin');
        game.scene.scenes[pageNo].tweens.add({
            targets: level5grp,
            x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 40,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: level5dressclickstart1,
            callbackScope: this
        });
    }

    function level5dressclickstart1() {
        level5grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 40
        cupboardstart = true
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            scaleX: -1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            scaleX: 1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
            onComplete: level5topclickstart1,
            callbackScope: this
        });
    }

    function activeglow() {
        if (darr5[0] > 0) {
            leveltopmark.x = game['level5top' + darr5[0]].x
            leveltopmark.y = game['level5top' + darr5[0]].y
        }

        if (darr5[1] > 0) {
            levelhairmark.x = game['level5hair' + darr5[1]].x
            levelhairmark.y = game['level5hair' + darr5[1]].y
        }

        if (darr5[2] > 0) {
            levelchainmark.x = game['level5chain' + darr5[2]].x
            levelchainmark.y = game['level5chain' + darr5[2]].y
        }
        if (darr5[3] > 0) {
            levelstudmark.x = game['level5stud' + darr5[3]].x
            levelstudmark.y = game['level5stud' + darr5[3]].y
        }
        if (darr5[5] > 0) {
            levelbagmark.x = game['level5bag' + darr5[5]].x
            levelbagmark.y = game['level5bag' + darr5[5]].y
        }
        if (darr5[4] > 0) {
            levelaccmark.x = game['level5acc' + darr5[4]].x
            levelaccmark.y = game['level5acc' + darr5[4]].y
        }
        if (darr5[11] > 0) {
            levelacc1mark.x = game['level5acc' + darr5[11]].x
            levelacc1mark.y = game['level5acc' + darr5[11]].y
        }
        if (darr5[12] > 0) {
            levelacc2mark.x = game['level5acc' + darr5[12]].x
            levelacc2mark.y = game['level5acc' + darr5[12]].y
        }

        if (darr5[6] > 0) {
            levelbottommark.x = game['level5bottom' + darr5[6]].x
            levelbottommark.y = game['level5bottom' + darr5[6]].y
        }
        if (darr5[7] > 0) {
            levelovermark.x = game['level5over' + darr5[7]].x
            levelovermark.y = game['level5over' + darr5[7]].y
        }

        if (darr5[8] > 0) {
            levelstockmark.x = game['level5stock' + darr5[8]].x
            levelstockmark.y = game['level5stock' + darr5[8]].y
        }
        if (darr5[9] > 0) {
            levelglassmark.x = game['level5glass' + darr5[9]].x
            levelglassmark.y = game['level5glass' + darr5[9]].y
        }
        if (darr5[10] > 0) {
            levelhatmark.x = game['level5hat' + darr5[10]].x
            levelhatmark.y = game['level5hat' + darr5[10]].y
        }
    }

    function activecat() {
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        for (i = 12; i >= 1; i--) {
            game['level5top' + i].alpha = 1
            game['level5bottom' + i].alpha = 1

        }
        for (i = 8; i >= 1; i--) {
            game['level5hair' + i].alpha = 1
            game['level5hat' + i].alpha = 1
            game['level5stock' + i].alpha = 1
            game['level5over' + i].alpha = 1


        }
        for (i = 6; i >= 1; i--) {
            game['level5bag' + i].alpha = 1

            game['level5chain' + i].alpha = 1
            game['level5stud' + i].alpha = 1
            game['level5glass' + i].alpha = 1
            game['level5acc' + i].alpha = 1
        }

        for (i = 1; i <= 11; i++) {
            game['level5cat' + i].setFrame(0)
        }



        if (darr5[0] > 0) {
            game['level5top' + darr5[0]].alpha = 0.5
            game['level5cat' + 1].setFrame(1)
            if (game['level5top' + 1].visible && darr5[0] < 7 && darr5[0] != 0) {
                leveltopmark.alpha = 1
            } else if (game['level5top' + 7].visible && darr5[0] > 6 && darr5[0] != 0) {
                leveltopmark.alpha = 1
            } else {
                leveltopmark.alpha = 0
            }

        }


        if (darr5[6] > 0) {
            game['level5bottom' + darr5[6]].alpha = 0.5
            game['level5cat' + 2].setFrame(1)
            if (game['level5bottom' + 1].visible && darr5[6] < 7 && darr5[6] != 0) {
                levelbottommark.alpha = 1
            } else if (game['level5bottom' + 7].visible && darr5[6] > 6 && darr5[6] != 0) {
                levelbottommark.alpha = 1
            } else {
                levelbottommark.alpha = 0
            }

        }

        if (darr5[1] > 0) {
            game['level5hair' + darr5[1]].alpha = 0.5
            game['level5cat' + 5].setFrame(1)
            if (game['level5hair' + 1].visible && darr5[1] < 5 && darr5[1] != 0) {
                levelhairmark.alpha = 1
            } else if (game['level5hair' + 7].visible && darr5[1] > 4 && darr5[1] != 0) {
                levelhairmark.alpha = 1
            } else {
                levelhairmark.alpha = 0
            }

        }


        if (darr5[10] > 0) {
            game['level5hat' + darr5[10]].alpha = 0.5
            game['level5cat' + 8].setFrame(1)
            if (game['level5hat' + 1].visible && darr5[10] < 5 && darr5[10] != 0) {
                levelhatmark.alpha = 1
            } else if (game['level5hat' + 7].visible && darr5[10] > 4 && darr5[10] != 0) {
                levelhatmark.alpha = 1
            } else {
                levelhatmark.alpha = 0
            }

        }



        if (darr5[9] > 0) {
            game['level5glass' + darr5[9]].alpha = 0.5
            game['level5cat' + 3].setFrame(1)
            if (game['level5glass' + 1].visible && darr5[9] < 5 && darr5[9] != 0) {
                levelglassmark.alpha = 1
            } else if (game['level5glass' + 5].visible && darr5[9] > 4 && darr5[9] != 0) {
                levelglassmark.alpha = 1
            } else {
                levelglassmark.alpha = 0
            }

        }
        if (darr5[7] > 0) {
            game['level5over' + darr5[7]].alpha = 0.5
            game['level5cat' + 4].setFrame(1)
            if (game['level5over' + 1].visible && darr5[7] < 5 && darr5[7] != 0) {
                levelovermark.alpha = 1
            } else if (game['level5over' + 5].visible && darr5[7] > 4 && darr5[7] != 0) {
                levelovermark.alpha = 1
            } else {
                levelovermark.alpha = 0
            }
        }

        if (darr5[4] > 0) {
            game['level5acc' + darr5[4]].alpha = 0.5
            game['level5cat' + 9].setFrame(1)
            if (game['level5acc' + 1].visible && darr5[4] < 7 && darr5[4] != 0) {
                levelaccmark.alpha = 1
            } else {
                levelaccmark.alpha = 0
            }

        }

        if (darr5[11] > 0) {
            game['level5acc' + darr5[11]].alpha = 0.5
            game['level5cat' + 9].setFrame(1)
            if (game['level5acc' + 1].visible && darr5[11] < 7 && darr5[11] != 0) {
                levelacc1mark.alpha = 1
            } else {
                levelacc1mark.alpha = 0
            }

        }

        if (darr5[12] > 0) {
            game['level5acc' + darr5[12]].alpha = 0.5
            game['level5cat' + 9].setFrame(1)
            if (game['level5acc' + 1].visible && darr5[12] < 7 && darr5[12] != 0) {
                levelacc2mark.alpha = 1
            } else {
                levelacc2mark.alpha = 0
            }

        }


        if (darr5[8] > 0) {
            game['level5stock' + darr5[8]].alpha = 0.5
            game['level5cat' + 7].setFrame(1)
            if (game['level5stock' + 1].visible && darr5[8] < 5 && darr5[8] != 0) {
                levelstockmark.alpha = 1
            } else if (game['level5stock' + 7].visible && darr5[8] > 4 && darr5[8] != 0) {
                levelstockmark.alpha = 1
            } else {
                levelstockmark.alpha = 0
            }

        }


        if (darr5[5] > 0) {
            game['level5bag' + darr5[5]].alpha = 0.5
            game['level5cat' + 6].setFrame(1)
            if (game['level5bag' + 1].visible && darr5[5] < 5 && darr5[5] != 0) {
                levelbagmark.alpha = 1
            } else if (game['level5bag' + 5].visible && darr5[5] > 4 && darr5[5] != 0) {
                levelbagmark.alpha = 1
            } else {
                levelbagmark.alpha = 0
            }

        }

        if (darr5[2] > 0) {
            game['level5chain' + darr5[2]].alpha = 0.5
            game['level5cat' + 10].setFrame(1)
            if (game['level5chain' + 1].visible && darr5[2] < 7 && darr5[2] != 0) {
                levelchainmark.alpha = 1
            } else {
                levelchainmark.alpha = 0
            }

        }
        if (darr5[3] > 0) {
            game['level5stud' + darr5[3]].alpha = 0.5
            game['level5cat' + 11].setFrame(1)
            if (game['level5stud' + 1].visible && darr5[3] < 7 && darr5[3] != 0) {
                levelstudmark.alpha = 1
            } else {
                levelstudmark.alpha = 0
            }

        }



    }



    function level5topclickstart1() {
        level5grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 40
        cupboardstart = true

        cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
            onComplete: level5topclickstart,
            callbackScope: this
        });
    }

    function level5topclickstart() {


        for (i = 12; i >= 1; i--) {
            game['level5top' + i].on('pointerover', etopOverFun)
            game['level5top' + i].on('pointerout', etopOutFun)
            game['level5top' + i].on('pointerdown', etopFun1)
            game['level5top' + i].on('pointerup', etopupFun)
        }

        function etopOverFun(ev) {
            this.setScale(1.05)
            if (darr5[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }

        }

        function etopOutFun(ev) {
            this.setScale(1)
            if (darr5[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun(ev) {
            this.setScale(1.05)
            if (darr5[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }
        }

        function etopFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr5[0] == parseInt(sno)) {
                jimintop.setFrame(0)
                jiminhandtop.setFrame(0)
                jimintopshade.setFrame(0)
                darr5[0] = 0
            } else {
                darr5[0] = parseInt(sno)
                jimintop.setFrame(parseInt(sno))
                jimintopshade.setFrame(parseInt(sno))
            }
            if (darr5[7] > 0) {
                jiminhandtop.setFrame(darr5[0] + 13)
                jimintop.setFrame(darr5[0] + 13)
            } else {
                jiminhandtop.setFrame(darr5[0])
                jimintop.setFrame(darr5[0])

            }

            btnvisFun()
            activecat()
            activeglow()
        }


        for (i = 8; i >= 1; i--) {
            game['level5hair' + i].on('pointerover', ehairOverFun)
            game['level5hair' + i].on('pointerout', ehairOutFun)
            game['level5hair' + i].on('pointerdown', hairFun)
            game['level5hair' + i].on('pointerup', etopupFun1)
        }

        function ehairOverFun(ev) {
            this.setScale(1.05)
            if (darr5[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function ehairOutFun(ev) {
            this.setScale(1)
            if (darr5[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun1(ev) {
            this.setScale(1.05)
            if (darr5[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function hairFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr5[1] == parseInt(sno)) {
                jiminhair.setFrame(0)
                jiminbhair.setFrame(0)
                jiminhairshade.setFrame(0)
                darr5[1] = 0
            } else {
                darr5[1] = parseInt(sno)
                jiminhair.setFrame(parseInt(sno))
                jiminbhair.setFrame(parseInt(sno))
                jiminhairshade.setFrame(parseInt(sno))

            }

            if (darr5[10] == 7 || darr5[10] == 8) {
                jiminhair.setFrame(darr5[1] + 9)
            } else {
                jiminhair.setFrame(darr5[1])
            }

            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level5chain' + i].on('pointerover', echainOverFun)
            game['level5chain' + i].on('pointerout', echainOutFun)
            game['level5chain' + i].on('pointerup', etopupFun2)
            game['level5chain' + i].on('pointerdown', chainFun)
        }

        function echainOverFun(ev) {
            this.setScale(1.05)
            if (darr5[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function echainOutFun(ev) {
            this.setScale(1)
            if (darr5[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun2(ev) {
            this.setScale(1.05)
            if (darr5[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function chainFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart3 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)

            if (darr5[2] == parseInt(sno)) {
                jiminchain.setFrame(0)
                darr5[2] = 0
            } else {
                darr5[2] = parseInt(sno)
                jiminchain.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()

        }
        for (i = 6; i >= 1; i--) {
            game['level5stud' + i].on('pointerover', estudOverFun)
            game['level5stud' + i].on('pointerout', estudOutFun)
            game['level5stud' + i].on('pointerup', etopupFun3)
            game['level5stud' + i].on('pointerdown', studFun)
        }

        function estudOverFun(ev) {
            this.setScale(1.05)
            if (darr5[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function estudOutFun(ev) {
            this.setScale(1)
            if (darr5[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun3(ev) {
            this.setScale(1.05)
            if (darr5[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function studFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr5[3] == parseInt(sno)) {
                jiminstud.setFrame(0)
                darr5[3] = 0
            } else {
                darr5[3] = parseInt(sno)
                jiminstud.setFrame(parseInt(sno))
            }
            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 1; i >= 1; i--) {
            game['level5acc' + i].on('pointerover', ebagOverFun)
            game['level5acc' + i].on('pointerout', ebagOutFun)
            game['level5acc' + i].on('pointerup', etopupFun4)
            game['level5acc' + i].on('pointerdown', accFun)
        }
        for (i = 5; i >= 3; i--) {
            game['level5acc' + i].on('pointerover', ebagOverFun)
            game['level5acc' + i].on('pointerout', ebagOutFun)
            game['level5acc' + i].on('pointerup', etopupFun4)
            game['level5acc' + i].on('pointerdown', accFun)
        }


        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr5[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }
            if (darr5[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1.05)
            }
            if (darr5[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1.05)
            }
        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr5[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1)
            }
            if (darr5[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1)
            }
            if (darr5[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun4(ev) {
            this.setScale(1.05)
            if (darr5[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }
            if (darr5[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1.05)
            }
            if (darr5[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1.05)
            }

        }

        function accFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr5[4] == parseInt(sno)) {
                jiminacc.setFrame(0)
                darr5[4] = 0
            } else {
                darr5[4] = parseInt(sno)
                jiminacc.setFrame(parseInt(sno))
            }



            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 2; i >= 2; i--) {
            game['level5acc' + i].on('pointerover', ebagOverFun)
            game['level5acc' + i].on('pointerout', ebagOutFun)
            game['level5acc' + i].on('pointerup', etopupFun4)
            game['level5acc' + i].on('pointerdown', accFun1)
        }

        function accFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr5[11] == parseInt(sno)) {
                jiminhacc.setFrame(0)
                darr5[11] = 0
            } else {
                darr5[11] = parseInt(sno)
                jiminhacc.setFrame(parseInt(sno))
            }



            if (darr5[10] == 8 && darr5[11] > 0) {
                darr5[10] = 0
                jiminheadacc.setFrame(0)
                jiminbacc.setFrame(0)
                jiminhair.setFrame(darr5[1])
            } else {
                jiminheadacc.setFrame(darr5[10])
                jiminbacc.setFrame(darr5[10])
            }


            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 6; i >= 6; i--) {
            game['level5acc' + i].on('pointerover', ebagOverFun)
            game['level5acc' + i].on('pointerout', ebagOutFun)
            game['level5acc' + i].on('pointerup', etopupFun4)
            game['level5acc' + i].on('pointerdown', accFun2)
        }

        function accFun2(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr5[12] == parseInt(sno)) {
                jiminmacc.setFrame(0)
                darr5[12] = 0
            } else {
                darr5[12] = parseInt(sno)
                jiminmacc.setFrame(parseInt(sno))
            }

            if (darr5[12] == 6 && darr5[5] > 0) {
                jiminbag.setFrame(0)
                jiminhand.setFrame(0)
                darr5[5] = 0
            } else {
                jiminbag.setFrame(darr5[5])

            }

            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level5bag' + i].on('pointerover', ebagOverFun)
            game['level5bag' + i].on('pointerout', ebagOutFun)
            game['level5bag' + i].on('pointerup', etopupFun5)
            game['level5bag' + i].on('pointerdown', bagFun)
        }

        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr5[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr5[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun5(ev) {
            this.setScale(1.05)
            if (darr5[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function bagFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr5[5] == parseInt(sno)) {
                jiminbag.setFrame(0)
                darr5[5] = 0
            } else {
                darr5[5] = parseInt(sno)
                jiminbag.setFrame(parseInt(sno))
            }

            if (darr5[5] > 0) {
                jiminhand.setFrame(1)
            } else {
                jiminhand.setFrame(0)
            }

            if ((darr5[4] == 1 || darr5[4] == 4 || darr5[4] == 5 || darr5[4] == 6) && darr5[5] > 0) {

            } else {
                jiminacc.setFrame(darr5[4])

            }

            if (darr5[12] == 6 && darr5[5] > 0) {
                jiminmacc.setFrame(0)
                darr5[12] = 0
            } else {
                jiminmacc.setFrame(darr5[12])

            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 12; i >= 1; i--) {
            game['level5bottom' + i].on('pointerover', ebottomOverFun)
            game['level5bottom' + i].on('pointerout', ebottomOutFun)
            game['level5bottom' + i].on('pointerdown', bottomFun)
            game['level5bottom' + i].on('pointerup', etopupFun6)
        }

        function ebottomOverFun(ev) {
            this.setScale(1.05)
            if (darr5[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function ebottomOutFun(ev) {
            this.setScale(1)
            if (darr5[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun6(ev) {
            this.setScale(1.05)
            if (darr5[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function bottomFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(12)
            if (darr5[6] == parseInt(sno)) {
                jiminbottom.setFrame(0)
                jiminbottomshade.setFrame(0)
                darr5[6] = 0
            } else {
                darr5[6] = parseInt(sno)
                jiminbottom.setFrame(parseInt(sno))
                jiminbottomshade.setFrame(parseInt(sno))
            }


            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level5over' + i].on('pointerover', eoverOverFun)
            game['level5over' + i].on('pointerout', eoverOutFun)
            game['level5over' + i].on('pointerdown', overFun)
            game['level5over' + i].on('pointerup', etopupFun7)
        }

        function eoverOverFun(ev) {
            this.setScale(1.05)
            if (darr5[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function eoverOutFun(ev) {
            this.setScale(1)
            if (darr5[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun7(ev) {
            this.setScale(1.05)
            if (darr5[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function overFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr5[7] == parseInt(sno)) {
                jiminover.setFrame(0)
                jiminhandover.setFrame(0)
                jiminovershade.setFrame(0)
                darr5[7] = 0
            } else {
                darr5[7] = parseInt(sno)
                jiminover.setFrame(parseInt(sno))
                jiminhandover.setFrame(parseInt(sno))
                jiminovershade.setFrame(parseInt(sno))
            }

            if (darr5[7] > 0) {
                jiminhandtop.setFrame(darr5[0] + 13)
                jimintop.setFrame(darr5[0] + 13)
            } else {
                jiminhandtop.setFrame(darr5[0])
                jimintop.setFrame(darr5[0])

            }



            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level5stock' + i].on('pointerover', escarfOverFun)
            game['level5stock' + i].on('pointerout', escarfOutFun)
            game['level5stock' + i].on('pointerdown', scarfFun)
            game['level5stock' + i].on('pointerup', etopupFun8)
        }

        function escarfOverFun(ev) {
            this.setScale(1.05)
            if (darr5[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }

        }

        function escarfOutFun(ev) {
            this.setScale(1)
            if (darr5[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun8(ev) {
            this.setScale(1.05)
            if (darr5[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }
        }

        function scarfFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr5[8] == parseInt(sno)) {
                jiminstock.setFrame(0)
                darr5[8] = 0
            } else {
                darr5[8] = parseInt(sno)
                jiminstock.setFrame(parseInt(sno))

            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level5glass' + i].on('pointerover', eglassOverFun)
            game['level5glass' + i].on('pointerout', eglassOutFun)
            game['level5glass' + i].on('pointerdown', level5glassFun)
            game['level5glass' + i].on('pointerup', etopupFun10)
        }

        function eglassOverFun(ev) {
            this.setScale(1.05)
            if (darr5[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function eglassOutFun(ev) {
            this.setScale(1)
            if (darr5[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun10(ev) {
            this.setScale(1.05)
            if (darr5[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }
        }

        function level5glassFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr5[9] == parseInt(sno)) {
                jiminglass.setFrame(0)

                darr5[9] = 0
            } else {
                darr5[9] = parseInt(sno)
                jiminglass.setFrame(parseInt(sno))

            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 1; i <= 8; i++) {
            game['level5hat' + i].on('pointerover', ehatOverFun)
            game['level5hat' + i].on('pointerout', ehatOutFun)
            game['level5hat' + i].on('pointerdown', level5hatFun)
            game['level5hat' + i].on('pointerup', etopupFun11)
        }

        function ehatOverFun(ev) {
            this.setScale(1.05)
            if (darr5[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function ehatOutFun(ev) {
            this.setScale(1)
            if (darr5[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun11(ev) {
            this.setScale(1.05)
            if (darr5[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function level5hatFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr5[10] == parseInt(sno)) {
                jiminheadacc.setFrame(0)
                jiminbacc.setFrame(0)

                darr5[10] = 0
            } else {
                darr5[10] = parseInt(sno)
                jiminheadacc.setFrame(parseInt(sno))
                jiminbacc.setFrame(parseInt(sno))


            }

            if (darr5[10] == 7 || darr5[10] == 8) {
                jiminhair.setFrame(darr5[1] + 9)
            } else {
                jiminhair.setFrame(darr5[1])
            }

            if (darr5[10] == 8 && darr5[11] > 0) {
                darr5[11] = 0
                jiminhacc.setFrame(0)
            } else {
                jiminhacc.setFrame(darr5[11])

            }

            btnvisFun()
            activecat()
            activeglow()
        }



        function btnvisFun() {

            if (btnstart1 && done2.visible == false) {
                done2.visible = true
                done2.setScale(0)
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    scaleX: 1,
                    scaleY: 1,
                    ease: 'Linear',
                    duration: 500,
                });
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    angle: -360,
                    ease: 'Linear',
                    duration: 500,
                });

            }
        }

    }

    larrow.on('pointerdown', larrowdownstart)

    function larrowdownstart() {
        playsoundeffects('clickss')
        if (game['level5top' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level5top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level5top' + i].visible = true
            }

            if (darr5[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr5[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level5top' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level5top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level5top' + i].visible = true
            }
            if (darr5[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr5[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level5bottom' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level5bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level5bottom' + i].visible = true
            }
            if (darr5[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr5[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level5bottom' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level5bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level5bottom' + i].visible = true
            }
            if (darr5[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr5[6] != 0) {
                levelbottommark.alpha = 1
            }
        }

        if (game['level5hair' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level5hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level5hair' + i].visible = true
            }

            if (darr5[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr5[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level5hair' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level5hair' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level5hair' + i].visible = true
            }
            if (darr5[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr5[1] != 0) {
                levelhairmark.alpha = 1
            }
        }



        if (game['level5over' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level5over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level5over' + i].visible = true
            }
            if (darr4[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr4[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level5over' + 5].visible) {
            level5dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level5over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level5over' + i].visible = false
            }

            if (darr4[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr4[7] != 0) {
                levelovermark.alpha = 1
            }
        }





        if (game['level5stock' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level5stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level5stock' + i].visible = true
            }

            if (darr5[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr5[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level5stock' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level5stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level5stock' + i].visible = true
            }
            if (darr5[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr5[8] != 0) {
                levelstockmark.alpha = 1
            }
        }





        if (game['level5hat' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level5hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level5hat' + i].visible = true
            }
            if (darr5[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr5[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level5hat' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level5hat' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level5hat' + i].visible = true
            }

            if (darr5[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr5[10] != 0) {
                levelhatmark.alpha = 1
            }
        }


    }
    rarrow.on('pointerdown', rarrowdownstart)

    function rarrowdownstart() {
        playsoundeffects('clickss')
        if (game['level5top' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level5top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level5top' + i].visible = true
            }

            if (darr5[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr5[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level5top' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level5top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level5top' + i].visible = true
            }
            if (darr5[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr5[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level5bottom' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level5bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level5bottom' + i].visible = true
            }
            if (darr5[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr5[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level5bottom' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level5bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level5bottom' + i].visible = true
            }
            if (darr5[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr5[6] != 0) {
                levelbottommark.alpha = 1
            }
        }

        if (game['level5hair' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level5hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level5hair' + i].visible = true
            }

            if (darr5[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr5[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level5hair' + 5].visible) {
            level5dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level5hair' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level5hair' + i].visible = true
            }
            if (darr5[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr5[1] != 0) {
                levelhairmark.alpha = 1
            }
        }


        if (game['level5over' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level5over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level5over' + i].visible = true
            }
            if (darr4[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr4[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level5over' + 5].visible) {
            level5dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level5over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level5over' + i].visible = false
            }

            if (darr4[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr4[7] != 0) {
                levelovermark.alpha = 1
            }
        }





        if (game['level5stock' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level5stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level5stock' + i].visible = true
            }

            if (darr5[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr5[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level5stock' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level5stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level5stock' + i].visible = true
            }
            if (darr5[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr5[8] != 0) {
                levelstockmark.alpha = 1
            }
        }






        if (game['level5hat' + 1].visible) {
            level5dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level5hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level5hat' + i].visible = true
            }
            if (darr5[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr5[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level5hat' + 7].visible) {
            level5dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level5hat' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level5hat' + i].visible = true
            }

            if (darr5[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr5[10] != 0) {
                levelhatmark.alpha = 1
            }
        }


    }


    level5back.on('pointerdown', level5backstart)

    function level5backstart() {
        level5lable.setFrame(0)
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        playsoundeffects('clickss')

        rarrow.visible = false
        level5back.visible = false
        larrow.visible = false
        level5dots.visible = false
        level5dots.setFrame(0)
        level5dots1.visible = false
        level5dots1.setFrame(0)
        for (i = 11; i >= 1; i--) {
            game['level5cat' + i].setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
        }
        for (i = 11; i >= 1; i--) {
            game['level5cat' + i].visible = true
        }

        for (i = 12; i >= 1; i--) {
            game['level5top' + i].visible = false
            game['level5bottom' + i].visible = false

        }
        for (i = 8; i >= 1; i--) {
            game['level5hair' + i].visible = false
            game['level5hat' + i].visible = false
            game['level5stock' + i].visible = false
            game['level5over' + i].visible = false
        }
        for (i = 6; i >= 1; i--) {
            game['level5glass' + i].visible = false
            game['level5acc' + i].visible = false
            game['level5chain' + i].visible = false
            game['level5stud' + i].visible = false
            game['level5bag' + i].visible = false

        }
        activecat()
        activeglow()
    }

    level5camera.on('pointerdown', cameradownstart)

    function cameradownstart() {
        playsoundeffects('clickss')


        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level5grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) + 240,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: cameradown1,
            callbackScope: this
        });


    }

    function cameradown1() {

        clickmute.visible = false
        soundmute.visible = false


        cupboardgroup.visible = false
        done2.visible = false
        level5back.visible = false
        level5delete.visible = false
        level5camera.visible = false



        game.scene.scenes[pageNo].tweens.add({
            targets: camerabg,
            alpha: 1,
            ease: 'Linear',
            duration: 50,
            repeat: 2,
            yoyo: true
        });
        setTimeout(hideAction, 500)

        function hideAction() {

            clickmute.visible = true
            soundmute.visible = true

            cupboardgroup.visible = true
            if (btnstart1) {
                done2.visible = true
            }
            level5back.visible = true
            level5delete.visible = true
            level5camera.visible = true
            setTimeout(cameradown2, 500)
        }
        var canvas;

        function exportCanvasAsPNG(id, fileName, dataUrl) {
            var canvasElement = document.getElementById(id);
            var MIME_TYPE = "image/png";
            var imgURL = dataUrl;
            var dlLink = document.createElement('a');
            dlLink.download = fileName;
            dlLink.href = imgURL;
            dlLink.dataset.downloadurl = [MIME_TYPE, dlLink.download, dlLink.href].join(':');
            document.body.appendChild(dlLink);
            dlLink.click();
            document.body.removeChild(dlLink);
        }
        game.renderer.snapshot(function (image) {
            var imgSrcs;
            imgSrcs = image.src
            exportCanvasAsPNG(canvas, 'monster-girls-back-to-school', imgSrcs);
        });
    }

    function cameradown2() {
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level5grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) + 40,
            ease: 'Back.easeOut',
            duration: 700,

        });
    }
    level5delete.on('pointerdown', level5deletestart)

    function level5deletestart() {
        playsoundeffects('clickss')


        jiminbottom.setFrame(0)
        jiminbottomshade.setFrame(0)
        jimintop.setFrame(0)
        jiminhandtop.setFrame(0)
        jimintopshade.setFrame(0)
        jiminhair.setFrame(0)
        jiminbhair.setFrame(0)
        jiminhairshade.setFrame(0)
        jiminchain.setFrame(0)
        jiminstud.setFrame(0)
        jiminacc.setFrame(0)
        jiminhacc.setFrame(0)
        jiminmacc.setFrame(0)
        jiminbag.setFrame(0)
        jiminover.setFrame(0)
        jiminhandover.setFrame(0)
        jiminovershade.setFrame(0)
        jiminstock.setFrame(0)
        jiminglass.setFrame(0)
        jiminheadacc.setFrame(0)
        jiminbacc.setFrame(0)


        darr5[0] = 0
        darr5[1] = 0
        darr5[2] = 0
        darr5[3] = 0
        darr5[4] = 0
        darr5[5] = 0
        darr5[6] = 0
        darr5[7] = 0
        darr5[8] = 0
        darr5[9] = 0
        darr5[10] = 0
        darr5[11] = 0
        darr5[12] = 0
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        activecat()
        activeglow()
    }
    for (i = 11; i >= 1; i--) {
        game['level5cat' + i].on('pointerover', levelcatoverstart)
        game['level5cat' + i].on('pointerout', levelcatoutstart)
        game['level5cat' + i].on('pointerdown', levelcatdownstart)
    }


    function levelcatoverstart(ev) {
        this.setScale(1.05)
    }

    function levelcatoutstart(ev) {
        this.setScale(1)
        activecat()
    }

    function levelcatdownstart(ev) {
        rarrow.visible = false
        larrow.visible = false
        level5dots.visible = false
        level5dots.setFrame(0)
        level5dots1.visible = false
        level5back.visible = false
        level5dots1.setFrame(0)
        activecat()
        activeglow()
        playsoundeffects('clickss')
        sno = this.texture.key.substr(9)
        glowarr[0] = parseInt(sno)
        for (i = 1; i <= 11; i++) {
            game['level5cat' + i].setFrame(0)
        }



        if (parseInt(sno) == 1) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[0] > 0 && darr4[0] < 6) {
            leveltopmark.visible = true
            //            }
            level5lable.setFrame(1)
            level5back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level5dots.visible = true
            level5dots.setFrame(0)
            for (i = 1; i <= 11; i++) {
                game['level5cat' + i].visible = false
            }
            //                game['level5cat' + 1].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }


            for (i = 1; i <= 6; i++) {
                game['level5top' + i].visible = true
            }

        } else if (parseInt(sno) == 2) {
            level5lable.setFrame(2)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[6] > 0 && darr4[6] < 6) {
            levelbottommark.visible = true
            //            }
            level5back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level5dots.visible = true
            level5dots.setFrame(0)
            //                game['level5cat' + 2].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level5bottom' + i].visible = true
            }

        } else if (parseInt(sno) == 3) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[9] > 0 && darr4[9] < 6) {
            levelglassmark.visible = true
            //            }

            level5lable.setFrame(3)
            level5back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }
            //                game['level5cat' + 3].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level5glass' + i].visible = true
            }
        } else if (parseInt(sno) == 4) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //
            //            if (darr4[1] > 0 && darr4[1] < 6) {
            levelovermark.visible = true
            //            }
            level5lable.setFrame(4)
            rarrow.visible = true
            larrow.visible = true
            level5dots.visible = true
            level5dots.setFrame(0)
            level5back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }
            //                game['level5cat' + 4].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level5over' + i].visible = true
            }
        } else if (parseInt(sno) == 5) {
            level5lable.setFrame(5)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[7] > 0) {
            levelhairmark.visible = true
            //            }
            level5back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level5dots.visible = true
            level5dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }
            //                game['level5cat' + 5].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level5hair' + i].visible = true
            }
        } else if (parseInt(sno) == 6) {
            level5lable.setFrame(6)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[10] > 0 && darr4[10] < 6) {
            levelbagmark.visible = true
            //            }

            level5back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }

            //                game['level5cat' + 6].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level5bag' + i].visible = true
            }
        } else if (parseInt(sno) == 7) {
            level5lable.setFrame(7)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            rarrow.visible = true
            larrow.visible = true
            level5dots.visible = true
            level5dots.setFrame(0)
            //
            levelstockmark.visible = true
            level5back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }

            //                game['level5cat' + 7].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level5stock' + i].visible = true
            }
        } else if (parseInt(sno) == 8) {
            level5lable.setFrame(8)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //
            //
            //            if (darr4[8] > 0 && darr4[8] < 6) {
            levelhatmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level5dots.visible = true
            level5dots.setFrame(0)

            level5back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }

            //                game['level5cat' + 8].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level5hat' + i].visible = true
            }
        } else if (parseInt(sno) == 9) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //
            //            if (darr4[5] > 0 && darr4[5] < 6) {


            levelaccmark.visible = true
            levelacc1mark.visible = true
            levelacc2mark.visible = true



            //            }

            level5lable.setFrame(9)
            level5back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }

            //                game['level5cat' + 9].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level5acc' + i].visible = true
            }
        } else if (parseInt(sno) == 10) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[2] > 0 && darr4[2] < 6) {
            levelchainmark.visible = true
            //            }
            level5back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }

            //                game['level5cat' + 10].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level5chain' + i].visible = true
            }
        } else if (parseInt(sno) == 11) {
            level5lable.setFrame(11)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[3] > 0 && darr4[3] < 6) {
            levelstudmark.visible = true
            //            }
            level5back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].visible = false
            }

            //                game['level5cat' + 11].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level5cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level5top' + i].visible = false
                game['level5bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level5hair' + i].visible = false
                game['level5hat' + i].visible = false
                game['level5stock' + i].visible = false
                game['level5over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level5glass' + i].visible = false
                game['level5acc' + i].visible = false
                game['level5chain' + i].visible = false
                game['level5stud' + i].visible = false
                game['level5bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level5stud' + i].visible = true
            }

        }




    }

    done2.on('pointerover', done2overstart)
    done2.on('pointerout', done2outstart)
    done2.on('pointerdown', done2downstart)
    done2.on('pointerup', done2upstart)

    function done2overstart() {
        done2.anims.play('done2')
    }

    function done2outstart() {
        done2.anims.stop('done2')
    }

    function done2upstart() {
        this.setScale(1.05)
    }

    function done2downstart() {
        if (!startgame9 && loadFinish) {
            startgame9 = true
            playsoundeffects('clickss')
            done2.anims.stop('done2')
            done2.setFrame(10)
            if (level == 5) {
                level = 6
            }

            //            darr5[12] = jiminhat.frame.name
            //            darr5[13] = jiminhair.frame.name
            //            darr5[14] = jiminover.frame.name
            //            darr5[15] = jiminovershade.frame.name
            //            darr5[16] = jimintop.frame.name
            //            darr5[17] = jiminbottom.frame.name
            //            darr5[18] = jiminchain.frame.name
            //            darr5[19] = jiminstud.frame.name
            //            darr5[20] = jiminstock.frame.name
            //            darr5[21] = jiminacc.frame.name
            //            darr5[22] = jiminglass.frame.name
            //            darr5[23] = jiminbag.frame.name
            //            darr5[24] = jiminbottomshade.frame.name
            //            darr5[25] = jimintopshade.frame.name
            //            darr5[26] = jiminglassshade.frame.name
            //            darr5[27] = jiminhairshade.frame.name


            saveFile()
            fillbackground.visible = true
            fillbackground.visible = true
            fillbackground.visible = true
            cupboardgroup.visible = false
            done2.visible = false
            rarrow.visible = false
            larrow.visible = false
            game.scene.scenes[pageNo].tweens.add({
                targets: level5grp,
                x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 240,
                ease: 'Back.easeOut',
                duration: 700,
                onComplete: doneclickstart1,
                callbackScope: this
            });
        }
    }

    function doneclickstart1() {
        level5grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x + 240
        dollgliter.x = 180
        dollgliter.y = 300
        playsoundeffects('complete');
        dollgliter.anims.load('dollgliter')
        dollgliter.anims.play('dollgliter')
        dollgliter.on('animationcomplete', dollglitercomplete, this);
    }

    function dollglitercomplete() {
        setTimeout(doneclickstart3, 500)
    }

    function doneclickstart3() {
        transitionIn();
    }

    game.scene.scenes[pageNo].tweens.add({
        targets: jiminhead,
        y: jiminhead.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jimineye,
        y: jimineye.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jimineyetop,
        y: jimineyetop.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });

    game.scene.scenes[pageNo].tweens.add({
        targets: jiminlips,
        y: jiminlips.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jimineblink,
        y: jimineblink.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jiminebrow,
        y: jiminebrow.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jiminhair,
        y: jiminhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jiminbhair,
        y: jiminbhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jiminstud,
        y: jiminstud.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jiminglass,
        y: jiminglass.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jiminbacc,
        y: jiminbacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: jiminheadacc,
        y: jiminheadacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    //    game.scene.scenes[pageNo].tweens.add({
    //        targets: jiminbackacc,
    //        y: jiminbackacc.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    if (darr5[11] == 2) {
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminhacc,
            y: jiminhacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
    }

    //     game.scene.scenes[pageNo].tweens.add({
    //        targets: jiminbag,
    //        y: jiminbag.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    //    game.scene.scenes[pageNo].tweens.add({
    //        targets: jiminhat,
    //        y: jiminhat.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });





    jimineblink.setFrame(esarr[0] + 1)
    t1 = game.scene.scenes[pageNo].time.addEvent({
        delay: 100,
        callback: jiminheadanimation11,
        callbackScope: this
    })

    function jiminheadanimation11() {
        jimineblink.setFrame(esarr[0])
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 5000,
            callback: jiminheadanimation1,
            callbackScope: this
        })
    }

    function jiminheadanimation1() {
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminstud,
            y: jiminstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminglass,
            y: jiminglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminheadacc,
            y: jiminheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminbacc,
            y: jiminbacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        if (darr5[11] == 2) {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminhacc,
                y: jiminhacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }
        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: jiminbag,
        //        y: jiminbag.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        //        game.scene.scenes[pageNo].tweens.add({
        //            targets: jiminhat,
        //            y: jiminhat.y + 2,
        //            ease: 'Linear',
        //            duration: 100,
        //            repeat: 0,
        //            yoyo: true,
        //        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminebrow,
            y: jiminebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: jiminhead,
            y: jiminhead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jimineye,
            y: jimineye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jimineyetop,
            y: jimineyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: jiminlips,
            y: jiminlips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jimineblink,
            y: jimineblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminhair,
            y: jiminhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminbhair,
            y: jiminbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        jimineblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 100,
            callback: jiminheadanimation11,
            callbackScope: this
        })

        function jiminheadanimation1() {
            jimineblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: jiminheadanimation1,
                callbackScope: this
            })
        }
    }
}

var startgame10 = false
var btnstart1 = false
var btnstart2 = false
var btnstart3 = false
var btnstart4 = false
var btnstart5 = false
var cupboardstart = false
var glowarr = [0, 0, 0, 0]
var level6 = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function level6() {
        Phaser.Scene.call(this, {
            key: 'level6'
        });
    },
    preload: function () {
        loadFinish = false
        pageNo = 10
        dollIn = true
        cupboardstart = false
        settingval = false
        startgame10 = false
        btnstart1 = false
        btnstart2 = false
        btnstart3 = false
        btnstart4 = false
        btnstart5 = false
        glowarr = [0, 0, 0, 0]
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }
        this.cameras.main.setBounds(0, 0, world.width, world.height)
        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        level6background = this.add.image(0, 0, 'level6background').setOrigin(0, 0)
        level6background.x = safeArea.x - 300


        level6panel = this.add.sprite(496, 46, 'level1panel').setOrigin(0, 0)
        level6back = this.add.sprite(438, 362, 'level1back').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level6back.visible = false
        level6delete = this.add.sprite(439, 106, 'level1delete').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level6camera = this.add.sprite(439, 180, 'level1camera').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level6lable = this.add.sprite(489, 69, 'level1lable').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        level6dots = this.add.sprite(612, 432, 'level1dots').setOrigin(0, 0)
        level6dots.visible = false
        level6dots1 = this.add.sprite(593, 432, 'level1dots1').setOrigin(0, 0)
        level6dots1.visible = true

        var eovaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var eovayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level6over' + i] = this.add.sprite(eovaxrr[i], eovayrr[i], 'level6over' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6over' + i].visible = false;
        }
        var edrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var edryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level6top' + i] = this.add.sprite(edrxrr[i], edryrr[i], 'level6top' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6top' + i].visible = false;
        }
        var ebrxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebryrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 12; i >= 1; i--) {
            game['level6bottom' + i] = this.add.sprite(ebrxrr[i], ebryrr[i], 'level6bottom' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6bottom' + i].visible = false;
        }
        var hraaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var hraayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level6hair' + i] = this.add.sprite(hraaxrr[i], hraayrr[i], 'level6hair' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6hair' + i].visible = false;
        }
        var haaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var haayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level6hat' + i] = this.add.sprite(haaxrr[i], haayrr[i], 'level1hat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6hat' + i].visible = false;
        }

        var saaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5, 592, 707.5]
        var saayrr = [, 205, 205, 327, 327, 205, 205, 327, 327]
        for (i = 8; i >= 1; i--) {
            game['level6stock' + i] = this.add.sprite(saaxrr[i], saayrr[i], 'level1stock' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6stock' + i].visible = false;
        }

        var ebgaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var ebgayrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 6; i >= 1; i--) {
            game['level6chain' + i] = this.add.sprite(ebgaxrr[i], ebgayrr[i], 'level6chain' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6chain' + i].visible = false
        }
        var estaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estayrr = [, 177, 177, 285.5, 285.5, 394.5, 394.5]
        for (i = 6; i >= 1; i--) {
            game['level6stud' + i] = this.add.sprite(estaxrr[i], estayrr[i], 'level6stud' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6stud' + i].visible = false;
        }

        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level6bag' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level6bag' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6bag' + i].visible = false;
        }
        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level6glass' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level6glass' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6glass' + i].visible = false;
        }

        var estbaaxrr = [, 592, 707.5, 592, 707.5, 592, 707.5]
        var estbaayrr = [, 183, 183, 291.5, 291.5, 400.5, 400.5]
        for (i = 6; i >= 1; i--) {
            game['level6acc' + i] = this.add.sprite(estbaaxrr[i], estbaayrr[i], 'level6acc' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            });
            game['level6acc' + i].visible = false;
        }
        leveltopmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        leveltopmark.visible = false
        levelbottommark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelbottommark.visible = false
        levelovermark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelovermark.visible = false
        levelhatmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelhatmark.visible = false
        levelglassmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelglassmark.visible = false
        levelaccmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelaccmark.visible = false
        levelacc1mark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelacc1mark.visible = false
        levelacc2mark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelacc2mark.visible = false

        levelhairmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelhairmark.visible = false
        levelchainmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelchainmark.visible = false
        levelstudmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelstudmark.visible = false
        levelstockmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelstockmark.visible = false
        levelbagmark = this.add.sprite(-1400, 135, 'levelselectmark').setOrigin(0.5, 0.5)
        levelbagmark.visible = false


        var cdaxrr = [, 518, 597, 681, 521, 602, 679, 520, 597, 676, 561, 647]
        var cdayrr = [, 118, 111, 110, 195, 197, 200, 283, 275, 283, 361, 363]
        for (i = 11; i >= 1; i--) {
            game['level6cat' + i] = this.add.sprite(cdaxrr[i], cdayrr[i], 'level1cat' + i).setOrigin(0.5, 0.5).setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
            game['level6cat' + i].x += parseFloat(game['level6cat' + i].width / 2)
            game['level6cat' + i].y += parseFloat(game['level6cat' + i].height / 2)
        }

        rarrow = this.add.sprite(530.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        rarrow.setScale(-0.9, 0.9)
        larrow = this.add.sprite(750.85, 532.85, 'larrow').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        larrow.setScale(0.9, 0.9)
        rarrow.visible = false
        larrow.visible = false
        level6dots.visible = false


        //        game['level6cat' + 1].setFrame(1)
        fillbackground = game.scene.scenes[pageNo].add.image(0, 0, 'settingbackground').setOrigin(0, 0).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        fillbackground.visible = false
        //        vhand

        vbhair = this.add.sprite(521, 86, 'vbhair').setOrigin(0, 0)

        vbody = this.add.sprite(521, 147, 'vbody').setOrigin(0, 0)
        vhead = this.add.sprite(584, 58, 'vhead').setOrigin(0, 0)
        vebrow = this.add.sprite(604, 100, 'vebrow').setOrigin(0, 0)
        veyetop = this.add.sprite(608, 108, 'veyetop').setOrigin(0, 0)

        veye = this.add.sprite(615, 116, 'veye').setOrigin(0, 0)
        vlips = this.add.sprite(633, 143, 'vlips').setOrigin(0, 0)
        veblink = this.add.sprite(604, 111, 'veblink').setOrigin(0, 0)
        vtop = this.add.sprite(586, 168, 'vtop').setOrigin(0, 0)
        vhtop = this.add.sprite(603, 174, 'vhtop').setOrigin(0, 0)
        vbhtop = this.add.sprite(557, 276, 'vbhtop').setOrigin(0, 0)
        vbottom = this.add.sprite(512, 291, 'vbottom').setOrigin(0, 0)
        vover = this.add.sprite(544, 169, 'vover').setOrigin(0, 0)
        vhover = this.add.sprite(604, 174, 'vhover').setOrigin(0, 0)
        vbhover = this.add.sprite(551, 200, 'vbhover').setOrigin(0, 0)
        vhair = this.add.sprite(521, 19, 'vhair').setOrigin(0, 0)
        vhand = this.add.sprite(593, 192, 'vhand').setOrigin(0, 0)
        vchain = this.add.sprite(631, 179, 'vchain').setOrigin(0, 0)
        vstud = this.add.sprite(585, 109, 'vstud').setOrigin(0, 0)
        vglass = this.add.sprite(592, 102, 'vglass').setOrigin(0, 0)

        vstock = this.add.sprite(539, 381, 'vstock').setOrigin(0, 0)
        vbag = this.add.sprite(540, 431, 'vbag').setOrigin(0, 0)
        vacc = this.add.sprite(510, 42, 'vacc').setOrigin(0, 0)
        vhacc = this.add.sprite(510, 42, 'vacc').setOrigin(0, 0)
        vmacc = this.add.sprite(510, 42, 'vacc').setOrigin(0, 0)
        vheadacc = this.add.sprite(568, 21, 'vheadacc').setOrigin(0, 0)
        vbheadacc = this.add.sprite(564, 77, 'vbheadacc').setOrigin(0, 0)


        vbottomshade = this.add.sprite(542, 380, 'vbottomshade').setOrigin(0, 0)
        vtopshade = this.add.sprite(551, 167, 'vtopshade').setOrigin(0, 0)
        vhtopshade = this.add.sprite(610, 255, 'vhtopshade').setOrigin(0, 0)
        vovershade = this.add.sprite(543, 172, 'vovershade').setOrigin(0, 0)
        vhovershade = this.add.sprite(604, 306, 'vhovershade').setOrigin(0, 0)


        level6grp = this.add.container()
        level6grp.add(vbheadacc)
        level6grp.add(vbhair)
        level6grp.add(vbody)
        level6grp.add(vhead)
        level6grp.add(veye)
        level6grp.add(veyetop)
        level6grp.add(vlips)
        level6grp.add(vebrow)
        level6grp.add(veblink)
        level6grp.add(vbottomshade)
        level6grp.add(vtopshade)
        level6grp.add(vovershade)
        level6grp.add(vstock)
        level6grp.add(vbhtop)
        level6grp.add(vbhover)
        level6grp.add(vbottom)
        level6grp.add(vtop)
        level6grp.add(vover)
        level6grp.add(vhand)
        level6grp.add(vhtopshade)
        level6grp.add(vhovershade)
        level6grp.add(vhtop)
        level6grp.add(vhover)
        level6grp.add(vbag)
        level6grp.add(vchain)
        level6grp.add(vhair)
        level6grp.add(vstud)
        level6grp.add(vglass)
        level6grp.add(vhacc)
        level6grp.add(vmacc)
        level6grp.add(vacc)
        level6grp.add(vheadacc)


        vbheadacc.setFrame(darr6[10])
        vheadacc.setFrame(darr6[10])
        vhair.setFrame(darr6[1])
        vbhair.setFrame(darr6[1])
        vover.setFrame(darr6[7])
        vhover.setFrame(darr6[7])
        vbhover.setFrame(darr6[7])
        vovershade.setFrame(darr6[7])
        vhovershade.setFrame(darr6[7])
        vtop.setFrame(darr6[0])
        vhtop.setFrame(darr6[0])
        vbhtop.setFrame(darr6[0])
        vtopshade.setFrame(darr6[0])
        vhtopshade.setFrame(darr6[0])
        vbottom.setFrame(darr6[6])
        vbottomshade.setFrame(darr6[6])
        vchain.setFrame(darr6[2])
        vstud.setFrame(darr6[3])
        vstock.setFrame(darr6[8])
        vacc.setFrame(darr6[4])
        vglass.setFrame(darr6[9])
        vbag.setFrame(darr6[5])
        vhacc.setFrame(darr6[11])
        vmacc.setFrame(darr6[12])



        if (darr6[7] > 0) {
            vtop.setFrame(darr6[0] + 13)
        } else {
            vtop.setFrame(darr6[0])
        }

        if (darr6[7] > 0 && (darr6[7] == 1 || darr6[7] == 5)) {
            vhtop.setFrame(darr6[0] + 13)
        } else if (darr6[7] > 0 && darr6[7] == 2) {
            vhtop.setFrame(darr6[0] + 26)
        } else if (darr6[7] > 0 && darr6[7] == 3) {
            vhtop.setFrame(darr6[0] + 39)
        } else if (darr6[7] > 0 && (darr6[7] == 4 || darr6[7] == 6 || darr6[7] == 7)) {
            vhtop.setFrame(darr6[0] + 52)
        } else if (darr6[7] > 0 && darr6[7] == 8) {
            vhtop.setFrame(darr6[0] + 65)
        } else {
            vhtop.setFrame(darr6[0])
        }
        console.log(darr6[0])

        if (darr6[7] == 1 || darr6[7] == 2 || darr6[7] == 4 || darr6[7] == 5 || darr6[7] == 6 || darr6[7] == 7) {
            vbhtop.setFrame(darr6[0] + 13)
        } else {
            vbhtop.setFrame(darr6[0])
        }
        if (darr6[10] == 8 && darr6[10] > 0) {
            vhair.setFrame(darr6[1] + 9)
        } else if (darr6[10] == 8 && darr6[1] == 0 && darr6[10] > 0) {
            vhair.setFrame(darr6[1] + 9)
            vbhair.setFrame(9)
        } else {
            vhair.setFrame(darr6[1])
            vbhair.setFrame(darr6[1])

        }
        if (darr6[11] > 0 && darr6[10] == 8) {
            darr6[10] = 0
            vheadacc.setFrame(0)
            vbheadacc.setFrame(0)
            vhair.setFrame(darr6[1])
        } else {
            vheadacc.setFrame(darr6[10])
            vbheadacc.setFrame(darr6[10])
        }
        if (darr6[5] > 0 && darr6[12] > 0) {
            darr6[5] = 0
            vbag.setFrame(0)
            vhand.setFrame(0)
        } else {
            vbag.setFrame(darr6[5])
        }
        if (darr6[5] > 0 && (darr6[12] == 2 || darr6[12] == 4)) {
            darr6[12] = 0
            vmacc.setFrame(0)
        } else {
            vmacc.setFrame(darr6[12])
        }

        if (darr6[5] > 0) {
            vhand.setFrame(1)
        } else {
            vhand.setFrame(0)
        }
        if (darr6[10] == 8 && darr6[10] > 0) {
            vhair.setFrame(darr6[1] + 9)
        } else if (darr6[10] == 8 && darr6[1] == 0 && darr6[10] > 0) {
            vhair.setFrame(darr6[1] + 9)
            vbhair.setFrame(9)
        } else {
            vhair.setFrame(darr6[1])
            vbhair.setFrame(darr6[1])

        }

        if (darr6[10] == 8 && darr6[11] == 3) {
            darr6[11] = 0
            vhacc.setFrame(0)
        } else {
            vhacc.setFrame(darr6[11])
        }


        level6grp.x = -800
        cupboardgroup = this.add.container()
        cupboardgroup.add(level6panel)
        cupboardgroup.add(level6dots)
        cupboardgroup.add(level6dots1)
        cupboardgroup.add(larrow)
        cupboardgroup.add(rarrow)

        for (i = 12; i >= 1; i--) {
            cupboardgroup.add(game['level6top' + i])
            cupboardgroup.add(game['level6bottom' + i])

        }
        for (i = 8; i >= 1; i--) {
            cupboardgroup.add(game['level6hat' + i])
            cupboardgroup.add(game['level6stock' + i])
            cupboardgroup.add(game['level6hair' + i])
            cupboardgroup.add(game['level6over' + i])
        }
        for (i = 6; i >= 1; i--) {

            cupboardgroup.add(game['level6bag' + i])
            cupboardgroup.add(game['level6acc' + i])
            cupboardgroup.add(game['level6glass' + i])
            cupboardgroup.add(game['level6chain' + i])
            cupboardgroup.add(game['level6stud' + i])

        }
        for (i = 11; i >= 1; i--) {
            cupboardgroup.add(game['level6cat' + i])

        }
        cupboardgroup.add(leveltopmark)
        cupboardgroup.add(levelbottommark)
        cupboardgroup.add(levelovermark)
        cupboardgroup.add(levelhatmark)
        cupboardgroup.add(levelglassmark)
        cupboardgroup.add(levelbagmark)
        cupboardgroup.add(levelstockmark)
        cupboardgroup.add(levelhairmark)
        cupboardgroup.add(levelchainmark)
        cupboardgroup.add(levelstudmark)
        cupboardgroup.add(levelaccmark)
        cupboardgroup.add(levelacc1mark)
        cupboardgroup.add(levelacc2mark)
        cupboardgroup.add(level6back)
        cupboardgroup.add(level6delete)
        cupboardgroup.add(level6lable)
        cupboardgroup.add(level6camera)





        rarrow.visible = false
        level6back.visible = false
        larrow.visible = false
        level6dots.visible = false
        level6dots.setFrame(0)
        level6dots1.visible = false
        level6dots1.setFrame(0)
        cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)


        this.time.addEvent({
            delay: 2000,
            callback: level6dressdollanimation1,
            callbackScope: this
        })

        function level6dressdollanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: level6grp,
                y: 1.003,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: level6grp,
                y: level6grp.y - 1.5,
                ease: 'Linear',
                duration: 700,
                repeat: 0,
                yoyo: true,
            });
            this.time.addEvent({
                delay: 3000,
                callback: level6dressdollanimation1,
                callbackScope: this
            })
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: vebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: veye,
            x: 615,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: veyestart1,
            callbackScope: this
        });

        function veyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                x: 618,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: veyestart2,
                callbackScope: this
            });
        }

        function veyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                x: 615,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: veyestart3,
                callbackScope: this
            });
        }

        function veyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                x: 612,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: veyestart4,
                callbackScope: this
            });
        }

        function veyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                x: 615,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: veyestart1,
                callbackScope: this
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            x: rarrow.x + 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            x: larrow.x - 4,
            ease: 'Linear',
            duration: 700,
            repeat: -1,
            yoyo: true,
        });

        camerabg = this.add.image(0, 0, 'camerabg').setOrigin(0, 0)
        camerabg.x = safeArea.x - 300
        camerabg.alpha = 0
        dressgliter = this.add.sprite(650, 304.9, 'dressgliter').setOrigin(0.5, 0.5)
        anim = this.anims.create({
            key: 'dressgliter',
            frames: this.anims.generateFrameNumbers('dressgliter', {
                start: 0,
                end: 32
            }),
            frameRate: 30,
        });
        dressgliter.setBlendMode(Phaser.BlendModes.ADD);
        dollgliter = this.add.sprite(273, 72, 'dollgliter');
        anim = this.anims.create({
            key: 'dollgliter',
            frames: this.anims.generateFrameNumbers('dollgliter', {
                start: 0,
                end: 36
            }),
            frameRate: 30,
        });
        done2 = this.add.sprite(640, 540, 'done2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'done2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('done2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        done2.anims.load('done2')

        done2.visible = false
        level6grp.add(dressgliter)
        level6grp.add(dollgliter)
        cupboardgroup.add(done2)
        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;
        });
        this.load.start();
        level6background.x = safeArea.x - 300
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height
        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            level6background.x = safeArea.x - 300
            camerabg.x = safeArea.x - 300


            if (!cupboardstart) {
                cupboardgroup.x = (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x)
            } else {
                cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
            }
            if (!startgame10) {
                level6grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 400
            } else {
                level6grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 200
            }
            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25
        })
        resize()
    },
    update: function () {
        resize()
    },
});

function level6start() {
    activecat()


    setTimeout(dressdollgrpstartani, 100)

    function dressdollgrpstartani() {
        playsoundeffects('dollin');
        game.scene.scenes[pageNo].tweens.add({
            targets: level6grp,
            x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 400,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: level6dressclickstart1,
            callbackScope: this
        });
    }

    function level6dressclickstart1() {
        level6grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 400
        cupboardstart = true
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: rarrow,
            scaleX: -1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: larrow,
            scaleX: 1,
            scaleY: 1,
            ease: 'Linear',
            duration: 500,
            delay: 500,
            onComplete: level6topclickstart1,
            callbackScope: this
        });
    }

    function activeglow() {
        if (darr6[0] > 0) {
            leveltopmark.x = game['level6top' + darr6[0]].x
            leveltopmark.y = game['level6top' + darr6[0]].y
        }

        if (darr6[1] > 0) {
            levelhairmark.x = game['level6hair' + darr6[1]].x
            levelhairmark.y = game['level6hair' + darr6[1]].y
        }

        if (darr6[2] > 0) {
            levelchainmark.x = game['level6chain' + darr6[2]].x
            levelchainmark.y = game['level6chain' + darr6[2]].y
        }
        if (darr6[3] > 0) {
            levelstudmark.x = game['level6stud' + darr6[3]].x
            levelstudmark.y = game['level6stud' + darr6[3]].y
        }
        if (darr6[5] > 0) {
            levelbagmark.x = game['level6bag' + darr6[5]].x
            levelbagmark.y = game['level6bag' + darr6[5]].y
        }
        if (darr6[4] > 0) {
            levelaccmark.x = game['level6acc' + darr6[4]].x
            levelaccmark.y = game['level6acc' + darr6[4]].y
        }
        if (darr6[11] > 0) {
            levelacc1mark.x = game['level6acc' + darr6[11]].x
            levelacc1mark.y = game['level6acc' + darr6[11]].y
        }
        if (darr6[12] > 0) {
            levelacc2mark.x = game['level6acc' + darr6[12]].x
            levelacc2mark.y = game['level6acc' + darr6[12]].y
        }
        if (darr6[6] > 0) {
            levelbottommark.x = game['level6bottom' + darr6[6]].x
            levelbottommark.y = game['level6bottom' + darr6[6]].y
        }
        if (darr6[7] > 0) {
            levelovermark.x = game['level6over' + darr6[7]].x
            levelovermark.y = game['level6over' + darr6[7]].y
        }

        if (darr6[8] > 0) {
            levelstockmark.x = game['level6stock' + darr6[8]].x
            levelstockmark.y = game['level6stock' + darr6[8]].y
        }
        if (darr6[9] > 0) {
            levelglassmark.x = game['level6glass' + darr6[9]].x
            levelglassmark.y = game['level6glass' + darr6[9]].y
        }
        if (darr6[10] > 0) {
            levelhatmark.x = game['level6hat' + darr6[10]].x
            levelhatmark.y = game['level6hat' + darr6[10]].y
        }
    }

    function activecat() {
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        for (i = 12; i >= 1; i--) {
            game['level6top' + i].alpha = 1
            game['level6bottom' + i].alpha = 1

        }
        for (i = 8; i >= 1; i--) {
            game['level6hair' + i].alpha = 1
            game['level6hat' + i].alpha = 1
            game['level6stock' + i].alpha = 1
            game['level6over' + i].alpha = 1


        }
        for (i = 6; i >= 1; i--) {
            game['level6bag' + i].alpha = 1

            game['level6chain' + i].alpha = 1
            game['level6stud' + i].alpha = 1
            game['level6glass' + i].alpha = 1
            game['level6acc' + i].alpha = 1
        }
        for (i = 1; i <= 11; i++) {
            game['level6cat' + i].setFrame(0)
        }


        if (darr6[0] > 0) {
            game['level6top' + darr6[0]].alpha = 0.5
            game['level6cat' + 1].setFrame(1)
            if (game['level6top' + 1].visible && darr6[0] < 7 && darr6[0] != 0) {
                leveltopmark.alpha = 1
            } else if (game['level6top' + 7].visible && darr6[0] > 6 && darr6[0] != 0) {
                leveltopmark.alpha = 1
            } else {
                leveltopmark.alpha = 0
            }

        }


        if (darr6[6] > 0) {
            game['level6bottom' + darr6[6]].alpha = 0.5
            game['level6cat' + 2].setFrame(1)
            if (game['level6bottom' + 1].visible && darr6[6] < 7 && darr6[6] != 0) {
                levelbottommark.alpha = 1
            } else if (game['level6bottom' + 7].visible && darr6[6] > 6 && darr6[6] != 0) {
                levelbottommark.alpha = 1
            } else {
                levelbottommark.alpha = 0
            }

        }

        if (darr6[1] > 0) {
            game['level6hair' + darr6[1]].alpha = 0.5
            game['level6cat' + 5].setFrame(1)
            if (game['level6hair' + 1].visible && darr6[1] < 5 && darr6[1] != 0) {
                levelhairmark.alpha = 1
            } else if (game['level6hair' + 7].visible && darr6[1] > 4 && darr6[1] != 0) {
                levelhairmark.alpha = 1
            } else {
                levelhairmark.alpha = 0
            }

        }


        if (darr6[10] > 0) {
            game['level6hat' + darr6[10]].alpha = 0.5
            game['level6cat' + 8].setFrame(1)
            if (game['level6hat' + 1].visible && darr6[10] < 5 && darr6[10] != 0) {
                levelhatmark.alpha = 1
            } else if (game['level6hat' + 7].visible && darr6[10] > 4 && darr6[10] != 0) {
                levelhatmark.alpha = 1
            } else {
                levelhatmark.alpha = 0
            }

        }



        if (darr6[9] > 0) {
            game['level6glass' + darr6[9]].alpha = 0.5
            game['level6cat' + 3].setFrame(1)
            if (game['level6glass' + 1].visible && darr6[9] < 5 && darr6[9] != 0) {
                levelglassmark.alpha = 1
            } else if (game['level6glass' + 5].visible && darr6[9] > 4 && darr6[9] != 0) {
                levelglassmark.alpha = 1
            } else {
                levelglassmark.alpha = 0
            }

        }
        if (darr6[7] > 0) {
            game['level6over' + darr6[7]].alpha = 0.5
            game['level6cat' + 4].setFrame(1)
            if (game['level6over' + 1].visible && darr6[7] < 5 && darr6[7] != 0) {
                levelovermark.alpha = 1
            } else if (game['level6over' + 5].visible && darr6[7] > 4 && darr6[7] != 0) {
                levelovermark.alpha = 1
            } else {
                levelovermark.alpha = 0
            }
        }

        if (darr6[11] > 0) {
            game['level6acc' + darr6[11]].alpha = 0.5
            game['level6cat' + 9].setFrame(1)
            if (game['level6acc' + 1].visible && darr6[11] < 7 && darr6[11] != 0) {
                levelacc1mark.alpha = 1
            } else {
                levelacc1mark.alpha = 0
            }

        }
        if (darr6[12] > 0) {
            game['level6acc' + darr6[12]].alpha = 0.5
            game['level6cat' + 9].setFrame(1)
            if (game['level6acc' + 1].visible && darr6[12] < 7 && darr6[12] != 0) {
                levelacc2mark.alpha = 1
            } else {
                levelacc2mark.alpha = 0
            }

        }
        if (darr6[4] > 0) {
            game['level6acc' + darr6[4]].alpha = 0.5
            game['level6cat' + 9].setFrame(1)
            if (game['level6acc' + 1].visible && darr6[4] < 7 && darr6[4] != 0) {
                levelaccmark.alpha = 1
            } else {
                levelaccmark.alpha = 0
            }

        }


        if (darr6[8] > 0) {
            game['level6stock' + darr6[8]].alpha = 0.5
            game['level6cat' + 7].setFrame(1)
            if (game['level6stock' + 1].visible && darr6[8] < 5 && darr6[8] != 0) {
                levelstockmark.alpha = 1
            } else if (game['level6stock' + 7].visible && darr6[8] > 4 && darr6[8] != 0) {
                levelstockmark.alpha = 1
            } else {
                levelstockmark.alpha = 0
            }

        }


        if (darr6[5] > 0) {
            game['level6bag' + darr6[5]].alpha = 0.5
            game['level6cat' + 6].setFrame(1)
            if (game['level6bag' + 1].visible && darr6[5] < 7 && darr6[5] != 0) {
                levelbagmark.alpha = 1
            } else {
                levelbagmark.alpha = 0
            }

        }

        if (darr6[2] > 0) {
            game['level6chain' + darr6[2]].alpha = 0.5
            game['level6cat' + 10].setFrame(1)
            if (game['level6chain' + 1].visible && darr6[2] < 7 && darr6[2] != 0) {
                levelchainmark.alpha = 1
            } else {
                levelchainmark.alpha = 0
            }

        }
        if (darr6[3] > 0) {
            game['level6stud' + darr6[3]].alpha = 0.5
            game['level6cat' + 11].setFrame(1)
            if (game['level6stud' + 1].visible && darr6[3] < 7 && darr6[3] != 0) {
                levelstudmark.alpha = 1
            } else {
                levelstudmark.alpha = 0
            }

        }



    }



    function level6topclickstart1() {
        level6grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 400
        cupboardstart = true

        cupboardgroup.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 500,
            onComplete: level6topclickstart,
            callbackScope: this
        });
    }

    function level6topclickstart() {


        for (i = 12; i >= 1; i--) {
            game['level6top' + i].on('pointerover', etopOverFun)
            game['level6top' + i].on('pointerout', etopOutFun)
            game['level6top' + i].on('pointerdown', etopFun1)
            game['level6top' + i].on('pointerup', etopupFun)
        }

        function etopOverFun(ev) {
            this.setScale(1.05)
            if (darr6[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }

        }

        function etopOutFun(ev) {
            this.setScale(1)
            if (darr6[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun(ev) {
            this.setScale(1.05)
            if (darr6[0] == this.texture.key.substr(9)) {
                leveltopmark.setScale(1.05)
            }
        }

        function etopFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr6[0] == parseInt(sno)) {
                vtop.setFrame(0)
                vhtop.setFrame(0)
                vbhtop.setFrame(0)
                vtopshade.setFrame(0)
                vhtopshade.setFrame(0)
                darr6[0] = 0
            } else {
                darr6[0] = parseInt(sno)
                vtop.setFrame(parseInt(sno))
                vhtop.setFrame(parseInt(sno))
                vbhtop.setFrame(parseInt(sno))
                vtopshade.setFrame(parseInt(sno))
                vhtopshade.setFrame(parseInt(sno))
            }

            if (darr6[7] > 0) {
                vtop.setFrame(darr6[0] + 13)
            } else {
                vtop.setFrame(darr6[0])
            }

            if (darr6[7] > 0 && (darr6[7] == 1 || darr6[7] == 5)) {
                vhtop.setFrame(darr6[0] + 13)
            } else if (darr6[7] > 0 && darr6[7] == 2) {
                vhtop.setFrame(darr6[0] + 26)
            } else if (darr6[7] > 0 && darr6[7] == 3) {
                vhtop.setFrame(darr6[0] + 39)
            } else if (darr6[7] > 0 && (darr6[7] == 4 || darr6[7] == 6 || darr6[7] == 7)) {
                vhtop.setFrame(darr6[0] + 52)
            } else if (darr6[7] > 0 && darr6[7] == 8) {
                vhtop.setFrame(darr6[0] + 65)
            } else {
                vhtop.setFrame(darr6[0])
            }
            console.log(darr6[0])

            if (darr6[7] == 1 || darr6[7] == 2 || darr6[7] == 4 || darr6[7] == 5 || darr6[7] == 6 || darr6[7] == 7) {
                vbhtop.setFrame(darr6[0] + 13)
            } else {
                vbhtop.setFrame(darr6[0])
            }


            btnvisFun()
            activecat()
            activeglow()
        }


        for (i = 8; i >= 1; i--) {
            game['level6hair' + i].on('pointerover', ehairOverFun)
            game['level6hair' + i].on('pointerout', ehairOutFun)
            game['level6hair' + i].on('pointerdown', hairFun)
            game['level6hair' + i].on('pointerup', etopupFun1)
        }

        function ehairOverFun(ev) {
            this.setScale(1.05)
            if (darr6[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function ehairOutFun(ev) {
            this.setScale(1)
            if (darr6[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun1(ev) {
            this.setScale(1.05)
            if (darr6[1] == this.texture.key.substr(10)) {
                levelhairmark.setScale(1.05)
            }

        }

        function hairFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr6[1] == parseInt(sno)) {
                vhair.setFrame(0)
                vbhair.setFrame(0)
                darr6[1] = 0
            } else {
                darr6[1] = parseInt(sno)
                vhair.setFrame(parseInt(sno))
                vbhair.setFrame(parseInt(sno))

            }
            if (darr6[10] == 8 && darr6[10] > 0) {
                vhair.setFrame(darr6[1] + 9)
            } else if (darr6[10] == 8 && darr6[1] == 0 && darr6[10] > 0) {
                vhair.setFrame(darr6[1] + 9)
                vbhair.setFrame(9)
            } else {
                vhair.setFrame(darr6[1])
                vbhair.setFrame(darr6[1])

            }

            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level6chain' + i].on('pointerover', echainOverFun)
            game['level6chain' + i].on('pointerout', echainOutFun)
            game['level6chain' + i].on('pointerup', etopupFun2)
            game['level6chain' + i].on('pointerdown', chainFun)
        }

        function echainOverFun(ev) {
            this.setScale(1.05)
            if (darr6[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function echainOutFun(ev) {
            this.setScale(1)
            if (darr6[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun2(ev) {
            this.setScale(1.05)
            if (darr6[2] == this.texture.key.substr(11)) {
                levelchainmark.setScale(1.05)
            }

        }

        function chainFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart3 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)

            if (darr6[2] == parseInt(sno)) {
                vchain.setFrame(0)
                darr6[2] = 0
            } else {
                darr6[2] = parseInt(sno)
                vchain.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()

        }
        for (i = 6; i >= 1; i--) {
            game['level6stud' + i].on('pointerover', estudOverFun)
            game['level6stud' + i].on('pointerout', estudOutFun)
            game['level6stud' + i].on('pointerup', etopupFun3)
            game['level6stud' + i].on('pointerdown', studFun)
        }

        function estudOverFun(ev) {
            this.setScale(1.05)
            if (darr6[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function estudOutFun(ev) {
            this.setScale(1)
            if (darr6[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun3(ev) {
            this.setScale(1.05)
            if (darr6[3] == this.texture.key.substr(10)) {
                levelstudmark.setScale(1.05)
            }

        }

        function studFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr6[3] == parseInt(sno)) {
                vstud.setFrame(0)
                darr6[3] = 0
            } else {
                darr6[3] = parseInt(sno)
                vstud.setFrame(parseInt(sno))
            }
            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 1; i >= 1; i--) {
            game['level6acc' + i].on('pointerover', ebagOverFun)
            game['level6acc' + i].on('pointerout', ebagOutFun)
            game['level6acc' + i].on('pointerup', etopupFun4)
            game['level6acc' + i].on('pointerdown', accFun)
        }
        for (i = 6; i >= 5; i--) {
            game['level6acc' + i].on('pointerover', ebagOverFun)
            game['level6acc' + i].on('pointerout', ebagOutFun)
            game['level6acc' + i].on('pointerup', etopupFun4)
            game['level6acc' + i].on('pointerdown', accFun)
        }

        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr6[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }
            if (darr6[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1.05)
            }
            if (darr6[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1.05)
            }
        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr6[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1)
            }
            if (darr6[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1)
            }
            if (darr6[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun4(ev) {
            this.setScale(1.05)
            if (darr6[4] == this.texture.key.substr(9)) {
                levelaccmark.setScale(1.05)
            }
            if (darr6[11] == this.texture.key.substr(9)) {
                levelacc1mark.setScale(1.05)
            }
            if (darr6[12] == this.texture.key.substr(9)) {
                levelacc2mark.setScale(1.05)
            }
        }

        function accFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr6[4] == parseInt(sno)) {
                vacc.setFrame(0)
                darr6[4] = 0
            } else {
                darr6[4] = parseInt(sno)
                vacc.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 3; i >= 3; i--) {
            game['level6acc' + i].on('pointerover', ebagOverFun)
            game['level6acc' + i].on('pointerout', ebagOutFun)
            game['level6acc' + i].on('pointerup', etopupFun4)
            game['level6acc' + i].on('pointerdown', accFun1)
        }

        function accFun1(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr6[11] == parseInt(sno)) {
                vhacc.setFrame(0)
                darr6[11] = 0
            } else {
                darr6[11] = parseInt(sno)
                vhacc.setFrame(parseInt(sno))
            }

            if (darr6[11] > 0 && darr6[10] == 8) {
                darr6[10] = 0
                vheadacc.setFrame(0)
                vbheadacc.setFrame(0)
                vhair.setFrame(darr6[1])
            } else {
                vheadacc.setFrame(darr6[10])
                vbheadacc.setFrame(darr6[10])
            }

            btnvisFun()
            activecat()
            activeglow()
        }


        for (i = 2; i >= 2; i--) {
            game['level6acc' + i].on('pointerover', ebagOverFun)
            game['level6acc' + i].on('pointerout', ebagOutFun)
            game['level6acc' + i].on('pointerup', etopupFun4)
            game['level6acc' + i].on('pointerdown', accFun2)
        }
        for (i = 4; i >= 4; i--) {
            game['level6acc' + i].on('pointerover', ebagOverFun)
            game['level6acc' + i].on('pointerout', ebagOutFun)
            game['level6acc' + i].on('pointerup', etopupFun4)
            game['level6acc' + i].on('pointerdown', accFun2)
        }

        function accFun2(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr6[12] == parseInt(sno)) {
                vmacc.setFrame(0)
                darr6[12] = 0
            } else {
                darr6[12] = parseInt(sno)
                vmacc.setFrame(parseInt(sno))
            }

            if (darr6[5] > 0 && darr6[12] > 0) {
                darr6[5] = 0
                vbag.setFrame(0)
                vhand.setFrame(0)
            } else {
                vbag.setFrame(darr6[5])
            }

            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level6bag' + i].on('pointerover', ebagOverFun)
            game['level6bag' + i].on('pointerout', ebagOutFun)
            game['level6bag' + i].on('pointerup', etopupFun5)
            game['level6bag' + i].on('pointerdown', bagFun)
        }

        function ebagOverFun(ev) {
            this.setScale(1.05)
            if (darr6[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function ebagOutFun(ev) {
            this.setScale(1)
            if (darr6[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun5(ev) {
            this.setScale(1.05)
            if (darr6[5] == this.texture.key.substr(9)) {
                levelbagmark.setScale(1.05)
            }

        }

        function bagFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart4 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr6[5] == parseInt(sno)) {
                vbag.setFrame(0)
                darr6[5] = 0
            } else {
                darr6[5] = parseInt(sno)
                vbag.setFrame(parseInt(sno))
            }

            if (darr6[5] > 0 && (darr6[12] == 2 || darr6[12] == 4)) {
                darr6[12] = 0
                vmacc.setFrame(0)
            } else {
                vmacc.setFrame(darr6[12])
            }

            if (darr6[5] > 0) {
                vhand.setFrame(1)
            } else {
                vhand.setFrame(0)
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 12; i >= 1; i--) {
            game['level6bottom' + i].on('pointerover', ebottomOverFun)
            game['level6bottom' + i].on('pointerout', ebottomOutFun)
            game['level6bottom' + i].on('pointerdown', bottomFun)
            game['level6bottom' + i].on('pointerup', etopupFun6)
        }

        function ebottomOverFun(ev) {
            this.setScale(1.05)
            if (darr6[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function ebottomOutFun(ev) {
            this.setScale(1)
            if (darr6[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun6(ev) {
            this.setScale(1.05)
            if (darr6[6] == this.texture.key.substr(12)) {
                levelbottommark.setScale(1.05)
            }

        }

        function bottomFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(12)
            if (darr6[6] == parseInt(sno)) {
                vbottom.setFrame(0)
                vbottomshade.setFrame(0)
                darr6[6] = 0
            } else {
                darr6[6] = parseInt(sno)
                vbottom.setFrame(parseInt(sno))
                vbottomshade.setFrame(parseInt(sno))
            }


            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level6over' + i].on('pointerover', eoverOverFun)
            game['level6over' + i].on('pointerout', eoverOutFun)
            game['level6over' + i].on('pointerdown', overFun)
            game['level6over' + i].on('pointerup', etopupFun7)
        }

        function eoverOverFun(ev) {
            this.setScale(1.05)
            if (darr6[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function eoverOutFun(ev) {
            this.setScale(1)
            if (darr6[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1)
            }
            activecat()
            activeglow()
        }

        function etopupFun7(ev) {
            this.setScale(1.05)
            if (darr6[7] == this.texture.key.substr(10)) {
                levelovermark.setScale(1.05)
            }

        }

        function overFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart1 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(10)
            if (darr6[7] == parseInt(sno)) {
                vover.setFrame(0)
                vhover.setFrame(0)
                vbhover.setFrame(0)
                vovershade.setFrame(0)
                vhovershade.setFrame(0)
                darr6[7] = 0
            } else {
                darr6[7] = parseInt(sno)
                vover.setFrame(parseInt(sno))
                vhover.setFrame(parseInt(sno))
                vbhover.setFrame(parseInt(sno))
                vovershade.setFrame(parseInt(sno))
                vhovershade.setFrame(parseInt(sno))
            }
            if (darr6[7] > 0) {
                vtop.setFrame(darr6[0] + 13)
            } else {
                vtop.setFrame(darr6[0])
            }

            if (darr6[7] > 0 && (darr6[7] == 1 || darr6[7] == 5)) {
                vhtop.setFrame(darr6[0] + 13)
            } else if (darr6[7] > 0 && darr6[7] == 2) {
                vhtop.setFrame(darr6[0] + 26)
            } else if (darr6[7] > 0 && darr6[7] == 3) {
                vhtop.setFrame(darr6[0] + 39)
            } else if (darr6[7] > 0 && (darr6[7] == 4 || darr6[7] == 6 || darr6[7] == 7)) {
                vhtop.setFrame(darr6[0] + 52)
            } else if (darr6[7] > 0 && darr6[7] == 8) {
                vhtop.setFrame(darr6[0] + 65)
            } else {
                vhtop.setFrame(darr6[0])
            }


            if (darr6[7] > 0 && (darr6[7] == 1 || darr6[7] == 2 || darr6[7] == 4 || darr6[7] == 5 || darr6[7] == 6 || darr6[7] == 7)) {
                console.log(darr6[0])
                vbhtop.setFrame(darr6[0] + 13)
            } else {
                vbhtop.setFrame(darr6[0])
            }





            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 8; i >= 1; i--) {
            game['level6stock' + i].on('pointerover', escarfOverFun)
            game['level6stock' + i].on('pointerout', escarfOutFun)
            game['level6stock' + i].on('pointerdown', scarfFun)
            game['level6stock' + i].on('pointerup', etopupFun8)
        }

        function escarfOverFun(ev) {
            this.setScale(1.05)
            if (darr6[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }

        }

        function escarfOutFun(ev) {
            this.setScale(1)
            if (darr6[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun8(ev) {
            this.setScale(1.05)
            if (darr6[8] == this.texture.key.substr(11)) {
                levelstockmark.setScale(1.05)
            }
        }

        function scarfFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr6[8] == parseInt(sno)) {
                vstock.setFrame(0)
                darr6[8] = 0
            } else {
                darr6[8] = parseInt(sno)
                vstock.setFrame(parseInt(sno))

            }
            btnvisFun()
            activecat()
            activeglow()
        }

        for (i = 6; i >= 1; i--) {
            game['level6glass' + i].on('pointerover', eglassOverFun)
            game['level6glass' + i].on('pointerout', eglassOutFun)
            game['level6glass' + i].on('pointerdown', level6glassFun)
            game['level6glass' + i].on('pointerup', etopupFun10)
        }

        function eglassOverFun(ev) {
            this.setScale(1.05)
            if (darr6[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }

        }

        function eglassOutFun(ev) {
            this.setScale(1)
            if (darr6[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun10(ev) {
            this.setScale(1.05)
            if (darr6[9] == this.texture.key.substr(11)) {
                levelglassmark.setScale(1.05)
            }
        }

        function level6glassFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(11)
            if (darr6[9] == parseInt(sno)) {
                vglass.setFrame(0)
                darr6[9] = 0
            } else {
                darr6[9] = parseInt(sno)
                vglass.setFrame(parseInt(sno))
            }

            btnvisFun()
            activecat()
            activeglow()
        }
        for (i = 1; i <= 8; i++) {
            game['level6hat' + i].on('pointerover', ehatOverFun)
            game['level6hat' + i].on('pointerout', ehatOutFun)
            game['level6hat' + i].on('pointerdown', level6hatFun)
            game['level6hat' + i].on('pointerup', etopupFun11)
        }

        function ehatOverFun(ev) {
            this.setScale(1.05)
            if (darr6[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function ehatOutFun(ev) {
            this.setScale(1)
            if (darr6[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1)
            }
            activeglow()
            activecat()
        }

        function etopupFun11(ev) {
            this.setScale(1.05)
            if (darr6[10] == this.texture.key.substr(9)) {
                levelhatmark.setScale(1.05)
            }

        }

        function level6hatFun(ev) {
            this.setScale(0.95)
            dressgliter.anims.load('dressgliter')
            dressgliter.anims.play('dressgliter')
            playsoundeffects('glitter')
            btnstart2 = true
            playsoundeffects('itemclick');
            sno = this.texture.key.substr(9)
            if (darr6[10] == parseInt(sno)) {
                vheadacc.setFrame(0)
                vbheadacc.setFrame(0)

                darr6[10] = 0
            } else {
                darr6[10] = parseInt(sno)
                vheadacc.setFrame(parseInt(sno))
                vbheadacc.setFrame(parseInt(sno))

            }
            if (darr6[10] == 8 && darr6[10] > 0) {
                vhair.setFrame(darr6[1] + 9)
            } else if (darr6[10] == 8 && darr6[1] == 0 && darr6[10] > 0) {
                vhair.setFrame(darr6[1] + 9)
                vbhair.setFrame(9)
            } else {
                vhair.setFrame(darr6[1])
                vbhair.setFrame(darr6[1])

            }

            if (darr6[10] == 8 && darr6[11] == 3) {
                darr6[11] = 0
                vhacc.setFrame(0)
            } else {
                vhacc.setFrame(darr6[11])
            }

            btnvisFun()
            activecat()
            activeglow()
        }



        function btnvisFun() {

            if (btnstart1 && done2.visible == false) {
                done2.visible = true
                done2.setScale(0)
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    scaleX: 1,
                    scaleY: 1,
                    ease: 'Linear',
                    duration: 500,
                });
                game.scene.scenes[pageNo].tweens.add({
                    targets: done2,
                    angle: -360,
                    ease: 'Linear',
                    duration: 500,
                });

            }
        }

    }

    larrow.on('pointerdown', larrowdownstart)

    function larrowdownstart() {
        playsoundeffects('clickss')
        if (game['level6top' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level6top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level6top' + i].visible = true
            }

            if (darr6[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr6[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level6top' + 7].visible) {
            level6dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level6top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level6top' + i].visible = true
            }
            if (darr6[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr6[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level6bottom' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level6bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level6bottom' + i].visible = true
            }
            if (darr6[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr6[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level6bottom' + 7].visible) {
            level6dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level6bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level6bottom' + i].visible = true
            }
            if (darr6[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr6[6] != 0) {
                levelbottommark.alpha = 1
            }
        }

        if (game['level6hair' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level6hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level6hair' + i].visible = true
            }

            if (darr6[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr6[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level6hair' + 7].visible) {
            level6dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level6hair' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level6hair' + i].visible = true
            }
            if (darr6[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr6[1] != 0) {
                levelhairmark.alpha = 1
            }
        }

        if (game['level6over' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level6over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level6over' + i].visible = true
            }
            if (darr6[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr6[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level6over' + 5].visible) {
            level6dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level6over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level6over' + i].visible = false
            }

            if (darr6[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr6[7] != 0) {
                levelovermark.alpha = 1
            }
        }

        if (game['level6stock' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level6stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level6stock' + i].visible = true
            }

            if (darr6[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr6[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level6stock' + 7].visible) {
            level6dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level6stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level6stock' + i].visible = true
            }
            if (darr6[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr6[8] != 0) {
                levelstockmark.alpha = 1
            }
        }




        if (game['level6hat' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level6hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level6hat' + i].visible = true
            }
            if (darr6[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr6[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level6hat' + 5].visible) {
            level6dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level6hat' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level6hat' + i].visible = true
            }

            if (darr6[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr6[10] != 0) {
                levelhatmark.alpha = 1
            }
        }


    }
    rarrow.on('pointerdown', rarrowdownstart)

    function rarrowdownstart() {
        playsoundeffects('clickss')
        if (game['level6top' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level6top' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level6top' + i].visible = true
            }

            if (darr6[0] < 7) {
                leveltopmark.alpha = 0
            } else if (darr6[0] != 0) {
                leveltopmark.alpha = 1
            }
        } else if (game['level6top' + 7].visible) {
            level6dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level6top' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level6top' + i].visible = true
            }
            if (darr6[0] > 6) {
                leveltopmark.alpha = 0
            } else if (darr6[0] != 0) {
                leveltopmark.alpha = 1
            }
        }

        if (game['level6bottom' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 6; i++) {
                game['level6bottom' + i].visible = false
            }
            for (i = 7; i <= 12; i++) {
                game['level6bottom' + i].visible = true
            }
            if (darr6[6] < 7) {
                levelbottommark.alpha = 0
            } else if (darr6[6] != 0) {
                levelbottommark.alpha = 1
            }
        } else if (game['level6bottom' + 7].visible) {
            level6dots.setFrame(0)
            for (i = 7; i <= 12; i++) {
                game['level6bottom' + i].visible = false
            }
            for (i = 1; i <= 6; i++) {
                game['level6bottom' + i].visible = true
            }
            if (darr6[6] > 6) {
                levelbottommark.alpha = 0
            } else if (darr6[6] != 0) {
                levelbottommark.alpha = 1
            }
        }


        if (game['level6hat' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level6hat' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level6hat' + i].visible = true
            }
            if (darr6[10] < 5) {
                levelhatmark.alpha = 0
            } else if (darr6[10] != 0) {
                levelhatmark.alpha = 1
            }

        } else if (game['level6hat' + 5].visible) {
            level6dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level6hat' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level6hat' + i].visible = true
            }

            if (darr6[10] > 4) {
                levelhatmark.alpha = 0
            } else if (darr6[10] != 0) {
                levelhatmark.alpha = 1
            }
        }

        if (game['level6hair' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level6hair' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level6hair' + i].visible = true
            }

            if (darr6[1] < 5) {
                levelhairmark.alpha = 0
            } else if (darr6[1] != 0) {
                levelhairmark.alpha = 1
            }
        } else if (game['level6hair' + 5].visible) {
            level6dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level6hair' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level6hair' + i].visible = true
            }
            if (darr6[1] > 4) {
                levelhairmark.alpha = 0
            } else if (darr6[1] != 0) {
                levelhairmark.alpha = 1
            }
        }



        if (game['level6over' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level6over' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level6over' + i].visible = true
            }
            if (darr6[7] < 5) {
                levelovermark.alpha = 0
            } else if (darr6[7] != 0) {
                levelovermark.alpha = 1
            }

        } else if (game['level6over' + 5].visible) {
            level6dots.setFrame(0)
            for (i = 1; i <= 4; i++) {
                game['level6over' + i].visible = true
            }
            for (i = 5; i <= 8; i++) {
                game['level6over' + i].visible = false
            }

            if (darr6[7] > 4) {
                levelovermark.alpha = 0
            } else if (darr6[7] != 0) {
                levelovermark.alpha = 1
            }
        }


        if (game['level6stock' + 1].visible) {
            level6dots.setFrame(1)
            for (i = 1; i <= 4; i++) {
                game['level6stock' + i].visible = false
            }
            for (i = 5; i <= 8; i++) {
                game['level6stock' + i].visible = true
            }

            if (darr6[8] < 5) {
                levelstockmark.alpha = 0
            } else if (darr6[8] != 0) {
                levelstockmark.alpha = 1
            }

        } else if (game['level6stock' + 5].visible) {
            level6dots.setFrame(0)
            for (i = 5; i <= 8; i++) {
                game['level6stock' + i].visible = false
            }
            for (i = 1; i <= 4; i++) {
                game['level6stock' + i].visible = true
            }
            if (darr6[8] > 4) {
                levelstockmark.alpha = 0
            } else if (darr6[8] != 0) {
                levelstockmark.alpha = 1
            }
        }







    }

    level6back.on('pointerdown', level6backstart)

    function level6backstart() {
        level6lable.setFrame(0)
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        playsoundeffects('clickss')

        rarrow.visible = false
        level6back.visible = false
        larrow.visible = false
        level6dots.visible = false
        level6dots.setFrame(0)
        level6dots1.visible = false
        level6dots1.setFrame(0)
        for (i = 11; i >= 1; i--) {
            game['level6cat' + i].setInteractive({
                pixelPerfect: true,
                useHandCursor: true
            })
        }
        for (i = 11; i >= 1; i--) {
            game['level6cat' + i].visible = true
        }

        for (i = 12; i >= 1; i--) {
            game['level6top' + i].visible = false
            game['level6bottom' + i].visible = false

        }
        for (i = 8; i >= 1; i--) {
            game['level6hair' + i].visible = false
            game['level6hat' + i].visible = false
            game['level6stock' + i].visible = false
            game['level6over' + i].visible = false
        }
        for (i = 6; i >= 1; i--) {
            game['level6glass' + i].visible = false
            game['level6acc' + i].visible = false
            game['level6chain' + i].visible = false
            game['level6stud' + i].visible = false
            game['level6bag' + i].visible = false

        }
        activecat()
        activeglow()
    }

    level6camera.on('pointerdown', cameradownstart)

    function cameradownstart() {
        playsoundeffects('clickss')


        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: (800 * ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3)) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level6grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) - 200,
            ease: 'Back.easeOut',
            duration: 700,
            onComplete: cameradown1,
            callbackScope: this
        });


    }

    function cameradown1() {

        clickmute.visible = false
        soundmute.visible = false


        cupboardgroup.visible = false
        done2.visible = false
        level6back.visible = false
        level6delete.visible = false
        level6camera.visible = false



        game.scene.scenes[pageNo].tweens.add({
            targets: camerabg,
            alpha: 1,
            ease: 'Linear',
            duration: 50,
            repeat: 2,
            yoyo: true
        });
        setTimeout(hideAction, 500)

        function hideAction() {

            clickmute.visible = true
            soundmute.visible = true

            cupboardgroup.visible = true
            if (btnstart1) {
                done2.visible = true
            }
            level6back.visible = true
            level6delete.visible = true
            level6camera.visible = true
            setTimeout(cameradown2, 500)
        }
        var canvas;

        function exportCanvasAsPNG(id, fileName, dataUrl) {
            var canvasElement = document.getElementById(id);
            var MIME_TYPE = "image/png";
            var imgURL = dataUrl;
            var dlLink = document.createElement('a');
            dlLink.download = fileName;
            dlLink.href = imgURL;
            dlLink.dataset.downloadurl = [MIME_TYPE, dlLink.download, dlLink.href].join(':');
            document.body.appendChild(dlLink);
            dlLink.click();
            document.body.removeChild(dlLink);
        }
        game.renderer.snapshot(function (image) {
            var imgSrcs;
            imgSrcs = image.src
            exportCanvasAsPNG(canvas, 'monster-girls-back-to-school', imgSrcs);
        });
    }

    function cameradown2() {
        game.scene.scenes[pageNo].tweens.add({
            targets: cupboardgroup,
            x: ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x),
            ease: 'Linear',
            duration: 700,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: level6grp,
            x: ((1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x) - 400,
            ease: 'Back.easeOut',
            duration: 700,

        });
    }

    level6delete.on('pointerdown', level6deletestart)

    function level6deletestart() {
        playsoundeffects('clickss')

        vtop.setFrame(0)
        vhtop.setFrame(0)
        vbhtop.setFrame(0)
        vtopshade.setFrame(0)
        vhtopshade.setFrame(0)
        vhair.setFrame(0)
        vbhair.setFrame(0)
        vchain.setFrame(0)
        vstud.setFrame(0)
        vacc.setFrame(0)
        vhand.setFrame(0)
        vhacc.setFrame(0)
        vmacc.setFrame(0)
        vbag.setFrame(0)
        vbottom.setFrame(0)
        vbottomshade.setFrame(0)
        vover.setFrame(0)
        vhover.setFrame(0)
        vbhover.setFrame(0)
        vovershade.setFrame(0)
        vhovershade.setFrame(0)
        vstock.setFrame(0)
        vglass.setFrame(0)
        vheadacc.setFrame(0)
        vbheadacc.setFrame(0)

        darr6[0] = 0
        darr6[1] = 0
        darr6[2] = 0
        darr6[3] = 0
        darr6[4] = 0
        darr6[5] = 0
        darr6[6] = 0
        darr6[7] = 0
        darr6[8] = 0
        darr6[9] = 0
        darr6[10] = 0
        darr6[11] = 0
        darr6[12] = 0
        leveltopmark.alpha = 0
        levelhairmark.alpha = 0
        levelchainmark.alpha = 0
        levelstudmark.alpha = 0
        levelbagmark.alpha = 0
        levelaccmark.alpha = 0
        levelacc1mark.alpha = 0
        levelacc2mark.alpha = 0
        levelbottommark.alpha = 0
        levelovermark.alpha = 0
        levelstockmark.alpha = 0
        levelglassmark.alpha = 0
        levelhatmark.alpha = 0
        activecat()
        activeglow()
    }
    for (i = 11; i >= 1; i--) {
        game['level6cat' + i].on('pointerover', levelcatoverstart)
        game['level6cat' + i].on('pointerout', levelcatoutstart)
        game['level6cat' + i].on('pointerdown', levelcatdownstart)
    }


    function levelcatoverstart(ev) {
        this.setScale(1.05)
    }

    function levelcatoutstart(ev) {
        this.setScale(1)
        activecat()
    }

    function levelcatdownstart(ev) {
        rarrow.visible = false
        larrow.visible = false
        level6dots.visible = false
        level6dots.setFrame(0)
        level6dots1.visible = false
        level6back.visible = false
        level6dots1.setFrame(0)
        activecat()
        activeglow()
        playsoundeffects('clickss')
        sno = this.texture.key.substr(9)
        glowarr[0] = parseInt(sno)
        for (i = 1; i <= 11; i++) {
            game['level6cat' + i].setFrame(0)
        }




        if (parseInt(sno) == 1) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[0] > 0 && darr4[0] < 6) {
            leveltopmark.visible = true
            //            }
            level6lable.setFrame(1)
            level6back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level6dots.visible = true
            level6dots.setFrame(0)
            for (i = 1; i <= 11; i++) {
                game['level6cat' + i].visible = false
            }
            game['level6cat' + 1].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }


            for (i = 1; i <= 6; i++) {
                game['level6top' + i].visible = true
            }

        } else if (parseInt(sno) == 2) {
            level6lable.setFrame(2)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[6] > 0 && darr4[6] < 6) {
            levelbottommark.visible = true
            //            }
            level6back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level6dots.visible = true
            level6dots.setFrame(0)
            game['level6cat' + 2].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level6bottom' + i].visible = true
            }

        } else if (parseInt(sno) == 3) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[9] > 0 && darr4[9] < 6) {
            levelglassmark.visible = true
            //            }

            level6lable.setFrame(3)
            level6back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }
            game['level6cat' + 3].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level6glass' + i].visible = true
            }
        } else if (parseInt(sno) == 4) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //
            //            if (darr4[1] > 0 && darr4[1] < 6) {
            levelovermark.visible = true
            rarrow.visible = true
            larrow.visible = true
            level6dots.visible = true
            level6dots.setFrame(0)
            //            }
            level6lable.setFrame(4)
            level6back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }
            game['level6cat' + 4].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level6over' + i].visible = true
            }
        } else if (parseInt(sno) == 5) {
            level6lable.setFrame(5)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[7] > 0) {
            levelhairmark.visible = true
            //            }
            level6back.visible = true
            rarrow.visible = true
            larrow.visible = true
            level6dots.visible = true
            level6dots.setFrame(0)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }
            game['level6cat' + 5].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level6hair' + i].visible = true
            }
        } else if (parseInt(sno) == 6) {
            level6lable.setFrame(6)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //            if (darr4[10] > 0 && darr4[10] < 6) {
            levelbagmark.visible = true
            //            }

            level6back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }

            game['level6cat' + 6].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level6bag' + i].visible = true
            }
        } else if (parseInt(sno) == 7) {
            level6lable.setFrame(7)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //
            //            if (darr4[4] > 0 && darr4[4] < 6) {
            levelstockmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level6dots.visible = true
            level6dots.setFrame(0)

            level6back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }

            game['level6cat' + 7].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level6stock' + i].visible = true
            }
        } else if (parseInt(sno) == 8) {
            level6lable.setFrame(8)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //
            //
            //            if (darr4[8] > 0 && darr4[8] < 6) {
            levelhatmark.visible = true
            //            }
            rarrow.visible = true
            larrow.visible = true
            level6dots.visible = true
            level6dots.setFrame(0)

            level6back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }

            game['level6cat' + 8].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 4; i++) {
                game['level6hat' + i].visible = true
            }
        } else if (parseInt(sno) == 9) {
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false
            //
            //            if (darr4[5] > 0 && darr4[5] < 6) {
            //            levelaccmark.visible = true


            levelaccmark.visible = true
            levelacc1mark.visible = true
            levelacc2mark.visible = true

            //            }

            level6lable.setFrame(9)
            level6back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }

            game['level6cat' + 9].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level6acc' + i].visible = true
            }
        } else if (parseInt(sno) == 10) {
            level6lable.setFrame(10)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[2] > 0 && darr4[2] < 6) {
            levelchainmark.visible = true
            //            }
            level6back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }

            game['level6cat' + 10].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level6chain' + i].visible = true
            }
        } else if (parseInt(sno) == 11) {
            level6lable.setFrame(11)
            leveltopmark.visible = false
            levelbottommark.visible = false
            levelovermark.visible = false
            levelhatmark.visible = false
            levelglassmark.visible = false
            levelstockmark.visible = false
            levelaccmark.visible = false
            levelacc1mark.visible = false
            levelacc2mark.visible = false
            levelhairmark.visible = false
            levelchainmark.visible = false
            levelstudmark.visible = false
            levelbagmark.visible = false

            //            if (darr4[3] > 0 && darr4[3] < 6) {
            levelstudmark.visible = true
            //            }
            level6back.visible = true
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].visible = false
            }

            game['level6cat' + 11].setFrame(1)
            for (i = 11; i >= 1; i--) {
                game['level6cat' + i].setInteractive({
                    pixelPerfect: true,
                    useHandCursor: true
                })
            }
            this.disableInteractive()
            for (i = 12; i >= 1; i--) {
                game['level6top' + i].visible = false
                game['level6bottom' + i].visible = false

            }
            for (i = 8; i >= 1; i--) {
                game['level6hair' + i].visible = false
                game['level6hat' + i].visible = false
                game['level6stock' + i].visible = false
                game['level6over' + i].visible = false
            }
            for (i = 6; i >= 1; i--) {
                game['level6glass' + i].visible = false
                game['level6acc' + i].visible = false
                game['level6chain' + i].visible = false
                game['level6stud' + i].visible = false
                game['level6bag' + i].visible = false

            }
            for (i = 1; i <= 6; i++) {
                game['level6stud' + i].visible = true
            }
        }
    }






    done2.on('pointerover', done2overstart)
    done2.on('pointerout', done2outstart)
    done2.on('pointerdown', done2downstart)
    done2.on('pointerup', done2upstart)

    function done2overstart() {
        done2.anims.play('done2')
    }

    function done2outstart() {
        done2.anims.stop('done2')
    }

    function done2upstart() {
        this.setScale(1.05)
    }

    function done2downstart() {
        if (!startgame10 && loadFinish) {
            startgame10 = true
            playsoundeffects('clickss')
            done2.anims.stop('done2')
            done2.setFrame(10)
            if (level == 6) {
                level = 7
            }
            //            darr6[11] = vbackhat.frame.name
            //            darr6[12] = vhat.frame.name
            //            darr6[13] = vhair.frame.name
            //            darr6[14] = vbhair.frame.name
            //            darr6[15] = vover.frame.name
            //            darr6[16] = vbover.frame.name
            //            darr6[17] = vovershade.frame.name
            //            darr6[18] = vtop.frame.name
            //            darr6[19] = vbottom.frame.name
            //            darr6[20] = vchain.frame.name
            //            darr6[21] = vstud.frame.name
            //            darr6[22] = vstock.frame.name
            //            darr6[23] = vacc.frame.name
            //            darr6[24] = vglass.frame.name
            //            darr6[25] = vbag.frame.name
            //            darr6[26] = vbottomshade.frame.name
            //            darr6[27] = vtopshade.frame.name
            //            darr6[28] = vglassshade.frame.name


            saveFile()
            fillbackground.visible = true
            fillbackground.visible = true
            fillbackground.visible = true
            cupboardgroup.visible = false
            done2.visible = false
            rarrow.visible = false
            larrow.visible = false
            game.scene.scenes[pageNo].tweens.add({
                targets: level6grp,
                x: (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 200,
                ease: 'Back.easeOut',
                duration: 700,
                onComplete: doneclickstart1,
                callbackScope: this
            });
        }
    }

    function doneclickstart1() {
        level6grp.x = (1.3 * (game.context.drawingBufferWidth / game.context.drawingBufferHeight)) + safeArea.x - 200
        dollgliter.x = 640
        dollgliter.y = 300
        playsoundeffects('complete');
        dollgliter.anims.load('dollgliter')
        dollgliter.anims.play('dollgliter')
        dollgliter.on('animationcomplete', dollglitercomplete, this);
    }

    function dollglitercomplete() {
        setTimeout(doneclickstart3, 500)
    }

    function doneclickstart3() {
        transitionIn();
    }

    game.scene.scenes[pageNo].tweens.add({
        targets: vhead,
        y: vhead.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: veye,
        y: veye.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: veyetop,
        y: veyetop.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });

    game.scene.scenes[pageNo].tweens.add({
        targets: vlips,
        y: vlips.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: veblink,
        y: veblink.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: vebrow,
        y: vebrow.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: vhair,
        y: vhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: vbhair,
        y: vbhair.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: vstud,
        y: vstud.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: vglass,
        y: vglass.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: vheadacc,
        y: vheadacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    game.scene.scenes[pageNo].tweens.add({
        targets: vbheadacc,
        y: vbheadacc.y + 2,
        ease: 'Linear',
        duration: 100,
        repeat: 0,
        yoyo: true,
    });
    //    game.scene.scenes[pageNo].tweens.add({
    //        targets: vbackacc,
    //        y: vbackacc.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });
    if (darr6[11] == 3) {
        game.scene.scenes[pageNo].tweens.add({
            targets: vhacc,
            y: vhacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
    }
    //     game.scene.scenes[pageNo].tweens.add({
    //        targets: vbag,
    //        y: vbag.y + 2,
    //        ease: 'Linear',
    //        duration: 100,
    //        repeat: 0,
    //        yoyo: true,
    //    });






    veblink.setFrame(esarr[0] + 1)
    t1 = game.scene.scenes[pageNo].time.addEvent({
        delay: 100,
        callback: vheadanimation11,
        callbackScope: this
    })

    function vheadanimation11() {
        veblink.setFrame(esarr[0])
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 5000,
            callback: vheadanimation1,
            callbackScope: this
        })
    }

    function vheadanimation1() {
        game.scene.scenes[pageNo].tweens.add({
            targets: vstud,
            y: vstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //         game.scene.scenes[pageNo].tweens.add({
        //        targets: vstock,
        //        y: vstock.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: vheadacc,
            y: vheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vbheadacc,
            y: vbheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: vbackacc,
        //        y: vbackacc.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        if (darr6[11] == 3) {
            game.scene.scenes[pageNo].tweens.add({
                targets: vhacc,
                y: vhacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }

        game.scene.scenes[pageNo].tweens.add({
            targets: vglass,
            y: vglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: vebrow,
            y: vebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: vhead,
            y: vhead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: veye,
            y: veye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: veyetop,
            y: veyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: vlips,
            y: vlips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: veblink,
            y: veblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vhair,
            y: vhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vbhair,
            y: vbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        veblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 100,
            callback: vheadanimation11,
            callbackScope: this
        })

        function vheadanimation1() {
            veblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: vheadanimation1,
                callbackScope: this
            })
        }
    }
}

var startgame11 = false
var btnstart1 = false
var btnstart2 = false
var btnstart3 = false
var btnstart4 = false
var btnstart5 = false
var cupboardstart = false
var glowarr = [0, 0, 0, 0]
var level7 = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function level7() {
        Phaser.Scene.call(this, {
            key: 'level7'
        });
    },
    preload: function () {
        pageNo = 11
        dollIn = true
        cupboardstart = false
        settingval = false
        startgame11 = false
        btnstart1 = false
        btnstart2 = false
        btnstart3 = false
        btnstart4 = false
        btnstart5 = false
        glowarr = [0, 0, 0, 0]
    },
    create: function () {

    },
    update: function () {
        resize()
    },
});

function level7start() {}


var startgame10 = false
var thumb = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function thumb() {
        Phaser.Scene.call(this, {
            key: 'thumb'
        });
    },
    preload: function () {
        pageNo = 12
        startgame10 = false
        dollIn = true
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }

        this.cameras.main.setBounds(0, 0, world.width, world.height)

        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        thumbbackground = this.add.image(0, 0, 'thumbbackground').setOrigin(0, 0)
        thumbbackground.x = safeArea.x - 300
        thumb1 = this.add.image(125, 94, 'thumb1').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        thumb2 = this.add.image(422, 94, 'thumb2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        thumb1.x += parseFloat(thumb1.width / 2);
        thumb1.y += parseFloat(thumb1.height / 2);

        thumb2.x += parseFloat(thumb2.width / 2);
        thumb2.y += parseFloat(thumb2.height / 2);

        game.scene.scenes[pageNo].tweens.add({
            targets: thumb1,
            scaleX: 1.07,
            scaleY: 1.07,
            ease: 'Linear',
            duration: 800,
            repeat: -1,
            yoyo: true
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: thumb2,
            scaleX: 1.07,
            scaleY: 1.07,
            ease: 'Linear',
            duration: 800,
            repeat: -1,
            yoyo: true
        });




        next2 = this.add.sprite(530, 517.05, 'next2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'next2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('next2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        next2.anims.load('next2')

        thumbcontainer = this.add.container()
        thumbcontainer.add(thumb1)
        thumbcontainer.add(thumb2)
        thumbcontainer.add(next2)
        next2.setScale(1)
        logomutefun()
        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;

        });
        this.load.start();
        thumbbackground.x = safeArea.x - 300
        thumbcontainer.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height


        }
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            thumbbackground.x = safeArea.x - 300


            if (dollIn) {
                trans.x = safeArea.x + 400
            }

            thumbcontainer.x = ((game.context.drawingBufferWidth / game.context.drawingBufferHeight) / 1.3) + (safeArea.x)

            
            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25


        })

        resize()
    },
    update: function () {
        resize()
    },
});


function thumbstart() {

    thumb1.on('pointerdown', thumb1downstart)

    function thumb1downstart() {
        playsoundeffects('clickss')
        window.open(THUMB_1, target = "_blank")

    }
    thumb2.on('pointerdown', thumb2downstart)

    function thumb2downstart() {
        playsoundeffects('clickss')
        window.open(THUMB_2, target = "_blank")

    }







    next2.on('pointerover', next2overstart)
    next2.on('pointerout', next2outstart)
    next2.on('pointerdown', next2downstart)
    next2.on('pointerup', next2upstart)

    function next2overstart() {
        next2.anims.play('next2')

    }

    function next2outstart() {
        next2.anims.stop('next2')
    }

    function next2downstart() {
        if (!startgame10 && loadFinish) {
            startgame10 = true
            playsoundeffects('clickss')
            next2.anims.stop('next2')
            next2.setFrame(10)
            transitionIn()
        }

    }

    function next2upstart() {}

}

var startgame13 = false
var endscreen = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function endscreen() {
        Phaser.Scene.call(this, {
            key: 'endscreen'
        });
    },
    preload: function () {
        pageNo = 13
        startgame13 = false
        dollIn = true
    },
    create: function () {
        world = {
            width: 1400,
            height: 800
        }

        this.cameras.main.setBounds(0, 0, world.width, world.height)

        safeArea = this.add
            .rectangle(
                this.cameras.main.width / 2 - +this.game.config.width / 2,
                this.cameras.main.height - +this.game.config.height,
                +this.game.config.width,
                +this.game.config.height,
                0xff00ff,
                0.08
            )
            .setStrokeStyle(4, 0xff00ff, 0.25)
            .setOrigin(0)
            .setDepth(2)
            .setScrollFactor(0)
        safeArea.visible = false
        endbackground = this.add.image(0, 0, 'endbackground').setOrigin(0, 0)
        endbackground.x = safeArea.x - 300


        frankbacc = this.add.sprite(125, 42, 'frankbacc').setOrigin(0, 0)
        frankbbag = this.add.sprite(86, 188, 'frankbbag').setOrigin(0, 0)
        frankbhair = this.add.sprite(87, 85, 'frankbhair').setOrigin(0.5, 0)
        frankbhair.x += parseFloat(frankbhair.width / 2)
        frankbover = this.add.sprite(141, 377, 'frankbover').setOrigin(0, 0)
        frankbody = this.add.sprite(121, 176, 'frankbody').setOrigin(0, 0)
        frankhead = this.add.sprite(157, 85, 'frankhead').setOrigin(0, 0)
        frankebrow = this.add.sprite(165, 117, 'frankebrow').setOrigin(0, 0)
        frankeyetop = this.add.sprite(163, 120, 'frankeyetop').setOrigin(0, 0)

        frankeye = this.add.sprite(170, 136, 'frankeye').setOrigin(0, 0)
        franklips = this.add.sprite(185, 170, 'franklips').setOrigin(0, 0)
        frankeblink = this.add.sprite(159, 129, 'frankeblink').setOrigin(0, 0)
        franktop = this.add.sprite(124, 191, 'franktop').setOrigin(0, 0)
        frankbottom = this.add.sprite(93, 312, 'frankbottom').setOrigin(0, 0)
        frankover = this.add.sprite(99, 187, 'frankover').setOrigin(0, 0)
        frankhair = this.add.sprite(90, 46, 'frankhair').setOrigin(0, 0)
        frankchain = this.add.sprite(163, 191, 'frankchain').setOrigin(0, 0)
        frankstud = this.add.sprite(138, 132, 'frankstud').setOrigin(0, 0)
        frankhand = this.add.sprite(147, 188, 'frankhand').setOrigin(0, 0)
        frankhtop = this.add.sprite(144, 236, 'frankhtop').setOrigin(0, 0)
        frankhover = this.add.sprite(112, 204, 'frankhover').setOrigin(0, 0)
        frankhand1 = this.add.sprite(155, 272, 'frankhand1').setOrigin(0, 0)
        frankstock = this.add.sprite(123, 400, 'frankstock').setOrigin(0, 0)
        frankacc = this.add.sprite(110, 65, 'frankacc').setOrigin(0, 0)
        frankheadacc = this.add.sprite(110, 65, 'frankacc').setOrigin(0, 0)
        frankmacc = this.add.sprite(110, 65, 'frankacc').setOrigin(0, 0)
        frankglass = this.add.sprite(151, 116, 'frankglass').setOrigin(0, 0)
        frankbag = this.add.sprite(75, 193, 'frankbag').setOrigin(0, 0)


        frankbottomshade = this.add.sprite(118, 302, 'frankbottomshade').setOrigin(0, 0)
        franktopshade = this.add.sprite(133, 193, 'franktopshade').setOrigin(0, 0)
        frankovershade = this.add.sprite(113, 194, 'frankovershade').setOrigin(0, 0)

        frankcacc = this.add.sprite(125, 37, 'frankcacc').setOrigin(0, 0)

        level1grp = this.add.container()
        level1grp.add(frankbacc)
        level1grp.add(frankbbag)
        level1grp.add(frankbover)
        level1grp.add(frankbhair)

        level1grp.add(frankbody)
        level1grp.add(frankhead)
        level1grp.add(frankeye)
        level1grp.add(frankeyetop)
        level1grp.add(franklips)
        level1grp.add(frankebrow)
        level1grp.add(frankeblink)

        level1grp.add(frankbottomshade)
        level1grp.add(franktopshade)
        level1grp.add(frankovershade)
        level1grp.add(frankstock)
        level1grp.add(frankbottom)
        level1grp.add(franktop)


        level1grp.add(frankover)
        level1grp.add(frankbag)
        level1grp.add(frankhand)
        level1grp.add(frankhtop)
        level1grp.add(frankhover)
        level1grp.add(frankmacc)
        level1grp.add(frankhand1)
        level1grp.add(frankchain)
        level1grp.add(frankhair)
        level1grp.add(frankacc)
        level1grp.add(frankheadacc)
        level1grp.add(frankstud)
        level1grp.add(frankcacc)
        level1grp.add(frankglass)

        frankcacc.setFrame(darr1[10])
        frankbacc.setFrame(darr1[10])
        frankbhair.setFrame(darr1[1])
        frankhair.setFrame(darr1[1])
        frankglass.setFrame(darr1[12])
        frankbag.setFrame(darr1[9])
        frankbbag.setFrame(darr1[9])
        frankover.setFrame(darr1[7])
        frankhover.setFrame(darr1[7])
        frankovershade.setFrame(darr1[7])
        franktop.setFrame(darr1[0])
        frankhtop.setFrame(darr1[0])
        frankbottom.setFrame(darr1[6])
        frankchain.setFrame(darr1[2])
        frankstud.setFrame(darr1[3])
        frankacc.setFrame(darr1[5])
        frankheadacc.setFrame(darr1[11])
        frankstock.setFrame(darr1[8])
        frankmacc.setFrame(darr1[4])
        frankbottomshade.setFrame(darr1[6])
        franktopshade.setFrame(darr1[0])


        if (darr1[7] > 0 && darr1[0] >= 0) {
            franktop.setFrame(darr1[0] + 13)
            frankhtop.setFrame(darr1[0] + 13)

        } else {
            franktop.setFrame(darr1[0])
            frankhtop.setFrame(darr1[0])
        }
        if (darr1[10] == 7 && darr1[1] >= 0) {
            frankhair.setFrame(darr1[1] + 9)
        } else if (darr1[10] == 8 && darr1[1] >= 0) {
            frankhair.setFrame(darr1[1] + 18)
        } else {
            frankhair.setFrame(darr1[1])
        }



        if (darr1[10] == 8 && darr1[11] > 0) {
            darr1[10] = 0
            frankcacc.setFrame(0)
            frankbacc.setFrame(0)
        } else {
            frankcacc.setFrame(darr1[10])
            frankbacc.setFrame(darr1[10])
        }


        //        if (darr1[11] == 5 && darr1[1] >= 0) {
        //            frankhair.setFrame(darr1[1])
        //        }
        if (darr1[6] == 0 && darr1[7] > 0) {
            frankbottom.setFrame(13)
        } else if (darr1[6] == 1 && darr1[7] > 0) {
            frankbottom.setFrame(14)
        } else if (darr1[6] == 2 && darr1[7] > 0) {
            frankbottom.setFrame(15)
        } else if (darr1[6] == 7 && darr1[7] > 0) {
            frankbottom.setFrame(16)
        } else if (darr1[6] == 9 && darr1[7] > 0) {
            frankbottom.setFrame(16)
        }
        if (darr1[7] == 6) {
            frankbover.setFrame(1)
        }
        if (darr1[7] > 0 && darr1[0] >= 0) {
            franktop.setFrame(darr1[0] + 13)
            frankhtop.setFrame(darr1[0] + 13)

        } else {
            franktop.setFrame(darr1[0])
            frankhtop.setFrame(darr1[0])
        }
        if (darr1[6] == 0 && darr1[7] > 0) {
            frankbottom.setFrame(13)
        } else if (darr1[6] == 1 && darr1[7] > 0) {
            frankbottom.setFrame(14)
        } else if (darr1[6] == 2 && darr1[7] > 0) {
            frankbottom.setFrame(15)
        } else if (darr1[6] == 7 && darr1[7] > 0) {
            frankbottom.setFrame(16)
        } else if (darr1[6] == 9 && darr1[7] > 0) {
            frankbottom.setFrame(16)
        }
        if (darr1[10] == 8 && darr1[11] > 0) {
            darr1[11] = 0
            frankheadacc.setFrame(0)
        } else {
            frankheadacc.setFrame(darr1[11])
        }


        if (darr1[10] == 7 && darr1[1] >= 0) {
            frankhair.setFrame(darr1[1] + 9)
        } else if (darr1[10] == 8 && darr1[1] >= 0) {
            frankhair.setFrame(darr1[1] + 18)
        } else {
            frankhair.setFrame(darr1[1])
        }


        level1grp.x = -800
        game.scene.scenes[pageNo].tweens.add({
            targets: frankbhair,
            y: frankbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankhead,
            y: frankhead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankeye,
            y: frankeye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankeyetop,
            y: frankeyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: franklips,
            y: franklips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankeblink,
            y: frankeblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankebrow,
            y: frankebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankhair,
            y: frankhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankstud,
            y: frankstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: frankacc,
        //        y: frankacc.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankbacc,
            y: frankbacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: frankglass,
            y: frankglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: frankfronttattoo,
        //        y: frankfronttattoo.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        if (darr1[11] > 0) {
            game.scene.scenes[pageNo].tweens.add({
                targets: frankheadacc,
                y: frankheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: frankcacc,
            y: frankcacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });





        frankeblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 100,
            callback: frankheadanimation11,
            callbackScope: this
        })

        function frankheadanimation11() {
            frankeblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: frankheadanimation1,
                callbackScope: this
            })
        }

        function frankheadanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: frankstud,
                y: frankstud.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            //         game.scene.scenes[pageNo].tweens.add({
            //        targets: frankacc,
            //        y: frankacc.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankbacc,
                y: frankbacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankglass,
                y: frankglass.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            //     game.scene.scenes[pageNo].tweens.add({
            //        targets: frankfronttattoo,
            //        y: frankfronttattoo.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });

            if (darr1[11] > 0) {
                game.scene.scenes[pageNo].tweens.add({
                    targets: frankheadacc,
                    y: frankheadacc.y + 2,
                    ease: 'Linear',
                    duration: 100,
                    repeat: 0,
                    yoyo: true,
                });
            }

            game.scene.scenes[pageNo].tweens.add({
                targets: frankcacc,
                y: frankcacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankebrow,
                y: frankebrow.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankbhair,
                y: frankbhair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankhead,
                y: frankhead.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankeye,
                y: frankeye.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankeyetop,
                y: frankeyetop.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: franklips,
                y: franklips.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankeblink,
                y: frankeblink.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: frankhair,
                y: frankhair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            frankeblink.setFrame(esarr[0] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 100,
                callback: frankheadanimation11,
                callbackScope: this
            })

            function frankheadanimation1() {
                frankeblink.setFrame(esarr[0])
                t1 = game.scene.scenes[pageNo].time.addEvent({
                    delay: 5000,
                    callback: frankheadanimation1,
                    callbackScope: this
                })
            }
        }

        dracbacc = this.add.sprite(544, 66, 'dracbacc').setOrigin(0, 0)
        dracbbag = this.add.sprite(509, 186, 'dracbbag').setOrigin(0, 0)
        dracbhair = this.add.sprite(501, 75, 'dracbhair').setOrigin(0.5, 0)
        dracbhair.x += parseFloat(dracbhair.width / 2)
        dracbody = this.add.sprite(504, 163, 'dracbody').setOrigin(0, 0)
        drachead = this.add.sprite(549, 70, 'drachead').setOrigin(0, 0)
        dracebrow = this.add.sprite(565, 105, 'dracebrow').setOrigin(0, 0)
        draceyetop = this.add.sprite(572, 110, 'draceyetop').setOrigin(0, 0)

        draceye = this.add.sprite(572, 119, 'draceye').setOrigin(0, 0)
        draclips = this.add.sprite(602, 149, 'draclips').setOrigin(0, 0)
        draceblink = this.add.sprite(574, 122, 'draceblink').setOrigin(0, 0)
        dractop = this.add.sprite(541, 182, 'dractop').setOrigin(0, 0)
        dracbottom = this.add.sprite(503, 296, 'dracbottom').setOrigin(0, 0)
        dracover = this.add.sprite(531, 180, 'dracover').setOrigin(0, 0)
        drachair = this.add.sprite(513, 33, 'drachair').setOrigin(0, 0)
        dracchain = this.add.sprite(582, 177, 'dracchain').setOrigin(0, 0)
        dracstud = this.add.sprite(546, 121, 'dracstud').setOrigin(0, 0)
        drachand = this.add.sprite(602, 303, 'drachand').setOrigin(0, 0)
        drachtop = this.add.sprite(522, 204, 'drachtop').setOrigin(0, 0)
        drachover = this.add.sprite(495, 200, 'drachover').setOrigin(0, 0)
        dracstock = this.add.sprite(530, 388, 'dracstock').setOrigin(0, 0)
        dracacc = this.add.sprite(546, 51, 'dracacc').setOrigin(0, 0)
        dracheadacc = this.add.sprite(546, 51, 'dracacc').setOrigin(0, 0)
        dracmacc = this.add.sprite(546, 51, 'dracacc').setOrigin(0, 0)
        dracglass = this.add.sprite(555, 113, 'dracglass').setOrigin(0, 0)
        dracbag = this.add.sprite(497, 187, 'dracbag').setOrigin(0, 0)
        dracfbag = this.add.sprite(596, 174, 'dracfbag').setOrigin(0, 0)


        dracbottomshade = this.add.sprite(510, 262, 'dracbottomshade').setOrigin(0, 0)
        dractopshade = this.add.sprite(510, 179, 'dractopshade').setOrigin(0, 0)
        dracovershade = this.add.sprite(506, 180, 'dracovershade').setOrigin(0, 0)

        draccacc = this.add.sprite(534, 15, 'draccacc').setOrigin(0, 0)
        level2grp = this.add.container()
        level2grp.add(dracbacc)

        level2grp.add(dracbbag)
        level2grp.add(dracbhair)

        level2grp.add(dracbody)
        level2grp.add(drachead)
        level2grp.add(draceye)
        level2grp.add(draceyetop)
        level2grp.add(draclips)
        level2grp.add(dracebrow)
        level2grp.add(draceblink)

        level2grp.add(dracbottomshade)
        level2grp.add(dractopshade)
        level2grp.add(dracovershade)
        level2grp.add(drachtop)
        level2grp.add(drachover)
        level2grp.add(dracstock)
        level2grp.add(dracbottom)
        level2grp.add(dractop)


        level2grp.add(dracover)
        level2grp.add(dracbag)
        level2grp.add(dracfbag)
        level2grp.add(dracmacc)
        level2grp.add(drachand)
        level2grp.add(dracchain)
        level2grp.add(drachair)
        level2grp.add(dracacc)
        level2grp.add(dracheadacc)
        level2grp.add(dracstud)
        level2grp.add(draccacc)
        level2grp.add(dracglass)




        dractop.setFrame(darr2[0])
        drachtop.setFrame(darr2[0])
        dractopshade.setFrame(darr2[0])
        dracbhair.setFrame(darr2[1])
        drachair.setFrame(darr2[1])
        dracchain.setFrame(darr2[2])
        dracstud.setFrame(darr2[3])
        dracmacc.setFrame(darr2[4])
        dracbottom.setFrame(darr2[6])
        dracbottomshade.setFrame(darr2[6])
        dracover.setFrame(darr2[7])
        drachover.setFrame(darr2[7])
        dracovershade.setFrame(darr2[7])
        dracstock.setFrame(darr2[8])
        //        dracbbag.setFrame(darr2[9])
        dracfbag.setFrame(darr2[9])
        dracbag.setFrame(darr2[9])
        //        dracbacc.setFrame(darr2[10])
        draccacc.setFrame(darr2[10])
        dracglass.setFrame(darr2[12])
        dracheadacc.setFrame(darr2[11])


        if (darr2[7] == 2 && darr2[0] >= 0) {
            dractop.setFrame(darr2[0] + 13)
            drachtop.setFrame(darr2[0] + 13)

        } else if (darr2[7] > 2 || darr2[7] == 1) {
            dractop.setFrame(darr2[0] + 26)

        } else {
            dractop.setFrame(darr2[0])
            drachtop.setFrame(darr2[0])

        }


        if (darr2[7] > 0 && darr2[7] != 2) {
            drachtop.setFrame(0)
        } else if (darr2[7] > 0 && darr2[7] == 2) {
            drachtop.setFrame(darr2[0] + 13)
        } else {
            drachtop.setFrame(darr2[0])
        }
        if (darr2[10] == 8 && darr2[1] >= 0) {
            drachair.setFrame(darr2[1] + 9)
        } else {
            drachair.setFrame(darr2[1])
        }
        if (darr2[11] > 0 && darr2[10] == 8) {
            darr2[10] = 0
            draccacc.setFrame(0)
            dracbacc.setFrame(0)
            drachair.setFrame(darr2[1])
        } else {
            draccacc.setFrame(darr2[10])
            //            dracbacc.setFrame(darr2[10])
        }

        if (darr2[7] > 0 && darr2[9] > 0) {
            dracfbag.setFrame(darr2[7])
        } else {
            dracfbag.setFrame(0)
        }
        if (darr2[10] == 8) {
            dracbacc.setFrame(1)
        } else {
            dracbacc.setFrame(0)
        }
        if (darr2[10] == 8 && darr2[1] >= 0) {
            drachair.setFrame(darr2[1] + 9)
        } else {
            drachair.setFrame(darr2[1])
        }
        if (darr2[10] == 8 && darr2[11] > 0) {
            dracheadacc.setFrame(0)
            darr2[11] = 0
        } else {
            dracheadacc.setFrame(darr2[11])
        }

        level2grp.x = -800
        game.scene.scenes[pageNo].tweens.add({
            targets: dracbhair,
            y: dracbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: drachead,
            y: drachead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draceye,
            y: draceye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draceyetop,
            y: draceyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: draclips,
            y: draclips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draceblink,
            y: draceblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: dracebrow,
            y: dracebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: drachair,
            y: drachair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: dracstud,
            y: dracstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        if (darr2[11] > 0) {
            game.scene.scenes[pageNo].tweens.add({
                targets: dracheadacc,
                y: dracheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: dracbacc,
            y: dracbacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: dracbacktatto,
        //        y: dracbacktatto.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: dracfronttattoo,
        //        y: dracfronttattoo.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: dracglass,
            y: dracglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: draccacc,
            y: draccacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });





        draceblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 150,
            callback: dracheadanimation11,
            callbackScope: this
        })

        function dracheadanimation11() {
            draceblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: dracheadanimation1,
                callbackScope: this
            })
        }

        function dracheadanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: dracstud,
                y: dracstud.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            //         game.scene.scenes[pageNo].tweens.add({
            //        targets: dracacc,
            //        y: dracacc.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            game.scene.scenes[pageNo].tweens.add({
                targets: dracbacc,
                y: dracbacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            if (darr2[11] > 0) {
                game.scene.scenes[pageNo].tweens.add({
                    targets: dracheadacc,
                    y: dracheadacc.y + 2,
                    ease: 'Linear',
                    duration: 100,
                    repeat: 0,
                    yoyo: true,
                });
            }

            //     game.scene.scenes[pageNo].tweens.add({
            //        targets: dracfronttattoo,
            //        y: dracfronttattoo.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            game.scene.scenes[pageNo].tweens.add({
                targets: dracglass,
                y: dracglass.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: draccacc,
                y: draccacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: dracebrow,
                y: dracebrow.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: dracbhair,
                y: dracbhair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: drachead,
                y: drachead.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: draceye,
                y: draceye.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: draceyetop,
                y: draceyetop.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: draclips,
                y: draclips.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: draceblink,
                y: draceblink.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: drachair,
                y: drachair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            draceblink.setFrame(esarr[0] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 150,
                callback: dracheadanimation11,
                callbackScope: this
            })

            function dracheadanimation1() {
                draceblink.setFrame(esarr[0])
                t1 = game.scene.scenes[pageNo].time.addEvent({
                    delay: 5000,
                    callback: dracheadanimation1,
                    callbackScope: this
                })
            }
        }

        clawbacc = this.add.sprite(339, 30, 'clawbacc').setOrigin(0, 0)
        clawbhair = this.add.sprite(273, 50, 'clawbhair').setOrigin(0.5, 0)
        clawbhair.x += parseFloat(clawbhair.width / 2)
        clawbody = this.add.sprite(241, 165, 'clawbody').setOrigin(0, 0)
        clawhead = this.add.sprite(357, 69, 'clawhead').setOrigin(0, 0)
        clawebrow = this.add.sprite(376, 101, 'clawebrow').setOrigin(0, 0)
        claweyetop = this.add.sprite(377, 108, 'claweyetop').setOrigin(0, 0)

        claweye = this.add.sprite(375, 118, 'claweye').setOrigin(0, 0)
        clawlips = this.add.sprite(398, 143, 'clawlips').setOrigin(0, 0)
        claweblink = this.add.sprite(378, 121, 'claweblink').setOrigin(0, 0)
        clawtop = this.add.sprite(279, 165, 'clawtop').setOrigin(0, 0)
        clawbottom = this.add.sprite(266, 261, 'clawbottom').setOrigin(0, 0)
        clawover = this.add.sprite(271, 180, 'clawover').setOrigin(0, 0)
        clawhair = this.add.sprite(306, 30, 'clawhair').setOrigin(0, 0)
        clawchain = this.add.sprite(382, 173, 'clawchain').setOrigin(0, 0)
        clawstud = this.add.sprite(339, 128, 'clawstud').setOrigin(0, 0)
        clawhtop = this.add.sprite(279, 288, 'clawhtop').setOrigin(0, 0)
        clawstock = this.add.sprite(271, 373, 'clawstock').setOrigin(0, 0)
        clawacc = this.add.sprite(198, 23, 'clawacc').setOrigin(0, 0)
        clawheadacc = this.add.sprite(198, 23, 'clawacc').setOrigin(0, 0)
        clawmacc = this.add.sprite(198, 23, 'clawacc').setOrigin(0, 0)
        clawglass = this.add.sprite(366, 110, 'clawglass').setOrigin(0, 0)
        clawbag = this.add.sprite(222, 292, 'clawbag').setOrigin(0, 0)


        clawbottomshade = this.add.sprite(295, 275, 'clawbottomshade').setOrigin(0, 0)
        clawtopshade = this.add.sprite(277, 181, 'clawtopshade').setOrigin(0, 0)
        clawovershade = this.add.sprite(275, 185, 'clawovershade').setOrigin(0, 0)

        clawcacc = this.add.sprite(329, 23, 'clawcacc').setOrigin(0, 0)
        level3grp = this.add.container()
        level3grp.add(clawbacc)

        level3grp.add(clawbhair)

        level3grp.add(clawbody)
        level3grp.add(clawhead)
        level3grp.add(claweye)
        level3grp.add(claweyetop)
        level3grp.add(clawlips)
        level3grp.add(clawebrow)
        level3grp.add(claweblink)
        level3grp.add(clawbottomshade)
        level3grp.add(clawtopshade)
        level3grp.add(clawovershade)
        level3grp.add(clawhtop)
        level3grp.add(clawstock)
        level3grp.add(clawbottom)
        level3grp.add(clawtop)
        level3grp.add(clawover)
        level3grp.add(clawbag)
        level3grp.add(clawmacc)
        level3grp.add(clawchain)
        level3grp.add(clawhair)
        level3grp.add(clawacc)
        level3grp.add(clawheadacc)
        level3grp.add(clawstud)
        level3grp.add(clawcacc)
        level3grp.add(clawglass)


        clawbacc.setFrame(darr3[10])
        clawcacc.setFrame(darr3[10])
        clawbhair.setFrame(darr3[1])
        clawhair.setFrame(darr3[1])
        clawover.setFrame(darr3[7])
        clawovershade.setFrame(darr3[7])
        clawtop.setFrame(darr3[0])
        clawbottom.setFrame(darr3[6])
        clawchain.setFrame(darr3[2])
        clawstud.setFrame(darr3[3])
        clawstock.setFrame(darr3[8])
        clawbag.setFrame(darr3[9])
        clawmacc.setFrame(darr3[4])
        clawheadacc.setFrame(darr3[11])
        clawglass.setFrame(darr3[12])
        clawbottomshade.setFrame(darr3[6])
        clawtopshade.setFrame(darr3[0])
        clawhtop.setFrame(darr3[0])

        if ((darr3[7] > 0) && darr3[0] >= 0) {
            clawtop.setFrame(darr3[0] + 13)
            clawhtop.setFrame(0)
        }
        if ((darr3[10] == 7 || darr3[10] == 8) && darr3[1] >= 0) {
            clawhair.setFrame(darr3[1] + 9)
        } else {
            clawhair.setFrame(darr3[1])
        }
        if (darr3[11] > 0 && darr3[10] == 8) {
            darr3[10] = 0
            clawcacc.setFrame(0)
            clawbacc.setFrame(0)
            clawhair.setFrame(darr3[1])
        } else {
            clawcacc.setFrame(darr3[10])
            clawbacc.setFrame(darr3[10])
        }
        if (darr3[6] == 0 && darr3[7] > 0) {
            clawbottom.setFrame(13)
        } else if (darr3[6] == 2 && darr3[7] > 0) {
            clawbottom.setFrame(14)
        } else if (darr3[6] == 5 && darr3[7] > 0) {
            clawbottom.setFrame(15)
        } else if (darr3[6] == 6 && darr3[7] > 0) {
            clawbottom.setFrame(16)
        } else if (darr3[6] == 9 && darr3[7] > 0) {
            clawbottom.setFrame(17)
        } else if (darr3[6] == 10 && darr3[7] > 0) {
            clawbottom.setFrame(18)
        }
        if ((darr3[10] == 7 || darr3[10] == 8) && darr3[1] >= 0) {
            clawhair.setFrame(darr3[1] + 9)
        } else {
            clawhair.setFrame(darr3[1])
        }
        if (darr3[10] == 8 && darr3[11] > 0) {
            darr3[11] = 0
            clawheadacc.setFrame(0)
        } else {
            clawheadacc.setFrame(darr3[11])
        }

        level3grp.x = -800
        game.scene.scenes[pageNo].tweens.add({
            targets: clawbhair,
            y: clawbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawhead,
            y: clawhead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: claweye,
            y: claweye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: claweyetop,
            y: claweyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: clawlips,
            y: clawlips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: claweblink,
            y: claweblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawebrow,
            y: clawebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawhair,
            y: clawhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawstud,
            y: clawstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: clawacc,
        //        y: clawacc.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawbacc,
            y: clawbacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        if (darr3[11] > 0) {
            game.scene.scenes[pageNo].tweens.add({
                targets: clawheadacc,
                y: clawheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }
        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: clawfronttattoo,
        //        y: clawfronttattoo.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawglass,
            y: clawglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: clawcacc,
            y: clawcacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });





        claweblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 200,
            callback: clawheadanimation11,
            callbackScope: this
        })

        function clawheadanimation11() {
            claweblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: clawheadanimation1,
                callbackScope: this
            })
        }

        function clawheadanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: clawstud,
                y: clawstud.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            //         game.scene.scenes[pageNo].tweens.add({
            //        targets: clawacc,
            //        y: clawacc.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            game.scene.scenes[pageNo].tweens.add({
                targets: clawbacc,
                y: clawbacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });



            if (darr3[11] > 0) {
                game.scene.scenes[pageNo].tweens.add({
                    targets: clawheadacc,
                    y: clawheadacc.y + 2,
                    ease: 'Linear',
                    duration: 100,
                    repeat: 0,
                    yoyo: true,
                });
            }

            //     game.scene.scenes[pageNo].tweens.add({
            //        targets: clawfronttattoo,
            //        y: clawfronttattoo.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            game.scene.scenes[pageNo].tweens.add({
                targets: clawglass,
                y: clawglass.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: clawcacc,
                y: clawcacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: clawebrow,
                y: clawebrow.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: clawbhair,
                y: clawbhair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: clawhead,
                y: clawhead.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: claweye,
                y: claweye.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: claweyetop,
                y: claweyetop.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: clawlips,
                y: clawlips.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: claweblink,
                y: claweblink.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: clawhair,
                y: clawhair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            claweblink.setFrame(esarr[0] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 200,
                callback: clawheadanimation11,
                callbackScope: this
            })

            function clawheadanimation1() {
                claweblink.setFrame(esarr[0])
                t1 = game.scene.scenes[pageNo].time.addEvent({
                    delay: 5000,
                    callback: clawheadanimation1,
                    callbackScope: this
                })
            }
        }


        hopebackhat = this.add.sprite(320, 70, 'hopebackhat').setOrigin(0, 0)

        hopebody = this.add.sprite(321, 152, 'hopebody').setOrigin(0, 0)
        hopehead = this.add.sprite(343, 63, 'hopehead').setOrigin(0, 0)
        hopeebrow = this.add.sprite(363, 106, 'hopeebrow').setOrigin(0, 0)
        hopeeyetop = this.add.sprite(365, 117, 'hopeeyetop').setOrigin(0, 0)

        hopeeye = this.add.sprite(370, 123, 'hopeeye').setOrigin(0, 0)
        hopelips = this.add.sprite(391, 148, 'hopelips').setOrigin(0, 0)
        hopeeblink = this.add.sprite(353, 116, 'hopeeblink').setOrigin(0, 0)
        hopetop = this.add.sprite(345, 173, 'hopetop').setOrigin(0, 0)
        hopebottom = this.add.sprite(296, 280, 'hopebottom').setOrigin(0, 0)
        hopeover = this.add.sprite(310, 174, 'hopeover').setOrigin(0, 0)
        hopehair = this.add.sprite(304, 21, 'hopehair').setOrigin(0, 0)
        hopebhair = this.add.sprite(303, 31, 'hopebhair').setOrigin(0, 0)
        hopechain = this.add.sprite(378, 180, 'hopechain').setOrigin(0, 0)
        hopestud = this.add.sprite(344, 135, 'hopestud').setOrigin(0, 0)
        hopehand = this.add.sprite(333, 179, 'hopehand').setOrigin(0, 0)
        hopeglass = this.add.sprite(356, 114, 'hopeglass').setOrigin(0, 0)
        hopestock = this.add.sprite(321, 393, 'hopestock').setOrigin(0, 0)
        hopebag = this.add.sprite(305, 173, 'hopebag').setOrigin(0, 0)
        hopebbag = this.add.sprite(322, 184, 'hopebbag').setOrigin(0, 0)
        hopebagover = this.add.sprite(406, 178, 'hopebagover').setOrigin(0, 0)

        hopeacc = this.add.sprite(335, 42, 'hopeacc').setOrigin(0, 0)
        hopemacc = this.add.sprite(335, 42, 'hopeacc').setOrigin(0, 0)
        hopehacc = this.add.sprite(335, 42, 'hopeacc').setOrigin(0, 0)
        hopeheadacc = this.add.sprite(321, 18, 'hopeheadacc').setOrigin(0, 0)

        hopebottomshade = this.add.sprite(322, 288, 'hopebottomshade').setOrigin(0, 0)
        hopetopshade = this.add.sprite(329, 174, 'hopetopshade').setOrigin(0, 0)
        hopeovershade = this.add.sprite(314, 178, 'hopeovershade').setOrigin(0, 0)


        hopehtop = this.add.sprite(328, 197, 'hopehtop').setOrigin(0, 0)
        hopehover = this.add.sprite(329, 174, 'hopehover').setOrigin(0, 0)



        level4grp = this.add.container()
        level4grp.add(hopebackhat)
        level4grp.add(hopebhair)
        level4grp.add(hopebbag)
        level4grp.add(hopebody)
        level4grp.add(hopehead)
        level4grp.add(hopeeye)
        level4grp.add(hopeeyetop)
        level4grp.add(hopelips)
        level4grp.add(hopeebrow)
        level4grp.add(hopeeblink)
        level4grp.add(hopeovershade)
        level4grp.add(hopebottomshade)
        level4grp.add(hopetopshade)
        level4grp.add(hopehtop)
        level4grp.add(hopehover)
        level4grp.add(hopestock)
        level4grp.add(hopebottom)
        level4grp.add(hopetop)
        level4grp.add(hopechain)
        level4grp.add(hopeover)
        level4grp.add(hopebag)
        level4grp.add(hopebagover)
        level4grp.add(hopehair)
        level4grp.add(hopeacc)
        level4grp.add(hopemacc)
        level4grp.add(hopehacc)
        level4grp.add(hopehand)
        level4grp.add(hopestud)
        level4grp.add(hopeglass)
        level4grp.add(hopeheadacc)

        level4grp.x = -800

        hopebackhat.setFrame(darr4[10])
        hopehair.setFrame(darr4[1])
        hopeover.setFrame(darr4[7])
        hopehover.setFrame(darr4[7])
        //        hopebagover.setFrame(darr4[7])
        hopeovershade.setFrame(darr4[7])
        hopetop.setFrame(darr4[0])
        hopehtop.setFrame(darr4[0])
        hopebottom.setFrame(darr4[6])
        hopechain.setFrame(darr4[2])
        hopestud.setFrame(darr4[3])
        hopestock.setFrame(darr4[8])
        hopeglass.setFrame(darr4[9])
        hopebag.setFrame(darr4[5])
        hopebottomshade.setFrame(darr4[6])
        hopetopshade.setFrame(darr4[0])
        hopebhair.setFrame(darr4[1])
        hopebbag.setFrame(darr4[5])
        hopeacc.setFrame(darr4[4])
        hopemacc.setFrame(darr4[12])
        hopehacc.setFrame(darr4[11])
        hopeheadacc.setFrame(darr4[10])

        if (darr4[7] > 0) {
            hopetop.setFrame(darr4[0] + 13)
            hopehtop.setFrame(darr4[0] + 13)
        } else {
            hopetop.setFrame(darr4[0])
            hopehtop.setFrame(darr4[0])
        }

        if (darr4[10] == 8) {
            hopehair.setFrame(darr4[1] + 9)
        } else {
            hopehair.setFrame(darr4[1])
        }

        if (darr4[10] == 8 && darr4[1] == 6) {
            hopebhair.setFrame(9)
        } else {
            hopebhair.setFrame(darr4[1])
        }
        if (darr4[4] > 0 && (darr4[5] >= 1 && darr4[5] < 5)) {
            darr4[5] = 0
            hopebag.setFrame(0)
        } else {
            hopebag.setFrame(darr4[5])

        }
        if (darr4[11] == 6 && darr4[10] == 8) {
            hopeheadacc.setFrame(0)
            hopebackhat.setFrame(0)
            hopehair.setFrame(darr4[1])
            darr4[10] = 0
        } else {
            hopeheadacc.setFrame(darr4[10])
            hopebackhat.setFrame(darr4[10])
        }
        if (darr4[5] > 0) {
            darr4[4] = 0
            hopeacc.setFrame(0)
        } else {
            hopeacc.setFrame(darr4[4])

        }

        if (darr4[10] == 8) {
            hopehair.setFrame(darr4[1] + 9)
        } else {
            hopehair.setFrame(darr4[1])
        }

        if (darr4[10] == 8 && darr4[1] == 6) {
            hopebhair.setFrame(9)
        } else {
            hopebhair.setFrame(darr4[1])
        }


        if (darr4[11] == 6 && darr4[10] == 8) {
            hopehacc.setFrame(0)
            darr4[11] = 0
        } else {
            hopehacc.setFrame(darr4[11])

        }

        game.scene.scenes[pageNo].tweens.add({
            targets: hopeebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeeye,
            x: 370,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: hopeeyestart1,
            callbackScope: this
        });

        function hopeeyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                x: 373,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: hopeeyestart2,
                callbackScope: this
            });
        }

        function hopeeyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                x: 370,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: hopeeyestart3,
                callbackScope: this
            });
        }

        function hopeeyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                x: 367,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: hopeeyestart4,
                callbackScope: this
            });
        }

        function hopeeyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                x: 370,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: hopeeyestart1,
                callbackScope: this
            });
        }


        game.scene.scenes[pageNo].tweens.add({
            targets: hopehead,
            y: hopehead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeeye,
            y: hopeeye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeeyetop,
            y: hopeeyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: hopelips,
            y: hopelips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeeblink,
            y: hopeeblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeebrow,
            y: hopeebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopehair,
            y: hopehair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopestud,
            y: hopestud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: hopestock,
        //        y: hopestock.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopebackhat,
            y: hopebackhat.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeheadacc,
            y: hopeheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        if (darr4[4] == 6) {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeacc,
                y: hopeacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }


        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: hopefrontacco,
        //        y: hopefrontacco.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        game.scene.scenes[pageNo].tweens.add({
            targets: hopeglass,
            y: hopeglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: hopehat,
        //        y: hopehat.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });





        hopeeblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 100,
            callback: hopeheadanimation11,
            callbackScope: this
        })

        function hopeheadanimation11() {
            hopeeblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: hopeheadanimation1,
                callbackScope: this
            })
        }

        function hopeheadanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: hopestud,
                y: hopestud.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            //         game.scene.scenes[pageNo].tweens.add({
            //        targets: hopestock,
            //        y: hopestock.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopebackhat,
                y: hopebackhat.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeheadacc,
                y: hopeheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            if (darr4[4] == 6) {
                game.scene.scenes[pageNo].tweens.add({
                    targets: hopeacc,
                    y: hopeacc.y + 2,
                    ease: 'Linear',
                    duration: 100,
                    repeat: 0,
                    yoyo: true,
                });
            }
            //     game.scene.scenes[pageNo].tweens.add({
            //        targets: hopefrontacco,
            //        y: hopefrontacco.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeglass,
                y: hopeglass.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            //        game.scene.scenes[pageNo].tweens.add({
            //            targets: hopehat,
            //            y: hopehat.y + 2,
            //            ease: 'Linear',
            //            duration: 100,
            //            repeat: 0,
            //            yoyo: true,
            //        });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeebrow,
                y: hopeebrow.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: hopehead,
                y: hopehead.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeye,
                y: hopeeye.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeyetop,
                y: hopeeyetop.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: hopelips,
                y: hopelips.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopeeblink,
                y: hopeeblink.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: hopehair,
                y: hopehair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            hopeeblink.setFrame(esarr[0] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 100,
                callback: hopeheadanimation11,
                callbackScope: this
            })

            function hopeheadanimation1() {
                hopeeblink.setFrame(esarr[0])
                t1 = game.scene.scenes[pageNo].time.addEvent({
                    delay: 5000,
                    callback: hopeheadanimation1,
                    callbackScope: this
                })
            }
        }


        jiminbhair = this.add.sprite(44, 67, 'jiminbhair').setOrigin(0, 0)
        jiminbacc = this.add.sprite(80, 21, 'jiminbacc').setOrigin(0, 0)


        jiminbody = this.add.sprite(35, 163, 'jiminbody').setOrigin(0, 0)
        jiminhead = this.add.sprite(90, 69, 'jiminhead').setOrigin(0, 0)
        jiminebrow = this.add.sprite(101, 113, 'jiminebrow').setOrigin(0, 0)
        jimineyetop = this.add.sprite(105, 121, 'jimineyetop').setOrigin(0, 0)

        jimineye = this.add.sprite(117, 137, 'jimineye').setOrigin(0, 0)
        jiminlips = this.add.sprite(123, 157, 'jiminlips').setOrigin(0, 0)
        jimineblink = this.add.sprite(98, 125, 'jimineblink').setOrigin(0, 0)
        jimintop = this.add.sprite(69, 184, 'jimintop').setOrigin(0, 0)
        jiminbottom = this.add.sprite(30, 296, 'jiminbottom').setOrigin(0, 0)
        jiminover = this.add.sprite(63, 180, 'jiminover').setOrigin(0, 0)
        jiminhandover = this.add.sprite(71, 266, 'jiminhandover').setOrigin(0, 0)
        jiminhandtop = this.add.sprite(86, 282, 'jiminhandtop').setOrigin(0, 0)
        jiminhand = this.add.sprite(73, 271, 'jiminhand').setOrigin(0, 0)
        jiminhair = this.add.sprite(39, 22, 'jiminhair').setOrigin(0, 0)
        jiminchain = this.add.sprite(95, 184, 'jiminchain').setOrigin(0, 0)
        jiminstud = this.add.sprite(83, 131, 'jiminstud').setOrigin(0, 0)
        jiminglass = this.add.sprite(93, 114, 'jiminglass').setOrigin(0, 0)
        jiminstock = this.add.sprite(39, 392, 'jiminstock').setOrigin(0, 0)
        jiminbag = this.add.sprite(55, 417, 'jiminbag').setOrigin(0, 0)
        jiminacc = this.add.sprite(70, 60, 'jiminacc').setOrigin(0, 0)
        jiminhacc = this.add.sprite(70, 60, 'jiminacc').setOrigin(0, 0)
        jiminmacc = this.add.sprite(70, 60, 'jiminacc').setOrigin(0, 0)
        jiminheadacc = this.add.sprite(71, 31, 'jiminheadacc').setOrigin(0, 0)


        jiminbottomshade = this.add.sprite(40, 297, 'jiminbottomshade').setOrigin(0, 0)
        jimintopshade = this.add.sprite(69, 191, 'jimintopshade').setOrigin(0, 0)
        jiminovershade = this.add.sprite(89, 193, 'jiminovershade').setOrigin(0, 0)


        jiminhairshade = this.add.sprite(94, 81, 'jiminhairshade').setOrigin(0, 0)




        level5grp = this.add.container()
        level5grp.add(jiminbacc)
        level5grp.add(jiminbhair)
        level5grp.add(jiminbody)
        level5grp.add(jiminhead)
        level5grp.add(jimineye)
        level5grp.add(jimineyetop)
        level5grp.add(jiminlips)
        level5grp.add(jiminebrow)
        level5grp.add(jimineblink)
        level5grp.add(jiminbottomshade)
        level5grp.add(jimintopshade)
        level5grp.add(jiminovershade)
        level5grp.add(jiminhairshade)
        level5grp.add(jiminstock)
        level5grp.add(jiminbottom)
        level5grp.add(jimintop)
        level5grp.add(jiminover)

        level5grp.add(jiminmacc)
        level5grp.add(jiminacc)
        level5grp.add(jiminhand)
        level5grp.add(jiminhandtop)
        level5grp.add(jiminhandover)
        level5grp.add(jiminchain)
        level5grp.add(jiminhair)
        level5grp.add(jiminbag)
        level5grp.add(jiminstud)
        level5grp.add(jiminglass)
        level5grp.add(jiminheadacc)

        level5grp.add(jiminhacc)





        jiminbhair.setFrame(darr5[1])
        jiminhair.setFrame(darr5[1])
        jiminhairshade.setFrame(darr5[1])
        jiminover.setFrame(darr5[7])
        jiminhandover.setFrame(darr5[7])
        jiminovershade.setFrame(darr5[7])
        jimintop.setFrame(darr5[0])
        jiminhandtop.setFrame(darr5[0])
        jimintopshade.setFrame(darr5[0])
        jiminbottom.setFrame(darr5[6])
        jiminbottomshade.setFrame(darr5[6])
        jiminchain.setFrame(darr5[2])
        jiminstud.setFrame(darr5[3])
        jiminstock.setFrame(darr5[8])
        jiminacc.setFrame(darr5[4])
        jiminhacc.setFrame(darr5[11])
        jiminmacc.setFrame(darr5[12])
        jiminbacc.setFrame(darr5[10])
        jiminheadacc.setFrame(darr5[10])
        jiminglass.setFrame(darr5[9])
        jiminbag.setFrame(darr5[5])



        if (darr5[7] > 0) {
            jiminhandtop.setFrame(darr5[0] + 13)
            jimintop.setFrame(darr5[0] + 13)
        } else {
            jiminhandtop.setFrame(darr5[0])
            jimintop.setFrame(darr5[0])

        }
        if (darr5[10] == 7 || darr5[10] == 8) {
            jiminhair.setFrame(darr5[1] + 9)
        } else {
            jiminhair.setFrame(darr5[1])
        }

        if (darr5[10] == 8 && darr5[11] > 0) {
            darr5[10] = 0
            jiminheadacc.setFrame(0)
            jiminbacc.setFrame(0)
            jiminhair.setFrame(darr5[1])
        } else {
            jiminheadacc.setFrame(darr5[10])
            jiminbacc.setFrame(darr5[10])
        }
        if (darr5[5] > 0) {
            jiminhand.setFrame(1)
        } else {
            jiminhand.setFrame(0)
        }

        if (darr5[12] == 6 && darr5[5] > 0) {
            jiminbag.setFrame(0)
            jiminhand.setFrame(0)
            darr5[5] = 0
        } else {
            jiminbag.setFrame(darr5[5])

        }
        if (darr5[12] == 6 && darr5[5] > 0) {
            jiminmacc.setFrame(0)
            darr5[12] = 0
        } else {
            jiminmacc.setFrame(darr5[12])

        }
        if (darr5[10] == 8 && darr5[11] > 0) {
            darr5[11] = 0
            jiminhacc.setFrame(0)
        } else {
            jiminhacc.setFrame(darr5[11])
            jiminhair.setFrame(darr5[1])
        }




        level5grp.x = -800
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jimineye,
            x: 117,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: jimineyestart1,
            callbackScope: this
        });

        function jimineyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                x: 120,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: jimineyestart2,
                callbackScope: this
            });
        }

        function jimineyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                x: 117,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: jimineyestart3,
                callbackScope: this
            });
        }

        function jimineyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                x: 114,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: jimineyestart4,
                callbackScope: this
            });
        }

        function jimineyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                x: 117,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: jimineyestart1,
                callbackScope: this
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminhead,
            y: jiminhead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jimineye,
            y: jimineye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jimineyetop,
            y: jimineyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: jiminlips,
            y: jiminlips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jimineblink,
            y: jimineblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminebrow,
            y: jiminebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminhair,
            y: jiminhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminstud,
            y: jiminstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminglass,
            y: jiminglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminbacc,
            y: jiminbacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: jiminheadacc,
            y: jiminheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: jiminbackacc,
        //        y: jiminbackacc.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        if (darr5[11] == 2) {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminhacc,
                y: jiminhacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }

        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: jiminbag,
        //        y: jiminbag.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: jiminhat,
        //        y: jiminhat.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });





        jimineblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 150,
            callback: jiminheadanimation11,
            callbackScope: this
        })

        function jiminheadanimation11() {
            jimineblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: jiminheadanimation1,
                callbackScope: this
            })
        }

        function jiminheadanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminstud,
                y: jiminstud.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminglass,
                y: jiminglass.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminheadacc,
                y: jiminheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminbacc,
                y: jiminbacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            if (darr5[11] == 2) {
                game.scene.scenes[pageNo].tweens.add({
                    targets: jiminhacc,
                    y: jiminhacc.y + 2,
                    ease: 'Linear',
                    duration: 100,
                    repeat: 0,
                    yoyo: true,
                });
            }
            //     game.scene.scenes[pageNo].tweens.add({
            //        targets: jiminbag,
            //        y: jiminbag.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            //        game.scene.scenes[pageNo].tweens.add({
            //            targets: jiminhat,
            //            y: jiminhat.y + 2,
            //            ease: 'Linear',
            //            duration: 100,
            //            repeat: 0,
            //            yoyo: true,
            //        });
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminebrow,
                y: jiminebrow.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: jiminhead,
                y: jiminhead.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineye,
                y: jimineye.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineyetop,
                y: jimineyetop.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: jiminlips,
                y: jiminlips.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jimineblink,
                y: jimineblink.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: jiminhair,
                y: jiminhair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            jimineblink.setFrame(esarr[0] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 150,
                callback: jiminheadanimation11,
                callbackScope: this
            })

            function jiminheadanimation1() {
                jimineblink.setFrame(esarr[0])
                t1 = game.scene.scenes[pageNo].time.addEvent({
                    delay: 5000,
                    callback: jiminheadanimation1,
                    callbackScope: this
                })
            }
        }


        vbhair = this.add.sprite(521, 86, 'vbhair').setOrigin(0, 0)

        vbody = this.add.sprite(521, 147, 'vbody').setOrigin(0, 0)
        vhead = this.add.sprite(584, 58, 'vhead').setOrigin(0, 0)
        vebrow = this.add.sprite(604, 100, 'vebrow').setOrigin(0, 0)
        veyetop = this.add.sprite(608, 108, 'veyetop').setOrigin(0, 0)

        veye = this.add.sprite(615, 116, 'veye').setOrigin(0, 0)
        vlips = this.add.sprite(633, 143, 'vlips').setOrigin(0, 0)
        veblink = this.add.sprite(604, 111, 'veblink').setOrigin(0, 0)
        vtop = this.add.sprite(586, 168, 'vtop').setOrigin(0, 0)
        vhtop = this.add.sprite(603, 174, 'vhtop').setOrigin(0, 0)
        vbhtop = this.add.sprite(557, 276, 'vbhtop').setOrigin(0, 0)
        vbottom = this.add.sprite(512, 291, 'vbottom').setOrigin(0, 0)
        vover = this.add.sprite(544, 169, 'vover').setOrigin(0, 0)
        vhover = this.add.sprite(604, 174, 'vhover').setOrigin(0, 0)
        vbhover = this.add.sprite(551, 200, 'vbhover').setOrigin(0, 0)
        vhair = this.add.sprite(521, 19, 'vhair').setOrigin(0, 0)
        vhand = this.add.sprite(593, 192, 'vhand').setOrigin(0, 0)
        vchain = this.add.sprite(631, 179, 'vchain').setOrigin(0, 0)
        vstud = this.add.sprite(585, 109, 'vstud').setOrigin(0, 0)
        vglass = this.add.sprite(592, 102, 'vglass').setOrigin(0, 0)

        vstock = this.add.sprite(539, 381, 'vstock').setOrigin(0, 0)
        vbag = this.add.sprite(540, 431, 'vbag').setOrigin(0, 0)
        vacc = this.add.sprite(510, 42, 'vacc').setOrigin(0, 0)
        vhacc = this.add.sprite(510, 42, 'vacc').setOrigin(0, 0)
        vmacc = this.add.sprite(510, 42, 'vacc').setOrigin(0, 0)
        vheadacc = this.add.sprite(568, 21, 'vheadacc').setOrigin(0, 0)
        vbheadacc = this.add.sprite(564, 77, 'vbheadacc').setOrigin(0, 0)


        vbottomshade = this.add.sprite(542, 380, 'vbottomshade').setOrigin(0, 0)
        vtopshade = this.add.sprite(551, 167, 'vtopshade').setOrigin(0, 0)
        vhtopshade = this.add.sprite(610, 255, 'vhtopshade').setOrigin(0, 0)
        vovershade = this.add.sprite(543, 172, 'vovershade').setOrigin(0, 0)
        vhovershade = this.add.sprite(604, 306, 'vhovershade').setOrigin(0, 0)


        level6grp = this.add.container()
        level6grp.add(vbheadacc)
        level6grp.add(vbhair)
        level6grp.add(vbody)
        level6grp.add(vhead)
        level6grp.add(veye)
        level6grp.add(veyetop)
        level6grp.add(vlips)
        level6grp.add(vebrow)
        level6grp.add(veblink)
        level6grp.add(vbottomshade)
        level6grp.add(vtopshade)
        level6grp.add(vovershade)
        level6grp.add(vstock)
        level6grp.add(vbhtop)
        level6grp.add(vbhover)
        level6grp.add(vbottom)
        level6grp.add(vtop)
        level6grp.add(vover)
        level6grp.add(vhand)
        level6grp.add(vhtopshade)
        level6grp.add(vhovershade)
        level6grp.add(vhtop)
        level6grp.add(vhover)
        level6grp.add(vbag)
        level6grp.add(vchain)
        level6grp.add(vhair)
        level6grp.add(vstud)
        level6grp.add(vglass)
        level6grp.add(vhacc)
        level6grp.add(vmacc)
        level6grp.add(vacc)
        level6grp.add(vheadacc)


        vbheadacc.setFrame(darr6[10])
        vheadacc.setFrame(darr6[10])
        vhair.setFrame(darr6[1])
        vbhair.setFrame(darr6[1])
        vover.setFrame(darr6[7])
        vhover.setFrame(darr6[7])
        vbhover.setFrame(darr6[7])
        vovershade.setFrame(darr6[7])
        vhovershade.setFrame(darr6[7])
        vtop.setFrame(darr6[0])
        vhtop.setFrame(darr6[0])
        vbhtop.setFrame(darr6[0])
        vtopshade.setFrame(darr6[0])
        vhtopshade.setFrame(darr6[0])
        vbottom.setFrame(darr6[6])
        vbottomshade.setFrame(darr6[6])
        vchain.setFrame(darr6[2])
        vstud.setFrame(darr6[3])
        vstock.setFrame(darr6[8])
        vacc.setFrame(darr6[4])
        vglass.setFrame(darr6[9])
        vbag.setFrame(darr6[5])
        vhacc.setFrame(darr6[11])
        vmacc.setFrame(darr6[12])


        if (darr6[7] > 0) {
            vtop.setFrame(darr6[0] + 13)
        } else {
            vtop.setFrame(darr6[0])
        }

        if (darr6[7] > 0 && (darr6[7] == 1 || darr6[7] == 5)) {
            vhtop.setFrame(darr6[0] + 13)
        } else if (darr6[7] > 0 && darr6[7] == 2) {
            vhtop.setFrame(darr6[0] + 26)
        } else if (darr6[7] > 0 && darr6[7] == 3) {
            vhtop.setFrame(darr6[0] + 39)
        } else if (darr6[7] > 0 && (darr6[7] == 4 || darr6[7] == 6 || darr6[7] == 7)) {
            vhtop.setFrame(darr6[0] + 52)
        } else if (darr6[7] > 0 && darr6[7] == 8) {
            vhtop.setFrame(darr6[0] + 65)
        } else {
            vhtop.setFrame(darr6[0])
        }
        console.log(darr6[0])

        if (darr6[7] == 1 || darr6[7] == 2 || darr6[7] == 4 || darr6[7] == 5 || darr6[7] == 6 || darr6[7] == 7) {
            vbhtop.setFrame(darr6[0] + 13)
        } else {
            vbhtop.setFrame(darr6[0])
        }
        if (darr6[10] == 8 && darr6[10] > 0) {
            vhair.setFrame(darr6[1] + 9)
        } else if (darr6[10] == 8 && darr6[1] == 0 && darr6[10] > 0) {
            vhair.setFrame(darr6[1] + 9)
            vbhair.setFrame(9)
        } else {
            vhair.setFrame(darr6[1])
            vbhair.setFrame(darr6[1])

        }
        if (darr6[11] > 0 && darr6[10] == 8) {
            darr6[10] = 0
            vheadacc.setFrame(0)
            vbheadacc.setFrame(0)
            vhair.setFrame(darr6[1])
        } else {
            vheadacc.setFrame(darr6[10])
            vbheadacc.setFrame(darr6[10])
        }
        if (darr6[5] > 0 && darr6[12] > 0) {
            darr6[5] = 0
            vbag.setFrame(0)
            vhand.setFrame(0)
        } else {
            vbag.setFrame(darr6[5])
        }
        if (darr6[5] > 0 && (darr6[12] == 2 || darr6[12] == 4)) {
            darr6[12] = 0
            vmacc.setFrame(0)
        } else {
            vmacc.setFrame(darr6[12])
        }

        if (darr6[5] > 0) {
            vhand.setFrame(1)
        } else {
            vhand.setFrame(0)
        }
        if (darr6[10] == 8 && darr6[10] > 0) {
            vhair.setFrame(darr6[1] + 9)
        } else if (darr6[10] == 8 && darr6[1] == 0 && darr6[10] > 0) {
            vhair.setFrame(darr6[1] + 9)
            vbhair.setFrame(9)
        } else {
            vhair.setFrame(darr6[1])
            vbhair.setFrame(darr6[1])

        }

        if (darr6[10] == 8 && darr6[11] == 3) {
            darr6[11] = 0
            vhacc.setFrame(0)
        } else {
            vhacc.setFrame(darr6[11])
        }

        level6grp.x = -800
        game.scene.scenes[pageNo].tweens.add({
            targets: vebrow,
            angle: -2,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: veye,
            x: 615,
            ease: 'Linear',
            duration: 500,
            delay: 4000,
            onComplete: veyestart1,
            callbackScope: this
        });

        function veyestart1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                x: 618,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: veyestart2,
                callbackScope: this
            });
        }

        function veyestart2() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                x: 615,
                ease: 'Linear',
                duration: 500,
                delay: 5000,
                onComplete: veyestart3,
                callbackScope: this
            });
        }

        function veyestart3() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                angle: 0,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                x: 612,
                ease: 'Linear',
                duration: 500,
                delay: 2000,
                onComplete: veyestart4,
                callbackScope: this
            });
        }

        function veyestart4() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                angle: -2,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                x: 615,
                ease: 'Linear',
                duration: 500,
                delay: 4000,
                onComplete: veyestart1,
                callbackScope: this
            });
        }
        game.scene.scenes[pageNo].tweens.add({
            targets: vhead,
            y: vhead.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: veye,
            y: veye.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: veyetop,
            y: veyetop.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });

        game.scene.scenes[pageNo].tweens.add({
            targets: vlips,
            y: vlips.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: veblink,
            y: veblink.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vebrow,
            y: vebrow.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vhair,
            y: vhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vbhair,
            y: vbhair.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vstud,
            y: vstud.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vglass,
            y: vglass.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vheadacc,
            y: vheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        game.scene.scenes[pageNo].tweens.add({
            targets: vbheadacc,
            y: vbheadacc.y + 2,
            ease: 'Linear',
            duration: 100,
            repeat: 0,
            yoyo: true,
        });
        //    game.scene.scenes[pageNo].tweens.add({
        //        targets: vbackacc,
        //        y: vbackacc.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });
        if (darr6[11] == 3) {
            game.scene.scenes[pageNo].tweens.add({
                targets: vhacc,
                y: vhacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
        }
        //     game.scene.scenes[pageNo].tweens.add({
        //        targets: vbag,
        //        y: vbag.y + 2,
        //        ease: 'Linear',
        //        duration: 100,
        //        repeat: 0,
        //        yoyo: true,
        //    });






        veblink.setFrame(esarr[0] + 1)
        t1 = game.scene.scenes[pageNo].time.addEvent({
            delay: 200,
            callback: vheadanimation11,
            callbackScope: this
        })

        function vheadanimation11() {
            veblink.setFrame(esarr[0])
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 5000,
                callback: vheadanimation1,
                callbackScope: this
            })
        }

        function vheadanimation1() {
            game.scene.scenes[pageNo].tweens.add({
                targets: vstud,
                y: vstud.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            //         game.scene.scenes[pageNo].tweens.add({
            //        targets: vstock,
            //        y: vstock.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            game.scene.scenes[pageNo].tweens.add({
                targets: vheadacc,
                y: vheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: vbheadacc,
                y: vbheadacc.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            //    game.scene.scenes[pageNo].tweens.add({
            //        targets: vbackacc,
            //        y: vbackacc.y + 2,
            //        ease: 'Linear',
            //        duration: 100,
            //        repeat: 0,
            //        yoyo: true,
            //    });
            if (darr6[11] == 3) {
                game.scene.scenes[pageNo].tweens.add({
                    targets: vhacc,
                    y: vhacc.y + 2,
                    ease: 'Linear',
                    duration: 100,
                    repeat: 0,
                    yoyo: true,
                });
            }

            game.scene.scenes[pageNo].tweens.add({
                targets: vglass,
                y: vglass.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: vebrow,
                y: vebrow.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: vhead,
                y: vhead.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veye,
                y: veye.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veyetop,
                y: veyetop.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });

            game.scene.scenes[pageNo].tweens.add({
                targets: vlips,
                y: vlips.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: veblink,
                y: veblink.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: vhair,
                y: vhair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            game.scene.scenes[pageNo].tweens.add({
                targets: vbhair,
                y: vbhair.y + 2,
                ease: 'Linear',
                duration: 100,
                repeat: 0,
                yoyo: true,
            });
            veblink.setFrame(esarr[0] + 1)
            t1 = game.scene.scenes[pageNo].time.addEvent({
                delay: 200,
                callback: vheadanimation11,
                callbackScope: this
            })

            function vheadanimation1() {
                veblink.setFrame(esarr[0])
                t1 = game.scene.scenes[pageNo].time.addEvent({
                    delay: 5000,
                    callback: vheadanimation1,
                    callbackScope: this
                })
            }
        }

        replay2 = this.add.sprite(739.4, 540.05, 'replay2').setOrigin(0.5, 0.5).setInteractive({
            pixelPerfect: true,
            useHandCursor: true
        })
        anim = game.scene.scenes[pageNo].anims.create({
            key: 'replay2',
            frames: game.scene.scenes[pageNo].anims.generateFrameNumbers('replay2', {
                start: 0,
                end: 9
            }),
            frameRate: 24,
        });
        replay2.anims.load('replay2')


        level5grp.x = 250
        level3grp.x = 200
        level1grp.x = -30
        level2grp.x = -230
        level4grp.x = -250
        level6grp.x = 30



        enddollcontainer = this.add.container()



        enddollcontainer.add(level2grp)
        enddollcontainer.add(level5grp)
        enddollcontainer.add(level4grp)
        enddollcontainer.add(level3grp)
        enddollcontainer.add(level6grp)
        enddollcontainer.add(level1grp)

        enddollcontainer.x = safeArea.x - 150


        level1grp.visible = false
        level2grp.visible = false
        level3grp.visible = false
        level4grp.visible = false
        level5grp.visible = false
        level6grp.visible = false

        replay2.setScale(0)
        logomutefun()

        savecontainer = this.add.container()
        savecontainer.add(replay2)
        savecontainer.add(clickmute)
        savecontainer.add(soundmute)

        transitionOut()
        this.load.on('complete', function () {
            loadFinish = true;

        });
        this.load.start();
        resize = () => {
            safeArea.x = this.cameras.main.width / 2 - +this.game.config.width / 2
            safeArea.y = this.cameras.main.height - +this.game.config.height


        }
        endbackground.x = safeArea.x - 300
        replay2.x = game.context.drawingBufferWidth - 71.6
        this.scale.on('resize', (gameSize, baseSize, displaySize, resolution) => {
            this.cameras.resize(gameSize.width, gameSize.height)
            resize()
            endbackground.x = safeArea.x - 300



            replay2.x = game.context.drawingBufferWidth - 71.6

            level5grp.x = 250
            level3grp.x = 200
            level1grp.x = -30
            level2grp.x = -230
            level4grp.x = -250
            level6grp.x = 10





            enddollcontainer.x = safeArea.x
            

            clickmute.x = game.context.drawingBufferWidth - 102.25
            soundmute.x = game.context.drawingBufferWidth - 42.25

            if (dollIn) {
                trans.x = safeArea.x + 400
            }

        })

        resize()
    },
    update: function () {
        resize()
    },
});


function endscreenstart() {
    setTimeout(enddollanimation, 300)
    setTimeout(endbtnanimation, 800)

    function endbtnanimation() {


        game.scene.scenes[pageNo].tweens.add({
            targets: replay2,
            scaleX: 1,
            scaleY: 1,
            ease: 'Back',
            duration: 300,

        });

    }

    function enddollanimation() {
        level1grp.visible = true
        level2grp.visible = true
        level3grp.visible = true
        level4grp.visible = false
        level5grp.visible = false
        level6grp.visible = false

        playsoundeffects('dollin');
        game.scene.scenes[pageNo].tweens.add({
            targets: enddollcontainer,
            x: safeArea.x,
            ease: 'Back.easeOut',
            duration: 500,
            onComplete: enddollanimation1,
            callbackScope: this
        });
    }

    function enddollanimation1() {
        enddollcontainer.x = safeArea.x
        game.scene.scenes[pageNo].tweens.add({
            targets: enddollcontainer,
            x: -1000,
            ease: 'Back.easeIn',
            duration: 500,
            delay: 2500,
            onComplete: enddollanimation2,
            callbackScope: this
        });
    }

    function enddollanimation2() {
        level1grp.visible = false
        level2grp.visible = false
        level3grp.visible = false
        level4grp.visible = true
        level5grp.visible = true
        level6grp.visible = true

        playsoundeffects('dollin');
        game.scene.scenes[pageNo].tweens.add({
            targets: enddollcontainer,
            x: safeArea.x,
            ease: 'Back.easeOut',
            duration: 500,
            onComplete: enddollanimation3,
            callbackScope: this
        });
    }

    function enddollanimation3() {
        enddollcontainer.x = safeArea.x
        game.scene.scenes[pageNo].tweens.add({
            targets: enddollcontainer,
            x: -1000,
            ease: 'Back.easeIn',
            duration: 500,
            delay: 2500,
            onComplete: enddollanimation,
            callbackScope: this
        });
    }









    replay2.on('pointerover', replay2overstart)
    replay2.on('pointerout', replay2outstart)
    replay2.on('pointerdown', replay2downstart)
    replay2.on('pointerup', replay2upstart)

    function replay2overstart() {
        replay2.anims.play('replay2')

    }

    function replay2outstart() {
        replay2.anims.stop('replay2')
    }

    function replay2downstart() {
        if (!startgame13 && loadFinish) {
            startgame13 = true
            playsoundeffects('clickss')
            replay2.anims.stop('replay2')
            replay2.setFrame(10)

            transitionIn()
        }

    }

    function replay2upstart() {}


}



const config = {
    backgroundColor: '#ffffff',
    parent: 'theGame',
    scale: {
        mode: Phaser.Scale.NONE,
        width: DEFAULT_WIDTH,
        height: DEFAULT_HEIGHT
    },
    plugins: {
        scene: [
            {
                key: 'SpinePlugin',
                plugin: window.SpinePlugin,
                sceneKey: 'spine'
      }
    ]
    },
    height: DEFAULT_HEIGHT,
    scene: [bootstate, initialloader, titlescreen, storyline, levelselect, level1, level2, level3, level4, level5, level6, level7, thumb, endscreen],
}

window.addEventListener('load', () => {
    game = new Phaser.Game(config)

    const resize = () => {
        const w = window.innerWidth
        const h = window.innerHeight

        let width = DEFAULT_WIDTH
        let height = DEFAULT_HEIGHT
        let maxWidth = MAX_WIDTH
        let maxHeight = MAX_HEIGHT
        let scaleMode = SCALE_MODE

        let scale = Math.min(w / width, h / height)
        let newWidth = Math.min(w / scale, maxWidth)
        let newHeight = Math.min(h / scale, maxHeight)

        let defaultRatio = DEFAULT_WIDTH / DEFAULT_HEIGHT
        let maxRatioWidth = MAX_WIDTH / DEFAULT_HEIGHT
        let maxRatioHeight = DEFAULT_WIDTH / MAX_HEIGHT

        let smooth = 1
        game.scale.resize(newWidth * smooth, newHeight * smooth)
        game.canvas.style.width = newWidth * scale + 'px'
        game.canvas.style.marginTop = `${(h - newHeight * scale) / 2}px`
        game.canvas.style.marginLeft = `${(w - newWidth * scale) / 2}px`
    }
    window.addEventListener('resize', event => {
        resize()
    })
    resize()
})
