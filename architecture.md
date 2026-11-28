# 衣柜运行架构说明

衣柜脚本从酒馆读取库存，把改动交给酒馆保存。开了聊天选装时，它还会在本轮消息发出去前补上穿搭资料，并在确认收到完整回复后记住穿戴。代码从这里进入。[index.js](./index.js)

## 脚本怎样启动和退出

1. 酒馆助手执行 `index.js`。脚本通过 `window.parent` 找到酒馆页面，再通过 `SillyTavern.getContext()` 取得酒馆提供的设置和聊天接口。
2. 脚本把悬浮球、面板和弹窗放到父页面的 `#wardrobe-host` 中。这个节点有自己的 Shadow DOM，可以理解为页面里一块有独立样式的区域。父窗口还提供 `WardrobePanel.open()` 和 `WardrobePanel.close()`。关闭入口会先走面板的草稿确认流程。
3. 重载时，新实例向旧宿主节点发送 `wardrobe:dispose`，再挂载自己的界面。旧实例的 `dispose` 清理计时器、订阅、事件监听和临时图片，把仍由自身持有的网络包装恢复，并移除旧入口。普通 `pagehide` 也会走卸载流程。浏览器为页面保留后退缓存时，实例会继续保留。

## 数据放在哪里

| 数据 | 存放位置 | 保存内容 |
| --- | --- | --- |
| 衣柜库存和设置 | `extensionSettings['zhenxin.wardrobe']` | 服饰、衣柜、组合、部位、待清理图片路径，以及发送、主题和预设等设置。自定义 API 密钥随酒馆扩展设置明文保存。 |
| 图片文件 | 酒馆的 `/user/images/` | 上传的正面图、背面图、悬浮球图片等。衣柜库存保存文件路径。 |
| 浏览器偏好 | `localStorage` 的 `zhenxin.wardrobe.enabled`、`zhenxin.wardrobe.gallery` | 插件开关，以及画廊归属页、排序和列表或网格偏好。 |
| 聊天穿戴 | 助手回复和当前 Swipe 的 `extra.zhenxinWardrobePinnedWear` | 对应回复的正文校验键，以及这一轮按人物确认的服饰变化。 |

### 改一件衣服时，谁负责保存？

`createItemStore` 按服饰 ID 管理内存库存。用户保存改动时，库存先准备新数据，再调用 `persistState`。后者更新扩展设置里的完整快照，然后调用 `saveSettingsDebounced()` 排队，由酒馆稍后写入磁盘。同步提交成功后，库存才发布改动，画廊订阅者随之刷新。如果调用同步报错，脚本会恢复原来的内存设置并提示重试。界面显示保存成功，表示改动已经交给酒馆处理。

新图片先由 `storeImageToServer` 上传到酒馆。替换或删除图片时，旧路径和库存变更一同写入 `pendingImageCleanup`。后续完整打开酒馆页面时，`cleanRetiredImagesOnPageOpen` 从读到的存档里取这份清单，检查剩余卡片和悬浮球是否还引用旧图，再删除无人引用的文件。

## 从发送消息到确认穿戴

```mermaid
sequenceDiagram
    participant Tavern as 酒馆
    participant Wardrobe as 衣柜脚本
    participant Selector as 额外选衣模型
    participant Main as 主聊天模型

    Tavern->>Wardrobe: 通知生成开始，确认本轮玩家消息
    opt 已开启聊天选装
        alt 衣柜指定选装
            Wardrobe->>Wardrobe: 按本轮指令、穿戴者和候选查找服饰
        else 额外 API 选装
            Wardrobe->>Selector: 发送近期正文、当前穿戴和候选服饰
            Selector-->>Wardrobe: 返回逐人物的选衣结果
            Wardrobe->>Wardrobe: 校验服饰 ID 和人物，再整理穿搭
        end
        Wardrobe-->>Tavern: 在匹配的生成请求中补入文字或图片
    end
    Tavern->>Main: 发送主聊天请求
    Main-->>Tavern: 返回回复
    opt 本轮有待确认穿戴且回复完整
        Tavern->>Wardrobe: CHARACTER_MESSAGE_RENDERED
        Wardrobe-->>Tavern: 将变化写入回复的 extra，随聊天保存
    end
```

