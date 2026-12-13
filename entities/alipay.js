/**
 * @Author       : topfivegao
 * @Date         : 2026-12-11 06:10:56
 * @FilePath     : /min-earnings/entities/alipay.js
 * @LastEditTime : 2026-12-11 07:03:35
 * @Description  : 有空一起吃个饭啊!	微信联系 treeshaking666
 * @Copyright (c) 2026 by topfivegao, All Rights Reserved. 
 */
/**
 * @Author       : topfivegao
 * @Date         : 2026-12-09 13:27:48
 * @FilePath     : /min-earnings/entities/douyinfast.js
 * @LastEditTime : 2026-12-11 05:22:24
 * @Description  : 有空一起吃个饭啊!	微信联系 treeshaking666
 * @Copyright (c) 2026 by topfivegao, All Rights Reserved. 
 */
const common = require("../common")
const actions = require("../actions")

async function task() {
    // 1. 到达首页
    actions.clickByPickup("home_title_search_button", undefined, undefined, "id")
    const search = id('search_input_box').untilFindOne()
    search.setText("拼手气现金红包")
    actions.clickByPickup("搜索")
    actions.clickBySel('item_cube_template_content', undefined, 'id')
    common.rndSleep(1000, 1500)

}





module.exports = {
    task
}