/**
 * @Author       : topfivegao
 * @Date         : 2026-12-08 21:29:02
 * @FilePath     : /min-earnings/common.js
 * @LastEditTime : 2026-12-12 21:52:05
 * @Description  : 有空一起吃个饭啊!	微信联系 treeshaking666
 * @Copyright (c) 2026 by topfivegao, All Rights Reserved. 
 */

function handlePermitScreen(permit = true) {
    requestScreenCaptureAsync()
    rndSleep(1500, 2600)
    clickBtnPermitScreen(permit, 3000)
}

function getMapPkgAndTitle(apps) {
    let newApps = []
    if (!apps || !Array.isArray(apps) || apps.length === 0) {
        return newApps
    }
    for (let i = 0; i < apps.length; i++) {
        const pkgName = app.getPackageName(apps[i])
        newApps[i] = {
            title: apps[i],
            pkg: pkgName ? pkgName : null
        }
    }
    return newApps
}

function rndSleep(min = 0, max = 5000, toastMsg = false) {
    const sleepTime = Math.floor(Math.random() * (max - min + 1)) + min
    if (toastMsg) {
        toast("等待 " + sleepTime / 1000 + " s")
    }
    sleep(sleepTime)
}

function rndInt(min = 0, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function killApp(pkgName, delayRange = [2000, 2500], log = false) {
    let _isKilled = app.kill(pkgName)
    const msg = _isKilled ? "成功" : "失败"
    if (log) {
        console.log("关闭【 " + app.getAppName(pkgName) + "】" + msg)
    }
    rndSleep(delayRange[0], delayRange[1], log)
    return _isKilled
}

function runApp(pkgName, delayRange = [2500, 4500]) {
    handlePermitScreen()
    app.launch(pkgName)
    rndSleep(delayRange[0], delayRange[1], true)
}

function clickBtnPermitScreen(permit = true, delay = 5000) {
    const choice = permit ? "共享屏幕" : "取消"
    const btn = textContains(choice).findOne(delay)
    if (btn) {
        rndSleep(100, 500)
        btn.click()
        rndSleep(100, 500)
    }
}

function stop() {
    threads.shutDownAll()
    exit()
}


module.exports = {
    getMapPkgAndTitle,
    rndSleep,
    rndInt,
    killApp,
    runApp,
    stop,
    clickBtnPermitScreen,
    handlePermitScreen,
}
