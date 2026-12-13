/**
 * @Author       : topfivegao
 * @Date         : 2026-12-09 14:23:43
 * @FilePath     : /min-earnings/entities/chinamobile.js
 * @LastEditTime : 2026-12-10 14:22:58
 * @Description  : 有空一起吃个饭啊!	微信联系 treeshaking666
 * @
 * @Copyright (c) 2026 by topfivegao, All Rights Reserved. 
 */
const utils = require("../common")
// 1. 每日签到
async function everyDayReward() {
    const sel = text("天天领奖")
    sel.untilFindOne()
    utils.rndSleep(1000, 1500)
    const clicked = pickup(sel, 'k3', 'click')
    if (!clicked) {
        console.log("未找到按钮-天天领奖", clicked)
        return
    }
    id("home_strategy_btn").untilFindOne()
    utils.rndSleep(500, 1000)
    let [w, h] = [device.width, device.height]
    await gesture(400,
        [w / 2 + utils.rndInt(-50, 50), h * 0.8 + utils.rndInt(0, 10)],
        [w / 2 + utils.rndInt(-50, 50), h * 0.5 - utils.rndInt(10, 20)],
        [w / 2 + utils.rndInt(-50, 50), h * 0.3 + utils.rndInt(10, 20)]
    )
    utils.rndSleep(500, 700)
    const signIn = className("android.widget.TextView").clickable(true).depth(18).untilFindOne()
    if (signIn) {
        signIn.click()
        utils.rndSleep(500, 1000)
    }
    const textElement1 = text("我的卡券").findOne(5000)
    if (textElement1) {
        id("title_close_btn").untilFindOne().click()
        utils.rndSleep(1000, 1500)
    }
    const textElement2 = text("签到有礼").findOne(3000)
    if (textElement2) {
        id("title_close_btn").untilFindOne()?.click()
        utils.rndSleep(1000, 1500)
    }
}
// 2. 幸运三日签、大转盘、熊猫翻翻乐
async function eventLuckyThree() {
    const inputSel = id("search_view_vlt")
    inputSel.untilFindOne()
    const clicked = pickup(inputSel, 'k3', 'click')
    utils.rndSleep(1500, 2000)
    if (!clicked) {
        console.log("未找到首页输入框", clicked)
        return
    }
    const inputPageEl = className("android.widget.EditText").untilFindOne()
    inputPageEl.click()
    utils.rndSleep(400, 1200)

    inputPageEl.setText("幸运三日签")
    utils.rndSleep(400, 1200)

    text("搜索").untilFindOne().click()
    utils.rndSleep(1500, 2000)

    const eventThreeBarSel = text("幸运三日签").className("android.widget.TextView")
    eventThreeBarSel.untilFindOne()

    const eventThreeBar = pickup(eventThreeBarSel, 'k', 'click')
    if (!eventThreeBar) {
        return
    }
    utils.rndSleep(1000, 2000)

    const signInBtn = text("签到").depth(18).findOne(6000)
    utils.rndSleep(300, 600)
    if (signInBtn) {
        signInBtn.click()
        utils.rndSleep(1000, 1400)
    }

    clickable(true).depth(14).findOne(5000).click()
    utils.rndSleep(500, 800)

    id("title_close_btn").untilFindOne().click()
    utils.rndSleep(1000, 1500)

    text("搜索").untilFindOne()
    inputPageEl.click()
    utils.rndSleep(400, 1200)

    inputPageEl.setText("大转盘")
    utils.rndSleep(400, 1200)

    text("搜索").untilFindOne().click()
    utils.rndSleep(1500, 2000)

    const eventSpinBarSel = text("大转盘").className("android.widget.TextView")
    eventSpinBarSel.untilFindOne()

    const eventSpinBar = pickup(eventSpinBarSel, 'k', 'click')
    if (!eventSpinBar) {
        return
    }
    utils.rndSleep(1000, 2000)
    // 预留10s点击大转盘
    let parent = id("my-lucky").findOne(5000)
    if (!parent) {
        console.warn("父容器未找到")
    } else {
        let deadline = Date.now() + 10000
        while (Date.now() < deadline) {
            let cx = parent.centerX() + utils.rndInt(-30, 30)
            let cy = parent.centerY() + utils.rndInt(-30, 30)
            click(cx, cy)
            utils.rndSleep(1500, 2000)
        }
        utils.rndSleep(1000, 1500)
    }
    // 上滑一段距离
    let [w, h] = [device.width, device.height]
    await gesture(400,
        [w / 2 + utils.rndInt(-50, 50), h * 0.8 + utils.rndInt(0, 10)],
        [w / 2 + utils.rndInt(-50, 50), h * 0.5 - utils.rndInt(10, 20)],
        [w / 2 + utils.rndInt(-50, 50), h * 0.3 + utils.rndInt(10, 20)]
    )
    utils.rndSleep(500, 700)

    const pandaContainer = text("浏览熊猫翻翻乐").untilFindOne().parent()
    if (!pandaContainer) {
        return
    }
    const pandaItem = pandaContainer.findOne(textContains(">").clickable(true))
    if (pandaItem) {
        pandaItem.click()
        utils.rndSleep(1000, 2000)
    }
    const sel = className("android.widget.TextView")
        .clickable(true)
        .depth(11)
        .indexInParent(utils.rndInt(1, 3))
        .untilFindOne()
    // 预留 6s 翻牌
    let deadline = Date.now() + 6000
    while (Date.now() < deadline) {
        let cx = sel.centerX() + utils.rndInt(-30, 30)
        let cy = sel.centerY() + utils.rndInt(-30, 30)
        click(cx, cy)
        utils.rndSleep(1500, 2000)
    }
    utils.rndSleep(1000, 1500)
}

async function task() {
    await everyDayReward()
    await eventLuckyThree()
}

module.exports = {
    everyDayReward,
    eventLuckyThree,
    task
}