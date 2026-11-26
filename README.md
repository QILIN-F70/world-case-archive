# 世界案件档案馆 · WORLD CASE ARCHIVE

在地图或档案库中选择案件，沿时间线阅读资料，展开证据卡核对来源，再进入互动调查室完成判断或排序。所有核心页面、数据和图形随项目提供。查看机构原文需要联网。

## Windows 本地运行

在 PowerShell 中执行以下命令。

```powershell
cd D:\AI\WORLD_CASE_ARCHIVE_STARTER
python -m http.server 4174 --bind 127.0.0.1
```

在 Chrome 或 Edge 中打开 [世界案件档案馆](http://127.0.0.1:4174)。保持终端开启，结束时按 Ctrl+C。有 Python 启动器的电脑也可把命令开头换成 `py`。如端口被占用，可改成 4175，同时修改浏览器地址。使用相同的浏览器、主机名及端口可继续访问原有进度。

## 功能

- 七个真实案件、四个主分类。可组合中英文搜索、地区、年代、状态和主分类。
- 离线世界地图提供地区标记和下拉选择。法国及意大利均能定位到《蒙娜丽莎》案。
- 每案五个阅读区块提供背景、人物、时间线、证据、调查结果、未知问题和机构来源。
- 七个资料判断任务提供反馈、来源与重试。另有可键盘操作的事件排序和事实分类。麦道夫案附可展开的教学资金流示意。
- 切换中文和 English 即时更新内容。本地保存收藏、浏览顺序、已访问的档案区块和调查结果。在“我的档案”可确认清除。
- 案件图形为原创示意插图。来源审核范围和资料分歧请参见个案来源与方法论。

## 文件结构

```text
index.html                      应用入口
cases-a.js / cases-b.js         七案双语内容、任务、来源
js/app.js                       页面、导航及交互
js/state.js                     翻译、分类与本地记录
js/chronology.js                事件排序
js/classification.js            事实分类
js/flow.js                      教学资金流
css/archive.css                 视觉样式及响应式布局
assets/map/world.svg            本地示意地图
assets/icons/                   七幅案件主题 SVG
assets/images/README.md         图片使用规范
tests/data-check.mjs            数据完整性检查
tests/browser-check.mjs         Chrome 自动验收
tests/manual-acceptance-checklist.md   验收记录
```

原有开发规格、首次启动指南及提示词均在根目录。浏览器运行只需静态服务器。开发验收脚本使用 Node 22+，数据检查可执行 `node tests/data-check.mjs`。浏览器脚本接受站点地址和独立 Chrome 调试端点两个参数，请在空白测试配置中运行。