### 怎样找到本轮请求？

`installMainChatSending` 监听 `GENERATION_AFTER_COMMANDS`，登记普通发送、重生成或 Swipe。普通发送通过 `MESSAGE_SENT` 确认玩家楼层。重生成和 Swipe 会定位已有的玩家楼层。衣柜关闭或发送模式为「关闭」时，主聊天照常发送。

聊天补全优先走 `CHAT_COMPLETION_SETTINGS_READY`，文本补全有 `GENERATE_AFTER_DATA`。如果请求需要在真正发送前补齐，`installMainChatTransport` 会在浏览器的 Fetch 和 XHR 两个发送入口接手，只检查已知的酒馆自身生成地址。两条路径共用本轮状态，会核对聊天、玩家楼层和请求内容，并记住已经补过资料的请求，避免同一轮重复加入。聊天补全可以附图片。文本补全使用文字，放在文本提示开头。

### 两种选装怎样得出结果？

- **衣柜指定选装。** `selectMainChatOutfits` 从本轮输入识别穿戴者和衣名，在设置允许的衣柜与候选池里找卡片。可确认的单件资料在成功加入请求后进入待确认穿戴。只有候选或试选资料时，主聊天可参考这些服饰，穿戴记录继续沿用。
- **额外 API 选装。** `selectExtraMainChatOutfits` 读取当前穿戴、近期消息和候选，先从剧情里去掉正文标签规则排除的片段，再通过 `requestWardrobeAI('select', …)` 向选衣 API 发出纯文字请求。`readExtraSelection` 检查返回的 `wearers`。每人的 `wearing` 必须使用可选服饰或自己已穿服饰的 ID，`options` 用来提供临时备选。脚本还核对人物绑定和部位冲突。请求或校验失败时，主聊天继续，衣柜沿用已确认的穿戴。

### 什么时候算穿上了？

生成过程中，变更先留在本轮状态。完整回复触发 `CHARACTER_MESSAGE_RENDERED` 后，`saveChatWear` 把变更写入助手回复和已有的当前 Swipe 元数据，由酒馆随聊天保存。流式回复可能先触发结束事件，衣柜会等这一条回复渲染完成。停止生成、切换聊天或轮次失效会取消尚未确认的变更。

`readChatWear` 按当前聊天中选中的回复版本读取记录，校验记录与回复正文是否匹配，再按顺序还原每个人的穿戴。指定选装把确认的服饰按部位合并。额外选装可以替换这个人的整份穿戴。切换 Swipe、编辑或删除消息后，面板会重新读取当前分支。

## 识图、交换文件和日志

- **识图。** 单张视觉工坊和批量「一键识图」都用 `buildVisionRequest` 准备请求，经 `requestWardrobeAI('vision', …)` 使用已绑定的视觉工坊 API，再用 `readVisionResult` 读结果。单张结果先回到编辑界面。批量由 `collectBatchVisionItems` 取出有图且没保存过工坊结果的卡，`runBatchVision` 逐张生成、补空项并提交，已保存的结果可以跨批保留。
- **交换文件。** 顶栏「导入 / 导出」读写 `wardrobe-items` 数据包，导入支持 `v1` 和 `v2`，导出为 `v2`。JSON 可以内嵌图片，ZIP 包内含一个 `wardrobe-items.json`。衣柜预设用「设置 → 衣柜预设」的 `wardrobe-preset` JSON v1，主题用「主题」里的 `wardrobe-theme` JSON v1。
- **日志。** `recordWardrobeLog` 在内存中保留当前会话最近 50 条。面板可查看候选发送、AI 选衣结果、指定选装、主 API 注入及警告错误。记录由调用处生成摘要，例如候选件数、匹配结果、实际附图张数或失败原因。选装结果摘要也可能出现人物名和服饰名。

[项目首页](./README.md) · [衣柜使用指南](./DESIGN.md) · [常见问题](./FAQ.md)
