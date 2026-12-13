const utils = require("./common.js")

/**
 * @param {id或字面量值} title 
 * @param {number[]} [delayRange=[500, 1000]] 
 * @param {string} [type='text'] 
 * @param {超时} timeout 
 */
function clickBySel(title, delayRange = [500, 1000], type = "text", timeout) {
    let containerSel = text(title)
    if (type === 'desc') {
        containerSel = desc(title)
    } else if (type === 'id') {
        containerSel = id(title)
    }
    let container = null
    if (!timeout) {
        container = containerSel.untilFindOne()
    } else {
        container = containerSel.findOne(timeout)
    }
    utils.rndSleep(delayRange[0], delayRange[1])
    container.click()
}
/**
 * @param {id或字面量值} title 
 * @param {number[]} [delayRange=[500, 1000]] 
 * @param {string} [compass="k3"] 
 * @param {string} [type='text'] 
 * @param {超时} timeout 
 */
function clickByPickup(title, delayRange = [500, 1000], compass = "k3", type = 'text', timeout) {
    let sel = text(title)
    if (type === 'id') {
        sel = id(title)
    } else if (type === 'desc') {
        sel = desc(title)
    }
    if (!timeout) {
        sel.untilFindOne()
    } else {
        sel.findOne(timeout)
    }
    utils.rndSleep(200, 500)
    const el = pickup(sel, compass, 'click')
    if (!el) {
        return
    }
    utils.rndSleep(delayRange[0], delayRange[1])
}

async function moveUp() {
    let [w, h] = [device.width, device.height]
    await gesture(400,
        [w / 2 + utils.rndInt(-50, 50), h * 0.8 + utils.rndInt(0, 10)],
        [w / 2 + utils.rndInt(-50, 50), h * 0.5 - utils.rndInt(10, 20)],
        [w / 2 + utils.rndInt(-50, 50), h * 0.3 + utils.rndInt(10, 20)]
    )
    utils.rndSleep(500, 700)
}

function getImgCoor(srcPicPath, region = [0, 0, device.width, device.height], timeout = Infinity) {
    const template = images.read(srcPicPath)
    const coor = wait(() => {
        let screen = captureScreen()
        let p = images.findPointByImage(screen, template, {
            threshold: 0.9,
            region
        })
        screen.recycle()
        return p
    }, {
        then: (p) => p,
        else: () => null
    }, timeout, 800)
    template.recycle()
    return coor
}

function clickPos(x, y, count = 1) {
    for (let i = 0; i < count; i++) {
        click(x, y)
        utils.rndSleep(800, 1500)
    }
}

async function back() {
    let [w, h] = [device.width, device.height]
    await gesture(utils.rndInt(800, 1500),
        [w * 0.9 + utils.rndInt(90, 110), h * 0.5 + utils.rndInt(10, 60)],
        [w * 0.3 + utils.rndInt(1, 50), h * 0.5 + utils.rndInt(20, 50)]
    )
    utils.rndSleep(1500, 2000)
}

module.exports = {
    clickBySel,
    clickByPickup,
    moveUp,
    back,
    clickPos,
    getImgCoor
}