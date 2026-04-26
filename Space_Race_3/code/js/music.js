function startDemo() {
  //----------------------------------------------------------------------------
  // Music data section
  //----------------------------------------------------------------------------

    // Song data
    var song = {
      songData: [
        { // Instrument 0
          i: [
          2, // OSC1_WAVEFORM
          100, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          3, // OSC2_WAVEFORM
          201, // OSC2_VOL
          128, // OSC2_SEMI
          0, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          5, // ENV_ATTACK
          6, // ENV_SUSTAIN
          58, // ENV_RELEASE
          0, // ENV_EXP_DECAY
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          195, // LFO_AMT
          6, // LFO_FREQ
          1, // LFO_FX_FREQ
          2, // FX_FILTER
          135, // FX_FREQ
          0, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          147, // FX_PAN_AMT
          6, // FX_PAN_FREQ
          121, // FX_DELAY_AMT
          6 // FX_DELAY_TIME
          ],
          // Patterns
          p: [1,1,1,1,12,14,12,14,4,5,4,5,12,14,12,14,8,9,8,9,8,9,8,9],
          // Columns
          c: [
            {n: [140,,,,,,,,,,,,,,144,,144,,142,,,,,,,,139,,,,,,144,,,,,,,,,,,,,,147,,147,,146,,,,,,,,142],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [139,,,,,,,,,,,,,,139,,139,,,,,,,,,,,,,,,,144,,,,,,,,,,,,,,144,,144,,,,,,,,,,,,,,,,147,,,,,,,,,,,,,,147,,146],
             f: []},
            {n: [137,,,,,,,,,,,,,,137,,137,,,,,,,,,,,,,,,,142,,,,,,,,,,,,,,142,,142,,,,,,,,,,,,,,,,146,,,,,,,,,,,,,,146,,144],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [140,,,,,,140,,,,,,140,,,,140,,,,,,140,,,,,,140,,,,142,,,,,,142,,,,,,142,,,,144,,,,,,144,,,,,,144,,,,146,,,,,,146,,,,,,146,,,,147,,,,,,147,,,,,,147],
             f: []},
            {n: [137,,,,,,137,,,,,,137,,,,137,,,,,,137,,,,,,137,,,,142,,,,,,142,,,,,,142,,,,142,,,,,,142,,,,,,142,,,,147,,,,,,147,,,,,,147,,,,146,,,,,,146,,,,,,146],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [137,,,,,,139,,,,,,139,,,,140,,,,,,,,,,,,142,,144,,140,,,,,,142,,,,,,142,,,,144,,,,,,,,,,,,146,,147,,147,,,,,,147,,,,,,147,,,,147,,,,,,,,,,,,147],
             f: []},
            {n: [],
             f: []},
            {n: [137,,,,,,139,,,,,,139,,,,140,,,,,,,,,,,,,,,,140,,,,,,142,,,,,,142,,,,144,,,,,,,,,,,,,,,,147,,,,,,147,,,,,,147,,,,147],
             f: []}
          ]
        },
        { // Instrument 1
          i: [
          3, // OSC1_WAVEFORM
          194, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          2, // OSC2_WAVEFORM
          198, // OSC2_VOL
          128, // OSC2_SEMI
          6, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          12, // ENV_ATTACK
          12, // ENV_SUSTAIN
          33, // ENV_RELEASE
          0, // ENV_EXP_DECAY
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          61, // LFO_AMT
          4, // LFO_FREQ
          1, // LFO_FX_FREQ
          2, // FX_FILTER
          109, // FX_FREQ
          86, // FX_RESONANCE
          7, // FX_DIST
          32, // FX_DRIVE
          112, // FX_PAN_AMT
          3, // FX_PAN_FREQ
          67, // FX_DELAY_AMT
          2 // FX_DELAY_TIME
          ],
          // Patterns
          p: [2,2,2,2,13,15,13,15,6,7,6,7,13,15,13,15,10,11,10,11],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [116,,,,,,116,,116,,,,,,116,,,,,,,,116,,116],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [120,,,,,,120,,120,,,,,,120,,,,,,,,120,,120],
             f: []},
            {n: [118,,,,,,118,,118,,,,,,118,,,,,,,,118,,118],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [116,,,,,,116,,116,,,,,,,,116,,,,,,116,,116],
             f: []},
            {n: [118,,,,,,118,,118,,,,,,,,118,,,,,,118,,118],
             f: []},
            {n: [],
             f: []},
            {n: [113,,,113,,,115,,,,,,115,,115,,116,,,116,,,116,,,,116,,118,,120],
             f: []},
            {n: [],
             f: []},
            {n: [113,,,113,,,115,,,,,,115,,115,,116,,,116,,,116,,,,116,,118],
             f: []}
          ]
        },
        { // Instrument 2
          i: [
          3, // OSC1_WAVEFORM
          255, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          0, // OSC2_WAVEFORM
          255, // OSC2_VOL
          140, // OSC2_SEMI
          0, // OSC2_DETUNE
          0, // OSC2_XENV
          127, // NOISE_VOL
          2, // ENV_ATTACK
          2, // ENV_SUSTAIN
          47, // ENV_RELEASE
          61, // ENV_EXP_DECAY
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          96, // LFO_AMT
          3, // LFO_FREQ
          1, // LFO_FX_FREQ
          3, // FX_FILTER
          94, // FX_FREQ
          79, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          84, // FX_PAN_AMT
          2, // FX_PAN_FREQ
          12, // FX_DELAY_AMT
          4 // FX_DELAY_TIME
          ],
          // Patterns
          p: [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,,,,,,,,,3,3,3,3],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [123,,130,130,,130,,130,123,,130,130,,130,,130,123,,130,130,,130,,130,123,,130,130,,130,,130],
             f: []}
          ]
        },
        { // Instrument 3
          i: [
          2, // OSC1_WAVEFORM
          138, // OSC1_VOL
          116, // OSC1_SEMI
          0, // OSC1_XENV
          2, // OSC2_WAVEFORM
          138, // OSC2_VOL
          128, // OSC2_SEMI
          4, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          47, // ENV_ATTACK
          48, // ENV_SUSTAIN
          162, // ENV_RELEASE
          63, // ENV_EXP_DECAY
          124, // ARP_CHORD
          3, // ARP_SPEED
          0, // LFO_WAVEFORM
          139, // LFO_AMT
          4, // LFO_FREQ
          1, // LFO_FX_FREQ
          3, // FX_FILTER
          64, // FX_FREQ
          160, // FX_RESONANCE
          3, // FX_DIST
          32, // FX_DRIVE
          147, // FX_PAN_AMT
          4, // FX_PAN_FREQ
          121, // FX_DELAY_AMT
          5 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,,,,,,,,,,,,,,,16,17,16,17,16,17,16,17],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [128],
             f: []},
            {n: [130],
             f: []}
          ]
        },
        { // Instrument 4
          i: [
          2, // OSC1_WAVEFORM
          192, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          2, // OSC2_WAVEFORM
          192, // OSC2_VOL
          140, // OSC2_SEMI
          18, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          158, // ENV_ATTACK
          119, // ENV_SUSTAIN
          158, // ENV_RELEASE
          0, // ENV_EXP_DECAY
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          0, // LFO_AMT
          0, // LFO_FREQ
          0, // LFO_FX_FREQ
          2, // FX_FILTER
          5, // FX_FREQ
          0, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          0, // FX_PAN_AMT
          0, // FX_PAN_FREQ
          24, // FX_DELAY_AMT
          8 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,,,,,,,18,19,18,19],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [120],
             f: []},
            {n: [118],
             f: []}
          ]
        },
        { // Instrument 5
          i: [
          0, // OSC1_WAVEFORM
          91, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          0, // OSC2_WAVEFORM
          95, // OSC2_VOL
          128, // OSC2_SEMI
          12, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          12, // ENV_ATTACK
          0, // ENV_SUSTAIN
          72, // ENV_RELEASE
          0, // ENV_EXP_DECAY
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          0, // LFO_AMT
          0, // LFO_FREQ
          0, // LFO_FX_FREQ
          2, // FX_FILTER
          255, // FX_FREQ
          0, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          83, // FX_PAN_AMT
          3, // FX_PAN_FREQ
          130, // FX_DELAY_AMT
          4 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,,,21,21,21,21,,,,,21,21,21,21],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [125,,,125,,,127,,,,,,127,,127,,128,,,128,,,128,,,128],
             f: []}
          ]
        },
      ],
      rowLen: 5513,   // In sample lengths
      patternLen: 32,  // Rows per pattern
      endPattern: 27,  // End pattern
      numChannels: 6  // Number of channels
    };

    //----------------------------------------------------------------------------
    // Play the music!
    //----------------------------------------------------------------------------

    // Initialize music generation (player).
    var player = new CPlayer();
    player.init(song);

    // Generate music...
    var done = false;
    setInterval(function () {
      if (done) {
        return;
      }

      done = player.generate() >= 1;

      if (done) {

        // Put the generated song in an Audio element.
        var wave = player.createWave();
        var audio = document.createElement("audio");
        audio.src = URL.createObjectURL(new Blob([wave], {type: "audio/wav"}));
        audio.play();
        audio.loop = true;
      }
    }, 0);
  }