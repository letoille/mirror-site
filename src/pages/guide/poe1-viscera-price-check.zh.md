---
title: POE1 S30 Covens 脏器怎么查价 — 类型、基底与魔镜市集搜索
description: POE1 3.30 Covens 脏器查价图文教程：默认只按类型和基底词缀搜索，不勾选基底；介绍固定词缀档位、魔镜 Ctrl+E 查价，以及市集数值和预算筛选。
keywords: POE1脏器查价,S30脏器,Covens,Viscera,脏器基底,脏器固定词缀,電極觸手,人造附肢,士兵之首,魔镜查价,魔镜市集
ogtype: article
ogimage: /shots/guides/poe1-viscera/market-query.webp
jsonld: jsonld/guide/poe1-viscera-price-check.html
---

<p class="guide-breadcrumb"><a href="/">魔镜</a> / <a href="/guide/">使用指南</a></p>

# POE1 S30 Covens 脏器查价与市集搜索

S30 Covens 新增了脏器（Viscera）。用魔镜可以在游戏里直接查价，也可以在市集按部位、基底和词缀数值搜索。

## 先看类型、基底和固定词缀

- **类型**：头部、上肢、躯干、下肢四种。市集里的对应按钮是「头部脏器」「手部脏器」「身体脏器」「腿部脏器」。
- **基底**：物品的名字，例如「士兵之首」「人造附肢」「電極觸手」。
- **固定词缀（Implicit）**：基底对应的效果。基底决定效果组，具体还要看档位与数值。

几个基底与固定词缀的例子：

| 基底 | 类型 | 固定词缀示例 |
|---|---|---|
| 士兵之首 | 头部 | 增加 23% 护甲 |
| 人造附肢 | 上肢 | 增加攻击技能 17% 范围效果 |
| 電極觸手 | 下肢 | +27% 闪电抗性 |

**同一基底可能有不同档位的固定效果。** 例如「電極觸手」的低档、中档分别提供 14–18%、22–28% 闪电抗性，高档则是 +2–3% 闪电抗性上限。基底与固定词缀已经绑定，默认按类型和当前固定词缀查价，不额外限定基底。

各基底的档位和范围可以在 [PoEDB 脏器列表](https://poedb.tw/cn/Viscera)查看。

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/en/price-appendage.avif"><img src="/shots/guides/poe1-viscera/en/price-appendage.webp" width="460" height="571" decoding="async" alt="人造附肢查价浮层：Arm Viscera 上肢类型，固定词缀为增加攻击技能 17% 范围效果"></picture>
<figcaption>英文浮层示例：顶部是基底 Artificial Appendage，下方 Arm Viscera 是类型，蓝色一行是当前固定词缀。</figcaption>
</figure>

## 在游戏里用魔镜查价

1. 启动魔镜，选好 **POE1、国际服和 Covens**。
2. 在游戏里把鼠标放到脏器上，按 <kbd>Ctrl</kbd> + <kbd>E</kbd>。
3. 浮层会显示基底、类型和识别到的固定词缀。默认不勾选基底，只按类型和基底词缀搜索，并把词缀当前数值作为下限。
4. 确认条件后，点击「搜索」。

以「電極觸手」为例：默认选择下肢脏器类型，闪电抗性的下限是 **27**，搜索下肢脏器中闪电抗性至少 27% 的物品，无需再勾选基底。

想纳入数值较低的同类脏器，可以把下限从 27 改成 22，再搜索。物品等级可以按需要另外设置，不必每次都限定。

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/en/price-galvanic.avif"><img src="/shots/guides/poe1-viscera/en/price-galvanic.webp" width="460" height="622" loading="lazy" decoding="async" alt="電極觸手英文查价浮层，Leg Viscera 类型，闪电抗性 27%，下限设置为 27"></picture>
<figcaption>图中基底勾选状态为旧版；当前默认只按类型和基底词缀搜索。下方的 total Elemental Resistance 是综合条件，不是额外一条固定词缀。</figcaption>
</figure>

## 把查价条件带到魔镜市集

点击浮层上的 **「魔镜市集」** 按钮，英文界面对应 **Mirror**，就能把当前类型和已勾选的词缀条件带到[市集](https://trade.kalandraeye.com/)，继续调整数值和预算。

搜索时需要保持魔镜客户端运行。

## 在市集手动搜索脏器

下面以「闪电抗性至少 27%、预算 30 混沌」的「電極觸手」为例。

### 1. 选游戏、赛季和类型

顶部选择 **POE1 → 国际服 → Covens**。

在分类栏点击 **联盟物品 → 任何脏器**，再点击 **腿部脏器**。如果搜其他部位，就切到对应的头部、手部或身体按钮。

### 2. 按需限定基底（可选）

按默认策略搜索时，保持「任意基底」即可。下面演示手动限定基底：打开左侧「基底」选择器，选择 **電極觸手 / Galvanic Tentacle**。可以用中文或英文搜索名字。

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/market-base.avif"><img src="/shots/guides/poe1-viscera/market-base.webp" width="1400" height="535" loading="lazy" decoding="async" alt="魔镜市集中文脏器分类，已选腿部脏器，在基底选择器中输入 Galvanic 找到電極觸手"></picture>
<figcaption>选择脏器部位后，基底列表随之缩小。输入 Galvanic，也能找到中文显示的「電極觸手」。</figcaption>
</figure>

### 3. 加固定词缀和数值

1. 点击 **全部官方词缀**；没看到时，先展开词缀组里的 **「…」更多词缀种类**。
2. 在词缀选择器右侧，把来源设为 **基底（Implicit）**。
3. 搜索「闪电抗性」，选择 **+#% 闪电抗性**。
4. 在这条条件的 **min** 中填入 **27**。

选中基底不会自动加入词缀数值条件，需要在这里设置。要找闪电抗性上限档，则选择 **+#% 闪电抗性上限**，并填写对应下限。

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/market-implicit.avif"><img src="/shots/guides/poe1-viscera/market-implicit.webp" width="760" height="270" loading="lazy" decoding="async" alt="全部官方词缀选择器，来源为基底，列出闪电抗性与闪电抗性上限等不同条件"></picture>
<figcaption>来源选「基底」，再按物品实际效果选词缀；闪电抗性和闪电抗性上限是两种条件。</figcaption>
</figure>

### 4. 设预算并搜索

价格上限填 **30**，计价选择 **混沌石等价物**，再点击「搜索」。

手动限定基底后，这组条件就是：**腿部脏器 + 電極觸手基底 + 闪电抗性 ≥ 27% + 价格 ≤ 30 混沌等价**。

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/market-query.avif"><img src="/shots/guides/poe1-viscera/market-query.webp" width="1400" height="535" loading="lazy" decoding="async" alt="中文市集筛选设置示例：電極觸手、闪电抗性下限 27、混沌等价价格上限 30"></picture>
<figcaption>市集筛选设置实拍，展示基底、词缀下限和预算的位置。</figcaption>
</figure>

---

**相关指南**：[国际服入坑与常用工具](/guide/international-starter.html) · [魔镜查价怎么用](/guide/price-check.html)
