let setup
let canvas
let ctx
let osc
let myFilter
let mic
let freq = 200;
let ffreq
let isPlaying = false
let mouseIsDown = false

function draw() {
  background(200)
}

let body = document.querySelector('body')
let button = document.createElement('button')
button.innerHTML = 'Click to Start'
body.appendChild(button)
button.addEventListener('click', () => {
  body.innerHTML = ''
  canvas = createCanvas(window.innerWidth, window.innerHeight).canvas
  setup = function() {
    ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    osc = new p5.Oscillator(freq, 'square')
    myFilter = new p5.LowPass()
    myFilter.set(5000)
    osc.freq(freq)
    osc.amp(0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.font = "5em Arial";
    ctx.fillText("Freq: " + freq.toFixed(2), 450, 450);
    mic = new p5.AudioIn()
    osc.start()
    osc.disconnect()
    osc.connect(myFilter)
    mic.start()
    mic.enabled = false
    setupEventListeners()
  }
  setup()
  draw()
  
  // logMyShit()
})

function setupEventListeners() {
  
  window.addEventListener('resize', (e) => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    console.log('canvas width: ' + canvas.width)
    console.log('canvas height: ' +canvas.height)
  })

  window.addEventListener('keydown', (e) => {
    console.log('key is down')
  })
  
  window.addEventListener('keyup', (e) => {
    console.log('key is up')
  })
  
  window.addEventListener('wheel', (e) => {
    updateFrequency(e, e.deltaY)
    console.log('wheel is moving')
  })

  canvas.addEventListener('mousedown', (e) => {
    if (!mouseIsDown) {
      mouseIsDown = true
    }
    console.log('mouse is down', mouseIsDown)
  })
  
  canvas.addEventListener('mouseup', (e) => {
    if (mouseIsDown) {
      mouseIsDown = false
    }
    console.log('mouse is down', mouseIsDown)
  })

  canvas.addEventListener('mousemove', (e) => {
    if (mouseIsDown) {
      updateFrequency(e, e.offsetY)
    }
    console.log('mouse is moving')
  })
}

function updateFrequency(e, val) {
  if (e.type == 'mousemove') {
    console.log(e.type, val)
    console.log(e.offsetX)
    
  }
  if (e.type == 'wheel') {
    console.log(e.type, val)
    
  }
}


function logMyShit() {
  console.log(
    canvas,
    ctx,
    osc,
    myFilter,
    mic,
    freq,
    ffreq,
    isPlaying,
    mouseIsDown
  )
}