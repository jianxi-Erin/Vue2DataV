 # Vue2DataV

![演示图片](demo.png)

 一个轻量、纯前端的数据可视化展示项目，基于 Vue2-CLI + ECharts 全家桶搭建，零后端依赖，开箱即跑。适合用作汇报大屏、个人作品集或前端可视化入门练手。

---

 ## 项目特点
 - **纯前端**：静态文件即可部署，无需后端接口。
 - **大屏适配**：flexible.js + rem 方案，1920×1080 设计稿 1:1 还原，自动缩放。
 - **组件化**：每个图表封装成 Vue 组件，维护简单。
 - **动画优雅**：ECharts 官方过渡 + CSS3 旋转地球，视觉舒服。
 - **依赖少**：只引入了 axios、jquery、china.js、flexible.js 四个辅助库，无冗余。

---

 ## 技术栈
| 功能     | 方案                     |
| -------- | ------------------------ |
| 脚手架   | Vue2-CLI                 |
| 图表     | ECharts 5                |
| 地图     | china.js（ECharts 扩展） |
| 请求     | axios                    |
| DOM 辅助 | jquery                   |
| 大屏适配 | flexible.js + rem        |
| 样式     | Less + flex 布局         |

---

 ## 快速开始
 ```bash
 # 1. 克隆
 git clone <仓库地址 Vue2DataV
 
 # 2. 安装依赖
 cd Vue2DataV
 npm i
 
 # 3. 本地预览
 npm run serve      # http://localhost:8080
 
 # 4. 打包
 npm run build      # 生成 dist，直接丢 nginx / github pages / 任意静态托管
 ```

---

 ## 目录说明
 ```
 Vue2DataV
 ├── public/               # 静态资源（ico、images、font）
 ├── src/
 │   ├── assets/           # 图片、字体
 │   ├── components/       # 图表组件（Bar、Line、Pie、Map...）
 │   ├── views/            # 大屏页
 │   ├── utils/            # flexible.js、common.less
 │   └── App.vue           # 入口
 ├── dist/                 # 打包产物
 ├── DOC.md                # 原始需求文档
 └── vue.config.js         # 零配置，默认 publicPath='./' 方便静态部署
 ```

---

 ## 主要页面
 1. **数据总览**  
    - 前端需求 & 供应人数（数字翻牌）
    - 地图热力 + 旋转地球装饰
 2. **就业行业**  
    - 柱状图：旅游、教育、游戏、医疗等 7 大行业
 3. **技能掌握**  
    - 条形图：HTML5、CSS3、JavaScript、Vue、Node 掌握度
 4. **人员变化**  
    - 双折线：2020 / 2021 粉丝 & 游客增长趋势，可点击切换年份
 5. **播放量统计**  
    - 面积折线：24 小时播放量 & 转发量双轴
 6. **年龄分布**  
    - 环形饼图：5 个年龄段占比
 7. **地区分布**  
    - 南丁格尔玫瑰图：Top8 省份

---

 ## 二次开发
 1. 改数据  
    直接替换 `src/components/xxx.vue` 里的 `series[0].data` 即可，所有图表已拆成独立组件。
 2. 改主题  
    在 `src/assets/css/common.less` 统一更换主色、背景、字体，所有图表颜色自动跟随。
 3. 加新图表  
    复制任意组件 → 改 `type` → 调 `option`，再引入 `views/Home.vue` 即可。
