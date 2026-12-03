---
layout: default
title: "Horizon Summary: 2026-12-03 (ZH)"
date: 2026-12-03
lang: zh
items: [{"key": "github:trending:jingyaogong/minimind", "title": "jingyaogong/minimind: 两小时从零训练 64M 参数 LLM 教学演示", "anchor": "item-gh-trending-1", "section": "GitHub AI 开发工具", "score": 5.0}, {"key": "hackernews:story:50749376", "title": "OpenEuroLLM 发布 Prelude 9B，全套训练制品 Apache 2.0 开源", "anchor": "item-ai-news-1", "section": "AI 热门新闻", "score": 9.0}, {"key": "hackernews:story:50750276", "title": "Tailscale v1.106 加入 Kyber-768 混合密钥交换，抗收集即解密", "anchor": "item-ai-news-2", "section": "AI 热门新闻", "score": 7.0}, {"key": "rss:huggingface.co_blog_feed.xml:c86dc9c84cf7f490", "title": "Molmo 3：开源视觉语言模型新增 3D 理解与定位能力", "anchor": "item-ai-news-3", "section": "AI 热门新闻", "score": 7.0}, {"key": "rss:huggingface.co_blog_feed.xml:cbe7fe7c43bf2c42", "title": "Hugging Face 发布 VisionPsy2：面向端侧部署的亚 1B 参数视觉语言模型", "anchor": "item-ai-news-4", "section": "AI 热门新闻", "score": 7.0}, {"key": "rss:simonwillison.net_atom_everything_:70f15eaf69d2d8ff", "title": "Datasette Charts 插件发布：自动根据数据形状推荐图表", "anchor": "item-ai-news-5", "section": "AI 热门新闻", "score": 7.0}]
---

> 今日抓取 126 条内容，收录 6 条。

---

