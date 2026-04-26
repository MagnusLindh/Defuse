import MovingPlatform from "./moving-platform.js";

export default class MainScene extends Phaser.Scene {
  preload() {
    this.load.tilemapTiledJSON("map", "../assets/tilemaps/simple-map-collision-mapped.json");
    this.load.image(
      "kenney-tileset-64px-extruded",
      "../assets/tilesets/kenney-tileset-64px-extruded.png"
    );
    this.load.image("block", "../assets/images/block.png");
    this.load.image("platform", "../assets/images/platform.png");
    this.load.image("bomb", "../assets/images/bomb.png");
    this.load.audio("wow", "../assets/sounds/wow.mp3");

    // An atlas is a way to pack multiple images together into one texture. For more info see:
    //  https://labs.phaser.io/view.html?src=src/animation/texture%20atlas%20animation.js
    // If you don't use an atlas, you can do the same thing with a spritesheet, see:
    //  https://labs.phaser.io/view.html?src=src/animation/single%20sprite%20sheet.js
    this.load.atlas("emoji", "../assets/atlases/emoji.png", "../assets/atlases/emoji.json");
  }

  create() {
    const map = this.make.tilemap({ key: "map" });
    const tileset = map.addTilesetImage("kenney-tileset-64px-extruded");
    const backLayer = map.createLayer("Background", tileset, 0, 0);
    const groundLayer = map.createLayer("Ground", tileset, 0, 0);
    const lavaLayer = map.createLayer("Lava", tileset, 0, 0);

    // Set colliding tiles before converting the layer to Matter bodies
    groundLayer.setCollisionByProperty({ collides: true });
    lavaLayer.setCollisionByProperty({ collides: true });

    // cursor keys
    this.cursors = this.input.keyboard.createCursorKeys();

    // Get the layers registered with Matter. Any colliding tiles will be given a Matter body. We
    // haven't mapped our collision shapes in Tiled so each colliding tile will get a default
    // rectangle body (similar to AP).
    this.matter.world.convertTilemapLayer(groundLayer);
    this.matter.world.convertTilemapLayer(lavaLayer);

    // Create a physics-enabled image
    this.player = this.matter.add.image(100, 50, "emoji", "1f92c");
    // Change it's body to a circle and configure its body parameters
    this.player.setCircle(this.player.width / 2,{ restitution: 0, friction: 1, frictionAir: 0.01, density: 0.001 });
    this.player.setScale(1);

    const camera = this.cameras.main;
    camera.startFollow(this.player);
    camera.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

    // Add crates from the "Crates" object layer created in Tiled
    map.getObjectLayer("Crates").objects.forEach((crateObject) => {
      const { x, y, width, height } = crateObject;

      // Tiled origin for coordinate system is (0, 1), but we want (0.5, 0.5)
      this.matter.add
        .image(x + width / 2, y - height / 2, "block")
        .setBody({ shape: "rectangle", density: 0.001 });
    });

    // Add platforms from the "Platforms" object layer created in Tiled
    map.getObjectLayer("Platforms").objects.forEach((crateObject) => {
      const { x, y, width, height } = crateObject;

      // Tiled origin for coordinate system is (0, 1), but we want (0.5, 0.5)
      this.platform = new MovingPlatform(this, x + width, y - height / 2, 'platform', {
        isStatic: true
      })
  
      this.platform.moveVertically()
    });

    // Add bombs from the "Bombs" object layer created in Tiled
    this.bombs = 0;
    map.getObjectLayer("Bombs").objects.forEach((bombObject) => {
      this.bombs++;
      const { x, y, width, height } = bombObject;

      // Tiled origin for coordinate system is (0, 1), but we want (0.5, 0.5)
      const bomb = this.matter.add
        .image(x + width / 2, y - height / 2, "bomb")
        .setBody({ shape: "circle"})
        .setSensor(true)
        .setStatic(true);
      this.matterCollision.addOnCollideStart({
        objectA: this.player.body,
        objectB: bomb.body,
        callback: ({ gameObjectA, gameObjectB }) => {
          // gameObjectA.setTint(0xff0000); // player
          gameObjectB.destroy();
          this.bombs--;
          this.bombText.setText('Bombs: ' + this.bombs);
          zzfx(...[,,218,.03,.02,.18,1,1.6,,,482,.05,.03,,,,,.54,.01,,-1157]); // Pickup 159
        },
        context: this
      });
    });

    // Create a sensor at the rectangle object created in Tiled (under the "Sensors" layer)
    const rect = map.findObject("Sensors", obj => obj.name === "Celebration");
    const celebrateSensor = this.matter.add.rectangle(
      rect.x + rect.width / 2,
      rect.y + rect.height / 2,
      rect.width,
      rect.height,
      {
        isSensor: true, // It shouldn't physically interact with other bodies
        isStatic: true // It shouldn't move
      }
    );
    
    this.unsubscribeCelebrate = this.matterCollision.addOnCollideStart({
      objectA: this.player.body,
      objectB: celebrateSensor,
      callback: this.onPlayerWin,
      context: this
    });

    // text
    this.bombText = this.add.text(50, 50, 'Bombs: ' + this.bombs, { fontFamily: 'Courier', fontSize: '32px', color: '#ffffff' }); 
    this.bombText.setScrollFactor(0);

    // restart
    var restart = this.input.keyboard.addKey('R');  // Get key object
    restart.on('down', function(event) { this.scene.restart(); }, this);

    // emoji 1 - poop
    var emoji1 = this.input.keyboard.addKey('P');  // Get key object
    emoji1.on('down', function(event) { this.player.setTexture('emoji', '1f4a9'); }, this);

    // emoji 2 - sun
    var emoji2 = this.input.keyboard.addKey('S');  // Get key object
    emoji2.on('down', function(event) { this.player.setTexture('emoji', '1f31e'); }, this);

    // emoji 3 - alien
    var emoji3 = this.input.keyboard.addKey('A');  // Get key object
    emoji3.on('down', function(event) { this.player.setTexture('emoji', '1f47d'); }, this);

    // emoji 4 - devil
    var emoji4 = this.input.keyboard.addKey('D');  // Get key object
    emoji4.on('down', function(event) { this.player.setTexture('emoji', '1f47f'); }, this);

    // emoji 5 - hearts
    var emoji5 = this.input.keyboard.addKey('H');  // Get key object
    emoji5.on('down', function(event) { this.player.setTexture('emoji', '1f60d'); }, this);

    // emoji 6 - tongue
    var emoji6 = this.input.keyboard.addKey('T');  // Get key object
    emoji6.on('down', function(event) { this.player.setTexture('emoji', '1f61c'); }, this);

    // emoji 7 - joke
    var emoji7 = this.input.keyboard.addKey('J');  // Get key object
    emoji7.on('down', function(event) { this.player.setTexture('emoji', '1f92a'); }, this);

    // emoji 8 - mad
    var emoji8 = this.input.keyboard.addKey('M');  // Get key object
    emoji8.on('down', function(event) { this.player.setTexture('emoji', '1f92c'); }, this);

    // emoji 9 - barf
    var emoji9 = this.input.keyboard.addKey('B');  // Get key object
    emoji9.on('down', function(event) { this.player.setTexture('emoji', '1f92e'); }, this);

    // emoji 10 - fear
    var emoji10 = this.input.keyboard.addKey('F');  // Get key object
    emoji10.on('down', function(event) { this.player.setTexture('emoji', '1f631'); }, this);

    // emoji 11 - nerd
    var emoji11 = this.input.keyboard.addKey('N');  // Get key object
    emoji11.on('down', function(event) { this.player.setTexture('emoji', '1f913'); }, this);

    // emoji 12 - freeze
    var emoji12 = this.input.keyboard.addKey('F');  // Get key object
    emoji12.on('down', function(event) { this.player.setTexture('emoji', '1f976'); }, this);

    // add wow sound
    this.wowSound = this.sound.add('wow');
  
  }

  onPlayerWin() {
    if (this.bombs > 0) { return; }
    // Celebrate only once
    this.unsubscribeCelebrate();

    // Play sound
    this.wowSound.play();

    // Drop some heart-eye emojis, of course
    for (let i = 0; i < 35; i++) {
      const x = this.player.body.position.x + Phaser.Math.RND.integerInRange(-50, 50);
      const y = this.player.body.position.y - 150 + Phaser.Math.RND.integerInRange(-10, 10);
      this.matter.add
        .image(x, y, "emoji", "1f60d", {
          restitution: 1,
          friction: 0,
          density: 0.0001,
          shape: "circle"
        })
        .setScale(0.5);
    } 
  }

  update(time, delta) {
    const f=0.003;
    if (this.cursors.left.isDown){
      this.player.applyForce({ x: -f, y: 0 });
    }
    if (this.cursors.right.isDown){
      this.player.applyForce({ x: f, y: 0 });
    }  
  }
}
