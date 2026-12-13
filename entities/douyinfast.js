/**
 * @Author       : topfivegao
 * @Date         : 2026-12-09 13:27:48
 * @FilePath     : /min-earnings/entities/douyinfast.js
 * @LastEditTime : 2026-12-14 01:12:40
 * @Description  : 有空一起吃个饭啊!	微信联系 treeshaking666
 * @Copyright (c) 2026 by topfivegao, All Rights Reserved. 
 */
const common = require("../common")
const actions = require("../actions")
const basePath = "/storage/emulated/0/Download/autojs/"

async function task() {
    // 1. 到达首页
    id("efr").untilFindOne()
    // 2. 刷视频
    checkVideos()
    // 3. 跳转到任务页面
    homeToTaskPage()
    // 4. 签到页面逻辑
    signInAction()
}


function homeToTaskPage() {
    pickup(id("efr"), 'k', 'click')
    common.rndSleep(3000, 5000)
}

function checkVideos(count = 5) {
    for (let i = 0; i <= count; i++) {
        if (id("efr").findOne(1000)) {
            actions.moveUp()
        }
        common.rndSleep(5000, 35000)
    }
}


function signInAction() {
    // 进入任务页
    let coor = actions.getImgCoor(basePath + 'back.jpg', [50, 140, 80, 126], 5000)
    if (!coor) {
        coor = actions.getImgCoor(basePath + 'sign_pop.jpg', [444, 1744, 444, 444], 2000)
        if (coor) {
            click(coor.x + common.rndInt(-5, 5), coor.y + common.rndInt(-5, 5))
            common.rndSleep(1000, 1500)
            actions.back()
        } else {
            common.stop()
        }
    }

    coor = actions.getImgCoor(basePath + 'see.jpg', [930, 1320, 220, 740], 2000)
    // 【签到】
    if (!coor) {
        clickImg('sign.jpg', [930, 1320, 220, 740])
        clickImg('tomo.jpg', [500, 1640, 300, 150])
    }
    // 宝箱
    let hasBox = false
    coor = actions.getImgCoor(basePath + 'box.jpg', [900, 2315, 270, 270], 2500)
    if (!coor) {
        coor = actions.getImgCoor(basePath + 'box1.jpg', [900, 2315, 270, 270], 2500)
        if (coor) {
            hasBox = true
            click(coor.x + common.rndInt(-5, 5), coor.y + common.rndInt(-5, 5))
            common.rndSleep(1000, 1500)
        }
    } else {
        hasBox = true
        click(coor.x + common.rndInt(-5, 5), coor.y + common.rndInt(-5, 5))
        common.rndSleep(1000, 1500)
    }
    // 宝箱广告
    if (hasBox) {
        clickImg('box_adv.jpg', [450, 1325, 400, 450], 1500)
        clickImg('muse.jpg', [100, 120, 400, 120], 2500)
        common.rndSleep(45000, 46000)
        // 关闭直播间
        id('edx').findOne(1000)?.click()
        common.rndSleep(500, 800)
        clickImg('rclose.jpg', [1050, 140, 110, 100], 2500)

        const coorMore = actions.getImgCoor(basePath + 'get_more.jpg', [450, 1325, 400, 450], 1500)
        if (coorMore) {
            click(coorMore.x + common.rndInt(-5, 5), coorMore.y + common.rndInt(-5, 5))
            common.rndSleep(1000, 1500)
            clickImg('muse.jpg', [100, 120, 400, 120], 2500)
            common.rndSleep(45000, 46000)
            // 关闭直播间
            id('edx').findOne(1000)?.click()
            common.rndSleep(500, 800)
            clickImg('rclose.jpg', [1050, 140, 110, 100], 2500)
        }
    }
    clickImg('close-gold.jpg', [766, 910, 300, 200], 2500)
    if (clickImg('newUser.jpg', [810, 740, 340, 160], 1500)) {
        watch2Adv()
    }
    actions.back()
}

function clickImg(name, region = [0, 0, device.width, device.height], timeout = 2000) {
    const coor = actions.getImgCoor(basePath + name, region, timeout)
    if (coor) {
        click(coor.x + common.rndInt(-5, 5), coor.y + common.rndInt(-5, 5))
        common.rndSleep(1000, 1500)
        return true
    }
    return false
}


function watch2Adv() {
    clickImg('box_adv.jpg', [450, 1325, 400, 450], 1500)
    clickImg('muse.jpg', [100, 120, 400, 120], 2500)
    common.rndSleep(45000, 46000)
    // 关闭直播间
    id('edx').findOne(1000)?.click()
    common.rndSleep(500, 800)
    clickImg('rclose.jpg', [1050, 140, 110, 100], 2500)

    const coorMore = actions.getImgCoor(basePath + 'get_more.jpg', [450, 1325, 400, 450], 1500)
    if (coorMore) {
        click(coorMore.x + common.rndInt(-5, 5), coorMore.y + common.rndInt(-5, 5))
        common.rndSleep(1000, 1500)
        clickImg('muse.jpg', [100, 120, 400, 120], 2500)
        common.rndSleep(45000, 46000)
        // 关闭直播间
        id('edx').findOne(1000)?.click()
        common.rndSleep(500, 800)
        clickImg('rclose.jpg', [1050, 140, 110, 100], 2500)
    }
}

module.exports = {
    task
}