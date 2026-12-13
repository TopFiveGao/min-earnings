/**
 * @Author       : topfivegao
 * @Date         : 2026-12-11 07:15:29
 * @FilePath     : /min-earnings/entities/redfriut.js
 * @LastEditTime : 2026-12-11 23:58:44
 * @Description  : 有空一起吃个饭啊!	微信联系 treeshaking666
 * @Copyright (c) 2026 by topfivegao, All Rights Reserved. 
 */
const common = require("../common")
const actions = require("../actions")

async function task() {
    // 1. 到达首页
    actions.clickByPickup("福利", undefined, undefined, "text", 5000)
    common.rndSleep(2000, 3000)
    actions.clickPos(1050 + common.rndInt(-30, 30), 375 + common.rndInt(-30, 30))
    common.rndSleep(2000, 3000)
    actions.clickPos(320 + common.rndInt(-20, 20), 1585 + common.rndInt(-20, 20))
    common.rndSleep(2000, 3000)
    // close
    actions.clickPos(625 + common.rndInt(-10, 10), 1955 + common.rndInt(-10, 10))
    common.rndSleep(1500, 1600)

    actions.back()
    common.rndSleep(15000, 30000)
    const count = 10
    for (let i = 0; i < count; i++) {
        actions.moveUp()
        if (text("点击进入直播间").findOne(15000)) {
            actions.moveUp()
        }
        common.rndSleep(60000, 180000)
    }
}

module.exports = {
    task
}