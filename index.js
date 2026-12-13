/**
 * @Author       : topfivegao
 * @Date         : 2026-12-08 20:05:04
 * @FilePath     : /min-earnings/index.js
 * @LastEditTime : 2026-12-12 21:53:42
 * @Description  : 有空一起吃个饭啊!	微信联系 treeshaking666
 * @Copyright (c) 2026 by topfivegao, All Rights Reserved. 
 */
//##########################################################################
//################################# 库引用 #################################
//##########################################################################
const commom = require("./common")
const myPhone = require("./entities/phone")
const douyinfast = require("./entities/douyinfast")
//###########################################################################
//################################# 解除锁屏 #################################
//###########################################################################
myPhone.unlock()
//############################################################################
//########################### 业务代码分割线--Start ###########################
//############################################################################
let apps = ["抖音极速版"]

const appsMap = commom.getMapPkgAndTitle(apps)

const installedApps = appsMap.filter(app => app.pkg !== null)

if (installedApps.length < 1) {
    exit()
}

for (let i = 0; i < installedApps.length; i++) {
    const [_pkg, _title] = [installedApps[i].pkg, installedApps[i].title]
    commom.killApp(_pkg)
    commom.runApp(_pkg)
    myPhone.handleBtnNotify()
    doSomething(_pkg, _title).then(() => {
        toast("任务执行结束")
    })
}

async function doSomething(pkg, title) {
    switch (title) {
        case "抖音极速版":
            threads.start(function () {
                // 检测到更新【以后再说】
                let bottle = wait(() => id('azp').findOnce(), 5000, 1000);
                if (bottle) {
                    let x = bottle.centerX()
                    let y = bottle.centerY()
                    click(x, y)
                }
            })
            await douyinfast.task()
            threads.shutDownAll()
            break
        case "红果免费短剧":
            // red.task()
            break
        case "中国移动":
            // await chinamobile.task()
            break
        default:
            // alipay.task()
            break
    }
}
//##########################################################################
//########################### 业务代码分割线--End ###########################
//##########################################################################