**GitHub AI 开发工具**
1. [jingyaogong/minimind: 两小时从零训练 64M 参数 LLM 教学演示](#item-gh-trending-1) ⭐️ 5.0/10

**AI 热门新闻**
1. [OpenEuroLLM 发布 Prelude 9B，全套训练制品 Apache 2.0 开源](#item-ai-news-1) ⭐️ 9.0/10
2. [Tailscale v1.106 加入 Kyber-768 混合密钥交换，抗收集即解密](#item-ai-news-2) ⭐️ 7.0/10
3. [Molmo 3：开源视觉语言模型新增 3D 理解与定位能力](#item-ai-news-3) ⭐️ 7.0/10
4. [Hugging Face 发布 VisionPsy2：面向端侧部署的亚 1B 参数视觉语言模型](#item-ai-news-4) ⭐️ 7.0/10
5. [Datasette Charts 插件发布：自动根据数据形状推荐图表](#item-ai-news-5) ⭐️ 7.0/10

---

## GitHub AI 开发工具

<a id="item-gh-trending-1"></a>
### [jingyaogong/minimind: 两小时从零训练 64M 参数 LLM 教学演示](https://github.com/jingyaogong/minimind) ⭐️ 5.0/10

该仓库提供一个教学演示，展示如何在约 2 小时内从零训练一个 64M 参数的小型 LLM，使用 Python 和 PyTorch 实现。它旨在帮助学习者理解 LLM 训练基础，而非直接提升日常开发工作流。项目处于实验性/教学阶段，非生产就绪工具。

github · jingyaogong · 12月3日 22:05

**「推荐理由」** 适合想从零掌握 LLM 训练全流程的学生、研究者或爱好者，作为理解模型构建原理的入门教材；不适用于代码编写、审查、测试或交付等工程环节。目前累计 7.5 万星反映其在教学社区的关注度。

**标签**: `#LLM-training`, `#educational`, `#PyTorch`, `#small-model`, `#from-scratch`

---

## AI 热门新闻

<a id="item-ai-news-1"></a>
### [OpenEuroLLM 发布 Prelude 9B，全套训练制品 Apache 2.0 开源](https://openeurollm.eu/blog/prelude-announcement) ⭐️ 9.0/10

OpenEuroLLM 发布 Prelude 9B，这是一个 90 亿参数的欧洲开源大语言模型，基础模型、预/后退火检查点、中间检查点、训练数据、训练代码与配置、W&amp;B 训练日志及评测结果均已在 Apache 2.0 许可下公开，可立即下载、运行、微调或继续训练。指令微调版本尚未发布。32B 版本正在训练中，进度可在 Hugging Face Space 实时查看。模型在 Leonardo 与 LUMI 超算（EuroHPC JU 支持）上训练。

hackernews · magru · 12月3日 17:32 · [社区讨论](https://news.ycombinator.com/item?id=50749376)

**「实用价值」** 想研究完整训练流程、复现或继续预训练的工程师可直接拿走全部制品；需要合规可商用的中小型基座模型的团队可立即部署。第一步：从 Hugging Face 下载基础模型权重与训练代码，按 README 复现或微调。

**标签**: `#open-source-llm`, `#model-release`, `#apache-2.0`, `#training-transparency`, `#european-ai`

---

<a id="item-ai-news-2"></a>
### [Tailscale v1.106 加入 Kyber-768 混合密钥交换，抗收集即解密](https://tailscale.com/blog/pqc-key-exchange) ⭐️ 7.0/10

Tailscale 在 v1.106 版本中为 WireGuard 隧道引入了 Kyber-768 与 X25519 的混合密钥交换，现已可升级使用。该方案针对「收集即解密」（HNDL）威胁提供抗量子保护，但仅覆盖临时密钥交换环节，认证仍依赖经典椭圆曲线，不具备完整的中间人攻击抗量子能力。官方博客已公开实现细节与威胁模型说明。

hackernews · tatersolid · 12月3日 18:29 · [社区讨论](https://news.ycombinator.com/item?id=50750276)

**「实用价值」** 运行 Tailscale 网络的团队可立即升级到 v1.106 获得 HNDL 抗性，首要动作是更新客户端与服务端版本；需注意认证层仍为经典密码学，长期仍需关注后量子认证方案的演进。

**标签**: `#Tailscale`, `#Post-Quantum Cryptography`, `#WireGuard`, `#Networking`, `#Security`

---

<a id="item-ai-news-3"></a>
### [Molmo 3：开源视觉语言模型新增 3D 理解与定位能力](https://huggingface.co/blog/allenai/molmo3) ⭐️ 7.0/10

AllenAI 在 Hugging Face 博客发布 Molmo 3，宣称这是一个具备 3D 理解与定位能力的开源视觉语言模型。目前仅有标题、来源与发布时间等元数据，文章正文、模型权重获取方式、许可证、基准测试结果等关键细节均未在提供的材料中出现，无法确认是否已可直接下载使用。

rss · Hugging Face Blog · 12月3日 15:55

**「对实践者的意义」** 若博文后续给出权重、Transformers 集成代码与许可证（AllenAI 过往多采用 Apache 2.0），开发者可在本地或云端直接试用、对比或替换现有 VLM，用于需要 3D 空间推理的机器人、AR/VR 或具身智能任务。第一步是打开原文链接确认可用性与硬件要求。

**标签**: `#Vision-Language Model`, `#3D Understanding`, `#Open Model`, `#AllenAI`, `#Hugging Face`

---

<a id="item-ai-news-4"></a>
### [Hugging Face 发布 VisionPsy2：面向端侧部署的亚 1B 参数视觉语言模型](https://huggingface.co/blog/qvac/visionpsy2-blog) ⭐️ 7.0/10

Hugging Face 博客发布 VisionPsy2，这是一个参数量低于 1B 的视觉语言模型（VLM），主打端侧部署。博文通常会包含模型卡、安装说明、使用示例与基准测试，但目前仅有标题与标签信息，具体模型名称、版本、许可证、量化选项、硬件要求等可落地细节尚未在提供的材料中确认。

rss · Hugging Face Blog · 12月3日 05:01

**「实用价值」** 关注端侧多模态应用的开发者可前往 Hugging Face 博客（https://huggingface.co/blog/qvac/visionpsy2-blog）查看完整技术细节与模型下载链接，首要步骤是确认模型许可证与量化格式是否满足目标设备的部署约束。

**标签**: `#VLM`, `#on-device`, `#Hugging Face`, `#vision-language-model`, `#sub-1B`

---

<a id="item-ai-news-5"></a>
### [Datasette Charts 插件发布：自动根据数据形状推荐图表](https://simonwillison.net/2026/Dec/2/datasette-charts/) ⭐️ 7.0/10

Simon Willison 发布 Datasette Charts 插件，可根据数据结构自动推荐可视化图表。演示视频使用 iNaturalist 褐鹈鹕观测数据，展示了地图、折线图、柱状图、日历热力图和箱线图等多种图表类型。项目地址为 charts.datasette.io，视频演示可在 YouTube 查看。

rss · Simon Willison · 12月2日 23:59

**「实用价值」** 适合使用 Datasette 做数据探索的开发者和分析师，首次尝试可访问 charts.datasette.io 了解安装方式，或观看演示视频评估是否适合现有数据集的可视化需求。

**标签**: `#datasette`, `#visualization`, `#plugin`, `#data-exploration`, `#charts`

---