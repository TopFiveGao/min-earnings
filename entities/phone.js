const common = require('../common')
const actions = require('../actions')

function isLocked() {
    return context.getSystemService(android.content.Context.KEYGUARD_SERVICE).isKeyguardLocked()
}

function clickLockKey() {
    const posArr = [[605, 2135], [278, 1685], [275, 1461], [950, 1899]]
    for (let i = 0; i < posArr.length; i++) {
        const [x, y] = posArr[i]
        click(x, y)
        common.rndSleep(500, 800)
    }
}

function unlock() {
    if (isLocked()) {
        device.wakeUpIfNeeded()
        common.rndSleep(1500, 2500)

        actions.moveUp()
        common.rndSleep(800, 1200)

        clickLockKey()
        common.rndSleep(500, 800)

    }
}

function handleBtnNotify(permit = true, delay = 5000) {
    const choice = permit ? "始终允许" : "拒绝"
    const btn = textContains(choice).findOne(delay)
    if (btn) {
        common.rndSleep(100, 500)
        btn.click()
        common.rndSleep(100, 500)
    }
}


module.exports = {
    unlock,
    handleBtnNotify
}