input.onButtonPressed(Button.A, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
})
function doSomething () {
    for (let index = 0; index <= 5; index++) {
        for (let jndex = 0; jndex <= 5; jndex++) {
            led.unplot(index, jndex)
        }
    }
    basic.pause(100)
    basic.showLeds(`
        . # # # .
        . . . . #
        . # # # .
        . . . . #
        . # # # .
        `)
    basic.showLeds(`
        . . # # .
        . # . . #
        . . . # .
        . . # . .
        . # # # #
        `)
    basic.showLeds(`
        . # # . .
        . . # . .
        . . # . .
        . . # . .
        . # # # .
        `)
}
input.onButtonPressed(Button.AB, function () {
    stoploop = true
    doSomething()
    music.play(music.tonePlayable(147, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    stoploop = false
})
input.onButtonPressed(Button.B, function () {
    music.play(music.tonePlayable(277, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
})
let ylight = 0
let xlight = 0
let stoploop = false
stoploop = false
music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.UntilDone)
basic.forever(function () {
    if (stoploop != true) {
        xlight = 0
        ylight = 0
        for (let index = 0; index <= 25; index++) {
            led.plot(xlight, ylight)
            basic.pause(9)
            xlight += 1
            led.unplot(xlight - 1, ylight)
            if (xlight == 5) {
                ylight += 1
                xlight = 0
                led.unplot(5, ylight - 1)
            }
        }
    }
})
