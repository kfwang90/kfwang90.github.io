---
layout: default
title: "Horizon Summary: 2026-12-01 (EN)"
date: 2026-12-01
lang: en
items: [{"key": "rss:huggingface.co_blog_feed.xml:d8ce1ccdf4ac4fcb", "title": "IBM releases Granite Docling V2 compact vision-language models for document conversion", "anchor": "item-ai-news-1", "section": "AI News", "score": 9.0}, {"key": "rss:huggingface.co_blog_feed.xml:b0781d4fb6cfd139", "title": "AllenAI releases Olmicro: small open hybrid models", "anchor": "item-ai-news-2", "section": "AI News", "score": 8.0}, {"key": "hackernews:story:50710269", "title": "Cloudflare Releases Open-Weight Clairic System One Document Extraction Models", "anchor": "item-ai-news-3", "section": "AI News", "score": 7.0}, {"key": "rss:www.marktechpost.com_feed_:2b3927e0c6661b7a", "title": "DoorDash Cuts LLM Search Costs 98% with MCP Gateway", "anchor": "item-ai-news-4", "section": "AI News", "score": 7.0}, {"key": "hackernews:story:50712416", "title": "Hetzner launches EU-hosted inference API with Kolibri 1, caching", "anchor": "item-ai-news-5", "section": "AI News", "score": 6.0}, {"key": "rss:www.geekpark.net_rss:5868f53465677ef7", "title": "GeekPark hands-on test: Zhipu GLM-5.4 Loop Transformer architecture", "anchor": "item-ai-news-6", "section": "AI News", "score": 6.0}, {"key": "rss:www.geekpark.net_rss:09bd6352aade2825", "title": "Doubao's Xiaodou Personal AI Agent Enters Invite-Only Public Beta", "anchor": "item-ai-news-7", "section": "AI News", "score": 6.0}, {"key": "youtube:video:kqn_mSjSWMs", "title": "GitHub's Top Repos: Clone Apps, Generate Videos, 3D Print & More", "anchor": "item-social-hot-1", "section": "X / YouTube Highlights", "score": 7.0}]
---

> Showing 8 of 138 fetched items.

---

