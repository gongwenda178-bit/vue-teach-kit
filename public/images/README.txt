把图片放进这个文件夹里，页面上的占位图就会自动被替换掉。

【怎么放】
按作品 id 建子文件夹，文件名和 src/data/games.js 里写的路径对上即可，
不需要改任何代码。加载失败的图会自动退回显示渐变占位图，不会出现碎图。

【需要的文件】
每个作品文件夹里放 4 张：

    cover.jpg     封面，竖版 3:4（建议 600×800）
    cg-01.jpg     画廊第 1 张，横版 16:9（建议 1280×720）
    cg-02.jpg     画廊第 2 张
    cg-03.jpg     画廊第 3 张

【文件夹清单】（12 个）

    clannad/           CLANNAD
    steins-gate/       Steins;Gate
    white-album-2/     白色相簿2
    fate-stay-night/   Fate/stay night
    saya-no-uta/       沙耶之歌
    atri/              ATRI -My Dear Moments-
    subahibi/          素晴らしき日々 ～不連続存在～
    grisaia/           グリザイアの果実
    higurashi/         ひぐらしのなく頃に
    umineko/           うみねこのなく頃に
    little-busters/    Little Busters!
    va11halla/         VA-11 HALL-A

完整目录树和注意事项见项目根目录的 README.md 第六节。

【换成 png / webp】
直接改 src/data/games.js 里对应那条路径的后缀就行，例如
    cover: '/images/clannad/cover.jpg'  →  '/images/clannad/cover.png'

【想加第 4 张图】
在 games.js 里对应作品的 gallery 数组里加一项：
    { src: '/images/clannad/cg-04.jpg', caption: '图片说明' },
画廊的图片数量会自动更新。