**AI News**
1. [IBM releases Granite Docling V2 compact vision-language models for document conversion](#item-ai-news-1) ⭐️ 9.0/10
2. [AllenAI releases Olmicro: small open hybrid models](#item-ai-news-2) ⭐️ 8.0/10
3. [Cloudflare Releases Open-Weight Clairic System One Document Extraction Models](#item-ai-news-3) ⭐️ 7.0/10
4. [DoorDash Cuts LLM Search Costs 98% with MCP Gateway](#item-ai-news-4) ⭐️ 7.0/10
5. [Hetzner launches EU-hosted inference API with Kolibri 1, caching](#item-ai-news-5) ⭐️ 6.0/10
6. [GeekPark hands-on test: Zhipu GLM-5.4 Loop Transformer architecture](#item-ai-news-6) ⭐️ 6.0/10
7. [Doubao&\#x27;s Xiaodou Personal AI Agent Enters Invite-Only Public Beta](#item-ai-news-7) ⭐️ 6.0/10

**X / YouTube Highlights**
1. [GitHub&\#x27;s Top Repos: Clone Apps, Generate Videos, 3D Print &amp; More](#item-social-hot-1) ⭐️ 7.0/10

---

## AI News

<a id="item-ai-news-1"></a>
### [IBM releases Granite Docling V2 compact vision-language models for document conversion](https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models) ⭐️ 9.0/10

IBM announced Granite Docling V2, a family of compact vision-language models for end-to-end document conversion, via the Hugging Face Hub. The blog post on Hugging Face&\#x27;s IBM Granite blog provides the release details. Specific model names, sizes, licensing, benchmarks, and usage code are not included in the supplied material.

rss · Hugging Face Blog · Nov 30, 15:10

**「Why it matters」** Practitioners needing smaller vision-language models for document understanding tasks \(PDF parsing, table extraction, layout analysis\) can evaluate these models on Hugging Face Hub. The first step is to visit the blog link for model cards, license terms, and inference examples before deciding whether to replace or supplement existing Docling or other document-conversion pipelines.

**Tags**: `#vision-language-model`, `#document-conversion`, `#IBM-Granite`, `#Docling`, `#Hugging-Face`

---

<a id="item-ai-news-2"></a>
### [AllenAI releases Olmicro: small open hybrid models](https://huggingface.co/blog/allenai/olmicro) ⭐️ 8.0/10

AllenAI announced Olmicro, a new family of small, efficient hybrid models built in the open, via a Hugging Face Blog post on 2026-11-30. The announcement indicates the models are available on the Hugging Face Hub, though the exact model versions, licensing terms, and usage examples were not provided in the supplied metadata. As the full article content is unavailable, details such as parameter counts, benchmark results, and access methods remain unverified.

rss · Hugging Face Blog · Nov 30, 16:17

**「Why it matters」** Practitioners looking for compact hybrid architectures for edge or resource-constrained deployment can explore the Olmicro models on the Hugging Face Hub as a potential drop-in replacement for larger models. The first step is to visit the AllenAI organization on Hugging Face, locate the Olmicro model cards, and run the provided inference examples to evaluate fit for your use case.

**Tags**: `#model-release`, `#small-models`, `#hybrid-models`, `#open-source`, `#hugging-face`

---

<a id="item-ai-news-3"></a>
### [Cloudflare Releases Open-Weight Clairic System One Document Extraction Models](https://blog.cloudflare.com/open-clairic/) ⭐️ 7.0/10

Cloudflare has released the Clairic System One document extraction models as open-weight under the Apache 2.0 license, enabling local deployment for OCR and parsing tasks. The release includes multiple model variants \(flash and full\) that practitioners on Hacker News are actively benchmarking against commercial alternatives like Scaledown and Jev. Community testing indicates the models now perform comparably to Scaledown with few errors, though pricing for the flash and full tiers is reported at 2x and 5x higher than some competitors. Users are discussing integration into custom pipelines involving layout detection \(Paddle, Docling Heron\), table extraction, and LLM post-processing.

hackernews · reddmachine · Dec 1, 03:08 · [Discussion](https://news.ycombinator.com/item?id=50710269)

**「Why It Matters」** Teams needing document extraction can now self-host a capable Apache 2.0-licensed model instead of relying solely on paid APIs, with the option to route simpler pages to lighter OCR and complex layouts to Clairic. First step: pull the model weights from Cloudflare&\#x27;s blog post or Hugging Face, test on your document corpus against your current pipeline \(e.g., Scaledown, Jev, or custom Paddle/Docling stacks\), and evaluate whether the quality gain justifies the higher compute cost for flash/full variants.

**Tags**: `#document-extraction`, `#OCR`, `#open-weight-models`, `#Cloudflare`, `#Apache-license`

---

<a id="item-ai-news-4"></a>
### [DoorDash Cuts LLM Search Costs 98% with MCP Gateway](https://www.marktechpost.com/2026/11/30/doordash-decoupled-search-grounding-mcp-gateway/) ⭐️ 7.0/10

MarkTechPost reports that DoorDash deployed an MCP Search Gateway in production, moving web search out of the LLM API and behind a shared gateway. The change reduced search cost from $7.90 to $0.110 per 1,000 queries — a 98% reduction — while matching native search accuracy, according to the article. The piece is a third-party summary; no official DoorDash engineering write-up, architecture details, or code are linked in the excerpt.

rss · MarkTechPost · Dec 1, 07:23

**「Why It Matters」** Teams running LLM-powered search grounding can evaluate this pattern to slash API costs without losing accuracy. The first step is to search for DoorDash&\#x27;s own engineering blog or technical talk for implementation details before attempting a similar decoupled gateway.

**Tags**: `#MCP`, `#search grounding`, `#cost optimization`, `#LLM production`, `#AI engineering`

---

<a id="item-ai-news-5"></a>
### [Hetzner launches EU-hosted inference API with Kolibri 1, caching](https://www.hetzner.com/ai/inference-api/) ⭐️ 6.0/10

Hetzner has launched an EU-hosted inference API with a simple interface, caching support, and integrated billing for existing Hetzner customers. The service currently offers the Kolibri 1 model from Aleph Alpha without upfront commitments, but Hacker News commenters note the model selection is limited — DeepSeek-4.1 Flash 1017 is absent — and pricing appears higher than some European competitors like Entrim. Users also raise concerns about long-term model availability, especially for embedding workflows. Official pricing tiers, full model catalog, API documentation, rate limits, authentication details, SDKs, and benchmarks are not yet published.

hackernews · PaoloBarbolini · Dec 1, 08:51 · [Discussion](https://news.ycombinator.com/item?id=50712416)

**「Why it matters」** European teams needing EU data residency and unified Hetzner billing can trial this API for Kolibri 1 workloads, but should compare pricing and model coverage against alternatives like Entrim before committing. First step: visit the official page to review current model list and request API access.

**Tags**: `#inference-api`, `#hetzner`, `#eu-hosting`, `#llm-serving`, `#cloud-ai`

---

<a id="item-ai-news-6"></a>
### [GeekPark hands-on test: Zhipu GLM-5.4 Loop Transformer architecture](http://www.geekpark.net/news/374703) ⭐️ 6.0/10

GeekPark tested Zhipu AI&\#x27;s new flagship GLM-5.4 \(750B parameters\), the first commercial model to deploy Loop Transformer architecture at this scale. The architecture loops 28 layers twice to deepen computation without adding parameters. In hands-on coding tasks — replicating a felt mini-game and a 3D pagoda — GLM-5.4 showed stronger long-chain logic decomposition and multi-file consistency than GLM-5.3, but exhibited over-thinking on short interactions, visual jitter, and less stable responsiveness. Zhipu addressed three engineering challenges: selective looping only for complex tasks, sliding-window KV cache sharing to control memory, and reusing first-pass sparse attention indices to limit latency. The company positions GLM-5.4 as a technical validation milestone, not a disruptive release, and confirms it is the final model on the current base before a larger next-generation base. No API pricing, access method, benchmark scores, or reproducible prompts were disclosed.

rss · 极客公园 · Nov 30, 14:10

**「Why it matters」** Developers evaluating Chinese models for coding agents should note GLM-5.4&\#x27;s improved stability on long, multi-file tasks — a direct result of the Loop architecture — but also its current roughness on short-turn interactions. If your workflow involves extended debugging loops or complex 3D/code generation, GLM-5.4 is worth a trial once API access opens; for rapid chat-style coding, wait for interaction polish. First step: monitor Zhipu&\#x27;s developer platform for API availability and pricing, then run a side-by-side comparison on a representative long-context coding task against your current model.

**Tags**: `#GLM-5.4`, `#Loop Transformer`, `#智谱AI`, `#模型实测`, `#Coding Agent`

---

<a id="item-ai-news-7"></a>
### [Doubao&\#x27;s Xiaodou Personal AI Agent Enters Invite-Only Public Beta](http://www.geekpark.net/news/374701) ⭐️ 6.0/10

ByteDance&\#x27;s Doubao launched &quot;Xiaodou&quot; \(小豆\), a personal AI agent, in public beta on November 24, 2024, accessible only via invite codes with a free quota. Geekpark&\#x27;s hands-on test shows deep Feishu integration for work tasks — daily briefings, meeting prep, document and chat summarization — but also surfaces privacy concerns as the agent reads private conversations. Life features \(health data, stock alerts, Douyin content curation, restaurant phone booking\) work but remain shallow; the agent cannot access internal app data such as Ziroom service details. Competing domestic agents from Tencent \(Xiao Wei\), Alibaba \(Qwen Go\), and others are still in limited testing.

rss · 极客公园 · Nov 30, 14:05

**「Why It Matters」** For knowledge workers already on Feishu, Xiaodou offers an immediately testable assistant that automates daily briefings, meeting prep, and task extraction — request an invite code to evaluate whether the productivity gain outweighs the privacy trade-off. For general users, current life features add little beyond existing super-apps; wait for deeper ecosystem integrations before investing setup time.

**Tags**: `#Personal AI Agent`, `#Doubao`, `#Product Review`, `#Beta Testing`, `#AI Assistant`

---

## X / YouTube Highlights

<a id="item-social-hot-1"></a>
### [GitHub&\#x27;s Top Repos: Clone Apps, Generate Videos, 3D Print &amp; More](https://www.youtube.com/watch?v=kqn_mSjSWMs) ⭐️ 7.0/10

This video from The Next New Thing channel showcases a curated list of top GitHub repositories for practical developer tools, including REA for reverse engineering apps, Hyperframes for AI-generated videos, and resources for 3D printing. Andrew Warner and Adam walk through each project with demos and link to a resource page for direct access to the repositories. The 26-minute overview is presented in partnership with Zapier and aims to help developers discover and evaluate open-source projects they can immediately use.

youtube · GitHub · Dec 1, 11:45

**「Why It&\#x27;s Hot」** The 26-minute video has attracted 86,000 views by curating practical GitHub repositories that let developers clone apps, generate videos, and 3D-print models, with a resource page linking directly to reproducible code.

<details><summary>References</summary>
<ul>
<li><a href="https://www.youtube.com/watch?v=kqn_mSjSWMs">GitHub’s top: Copy any app, create gorgeous videos, 3d print ...</a></li>

</ul>
</details>

**Tags**: `#GitHub`, `#Open Source Repositories`, `#Developer Tools`, `#Video Generation`, `#3D Printing`

---