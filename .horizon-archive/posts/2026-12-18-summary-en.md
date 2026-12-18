---
layout: default
title: "Horizon Summary: 2026-12-18 (EN)"
date: 2026-12-18
lang: en
items: [{"key": "github:search:DeusData/codebase-memory-mcp", "title": "DeusData/codebase-memory-mcp: Local code intelligence graph for AI agents via MCP", "anchor": "item-gh-trending-1", "section": "AI Dev Tools", "score": 8.0}, {"key": "github:search:xerj-org/xerj", "title": "xerj-org/xerj: AI search engine and MCP server for code, docs, and agent memory", "anchor": "item-gh-trending-2", "section": "AI Dev Tools", "score": 8.0}, {"key": "github:search:openqa-cn/codexqa", "title": "openqa-cn/codexqa: 11 local-first agent skills for AI coding assistants", "anchor": "item-gh-trending-3", "section": "AI Dev Tools", "score": 7.0}, {"key": "github:search:kajisho5/ffmpeg-skill", "title": "kajisho5/ffmpeg-skill: Local FFmpeg MCP skill pack for coding agents", "anchor": "item-gh-trending-4", "section": "AI Dev Tools", "score": 6.0}, {"key": "github:trending:google-gemini/gemini-skills", "title": "google-gemini/gemini-skills: Gemini AI agent skills framework", "anchor": "item-gh-trending-5", "section": "AI Dev Tools", "score": 5.0}, {"key": "rss:huggingface.co_blog_feed.xml:2a314de7e8671607", "title": "Hugging Face publishes guide on fine-tuning Nemotron 3.5 Decision for agent handoff", "anchor": "item-ai-news-1", "section": "AI News", "score": 8.0}, {"key": "rss:huggingface.co_blog_feed.xml:26040c66e29ca444", "title": "Hugging Face blog: adding segmentation and text-free pointing to vLLM for Molmo 3", "anchor": "item-ai-news-2", "section": "AI News", "score": 8.0}, {"key": "rss:simonwillison.net_atom_everything_:fc91640e9e6e4ffc", "title": "Datasette Paper adds collaborative markdown with live data embeds", "anchor": "item-ai-news-3", "section": "AI News", "score": 8.0}, {"key": "hackernews:story:50940325", "title": "Mistral 5 Nano and Flash models released with strong benchmarks", "anchor": "item-ai-news-4", "section": "AI News", "score": 7.0}, {"key": "hackernews:story:50936753", "title": "opencode v2.6.0 drops Electron for Rune, ~15× faster startup in benchmarks", "anchor": "item-ai-news-5", "section": "AI News", "score": 6.0}, {"key": "rss:the-decoder.com_feed_:4d895141d0a918dc", "title": "Claude Desktop Adds Quick Write for Cross-App Dictation", "anchor": "item-ai-news-6", "section": "AI News", "score": 6.0}, {"key": "rss:www.infoq.cn_feed:61a0e51b4042f4bb", "title": "Tencent Hunyuan Hy Image 3.5 announced with 2K pricing and agentic features", "anchor": "item-ai-news-7", "section": "AI News", "score": 6.0}]
---

> Showing 12 of 134 fetched items.

---

**AI Dev Tools**
1. [DeusData/codebase-memory-mcp: Local code intelligence graph for AI agents via MCP](#item-gh-trending-1) ⭐️ 8.0/10
2. [xerj-org/xerj: AI search engine and MCP server for code, docs, and agent memory](#item-gh-trending-2) ⭐️ 8.0/10
3. [openqa-cn/codexqa: 11 local-first agent skills for AI coding assistants](#item-gh-trending-3) ⭐️ 7.0/10
4. [kajisho5/ffmpeg-skill: Local FFmpeg MCP skill pack for coding agents](#item-gh-trending-4) ⭐️ 6.0/10
5. [google-gemini/gemini-skills: Gemini AI agent skills framework](#item-gh-trending-5) ⭐️ 5.0/10

**AI News**
1. [Hugging Face publishes guide on fine-tuning Nemotron 3.5 Decision for agent handoff](#item-ai-news-1) ⭐️ 8.0/10
2. [Hugging Face blog: adding segmentation and text-free pointing to vLLM for Molmo 3](#item-ai-news-2) ⭐️ 8.0/10
3. [Datasette Paper adds collaborative markdown with live data embeds](#item-ai-news-3) ⭐️ 8.0/10
4. [Mistral 5 Nano and Flash models released with strong benchmarks](#item-ai-news-4) ⭐️ 7.0/10
5. [opencode v2.6.0 drops Electron for Rune, ~15× faster startup in benchmarks](#item-ai-news-5) ⭐️ 6.0/10
6. [Claude Desktop Adds Quick Write for Cross-App Dictation](#item-ai-news-6) ⭐️ 6.0/10
7. [Tencent Hunyuan Hy Image 3.5 announced with 2K pricing and agentic features](#item-ai-news-7) ⭐️ 6.0/10

---

## AI Dev Tools

<a id="item-gh-trending-1"></a>
### [DeusData/codebase-memory-mcp: Local code intelligence graph for AI agents via MCP](https://github.com/DeusData/codebase-memory-mcp) ⭐️ 8.0/10

DeusData/codebase-memory-mcp builds a persistent local knowledge graph that connects code, documentation, and infrastructure for developers and AI coding assistants. It exposes the graph through MCP tools and integrations with Cursor, Claude Code, Codex, and other agents, and adds change-aware test selection to optimize test runs. The core is written in C, and the project shows high community activity with over 50k stars and recent commits.

github · DeusData · Dec 18, 02:15

**「Why Recommended」** It plugs directly into the context-supply step of AI-assisted development, replacing ad-hoc code search with a queryable graph and adding automated test selection based on actual changes — useful for teams using Cursor, Claude Code, or Codex who want faster, more accurate AI suggestions and leaner test cycles.

**Tags**: `#code-intelligence`, `#mcp`, `#ai-coding-assistant`, `#graph-database`, `#test-selection`

---

<a id="item-gh-trending-2"></a>
### [xerj-org/xerj: AI search engine and MCP server for code, docs, and agent memory](https://github.com/xerj-org/xerj) ⭐️ 8.0/10

xerj is a single Rust binary that indexes code, documentation, logs, and structured data to provide BM25 full-text, vector, and hybrid search with an Elasticsearch-compatible API. It serves as an MCP server supplying agent memory and RAG context, and includes a Corpus Hub with hundreds of pre-built reference corpora. The project is actively maintained with recent pushes and has substantial community adoption.

github · xerj-org · Dec 18, 02:15

**「Why Recommended」** It replaces grep and fragmented search tooling by giving developers and AI agents a unified, local-first search layer that works across code, docs, and data — ideal for teams building RAG pipelines or wanting instant code navigation without managing Elasticsearch. The 27.6k stars and recent activity signal a healthy, production-ready tool for the context-supply stage of AI-assisted development.

**Tags**: `#code-search`, `#agent-memory`, `#mcp-server`, `#rag`, `#rust`

---

<a id="item-gh-trending-3"></a>
### [openqa-cn/codexqa: 11 local-first agent skills for AI coding assistants](https://github.com/openqa-cn/codexqa) ⭐️ 7.0/10

codexqa provides 11 local-first agent skills that integrate with Cursor, Claude Code, Codex, and OpenClaw to automate change impact analysis, AI code review, defect scanning, test case generation, and browser replay for root cause analysis. It targets the code review, testing, and debugging phases of development using Python. The project shows early adoption signals with 323 stars and recent pushes, but limited forks \(5\) and open issues \(6\) suggest it is still in an experimental or early usable stage.

github · openqa-cn · Dec 18, 02:15

**「Why Recommended」** It consolidates multiple high-value AI-assisted workflows — review, testing, impact analysis, and debugging — into a single local-first skill set that works across popular coding agents, reducing context switching for developers who already use Cursor, Claude Code, or Codex. The 323 stars indicate community interest, making it worth evaluating for teams looking to augment their review and test generation steps without sending code off-machine.

**Tags**: `#ai-code-review`, `#ai-testing`, `#change-impact-analysis`, `#browser-automation`, `#coding-agent`

---

<a id="item-gh-trending-4"></a>
### [kajisho5/ffmpeg-skill: Local FFmpeg MCP skill pack for coding agents](https://github.com/kajisho5/ffmpeg-skill) ⭐️ 6.0/10

kajisho5/ffmpeg-skill provides 41 FFmpeg tools wrapped as an MCP server, letting coding agents like Claude Code, Cursor, and Codex perform local video editing tasks such as cutting, captioning, reframing, and loudness normalization without cloud APIs. Built in Python, it offers a machine-readable contract for agent integration and is actively maintained with over 17k stars.

github · kajisho5 · Dec 18, 02:15

**「Why Recommended」** It extends AI coding agents with offline multimedia processing capabilities, filling a gap for developers who need video/audio manipulation directly in their agent workflows, and its high star count signals strong community adoption.

**Tags**: `#ffmpeg`, `#video-editing`, `#mcp-server`, `#coding-agent-tools`, `#audio-processing`

---

<a id="item-gh-trending-5"></a>
### [google-gemini/gemini-skills: Gemini AI agent skills framework](https://github.com/google-gemini/gemini-skills) ⭐️ 5.0/10

This repository provides a skills framework for the Gemini API and SDK, letting developers define custom capabilities for AI agents. It targets the context-provision and agent-tooling layer of AI-assisted development, implemented in Python. Maturity is unclear due to limited public documentation and code access, though the 6,000+ stars indicate recent community interest.

github · google-gemini · Dec 18, 02:15

**「Why Recommended」** It fits the context-provision/agent-tooling phase by letting teams extend Gemini agents with domain-specific skills, potentially replacing ad-hoc prompt engineering with reusable skill modules. The star surge suggests active exploration, making it worth evaluating for teams building custom Gemini-powered workflows.

**Tags**: `#AI-agent`, `#Gemini`, `#skill-framework`, `#Google`, `#Python`

---

## AI News

<a id="item-ai-news-1"></a>
### [Hugging Face publishes guide on fine-tuning Nemotron 3.5 Decision for agent handoff](https://huggingface.co/blog/nvidia/nemotron-decide-handoff) ⭐️ 8.0/10

Hugging Face published a blog post on December 17, 2026, titled &quot;Fine-Tuning NVIDIA Nemotron 3.5 Decision for Model Handoff in Agents.&quot; The post is described as a hands-on guide covering practical implementation details for fine-tuning NVIDIA&\#x27;s Nemotron 3.5 Decision model to handle model handoff in agent systems. No further content from the article is available in the provided materials.

rss · Hugging Face Blog · Dec 17, 22:51

**「Why it matters」** AI practitioners building agent workflows that require routing between multiple models can use this tutorial to implement handoff logic with Nemotron 3.5 Decision. The first step is to read the full blog post at the Hugging Face URL for the complete fine-tuning procedure, dataset preparation, and deployment guidance.

**Tags**: `#fine-tuning`, `#Nemotron`, `#agent-handoff`, `#NVIDIA`, `#Hugging Face`

---

<a id="item-ai-news-2"></a>
### [Hugging Face blog: adding segmentation and text-free pointing to vLLM for Molmo 3](https://huggingface.co/blog/allenai/molmo3-vllm) ⭐️ 8.0/10

Hugging Face published a technical blog post explaining how to extend vLLM with segmentation and text-free pointing capabilities for the Molmo 3 multimodal model. The post covers implementation details for integrating these features into the high-throughput inference engine. Molmo 3 is a multimodal model from AllenAI, and vLLM is a popular open-source LLM serving framework.

rss · Hugging Face Blog · Dec 17, 19:24

**「Why it matters」** Developers deploying Molmo 3 for multimodal tasks can now add segmentation and pointer-based interaction without leaving the vLLM stack. If you need to run Molmo 3 with these capabilities at scale, read the blog for the integration pattern and start by adapting the provided code examples to your inference pipeline.

**Tags**: `#vLLM`, `#Molmo`, `#multimodal`, `#segmentation`, `#inference`

---

<a id="item-ai-news-3"></a>
### [Datasette Paper adds collaborative markdown with live data embeds](https://simonwillison.net/2026/Dec/17/datasette-paper/) ⭐️ 8.0/10

Datasette Paper is a new plugin for Datasette that enables real-time collaborative markdown editing with multiple simultaneous authors. It allows embedding live Datasette tables and SQL query results directly into documents via URL pasting or slash commands, and supports extensible custom widgets such as a Leaflet map view for earthquake data. The plugin is developed by Alex Garcia, demonstrated in a Datasette Advent Day 17 video, and its source code is available on GitHub at github.com/datasette/datasette-paper.

rss · Simon Willison · Dec 17, 21:14

**「Why it matters」** Teams already using Datasette can install this plugin to create living data documents that combine narrative markdown with always-current query results, useful for incident runbooks, data exploration notebooks, or collaborative reporting. First step: add datasette-paper to your Datasette instance and test the collaborative editing and embed features with your own tables.

**Tags**: `#datasette`, `#plugin`, `#collaborative-editing`, `#markdown`, `#data-documentation`

---

<a id="item-ai-news-4"></a>
### [Mistral 5 Nano and Flash models released with strong benchmarks](https://mistral.ai/news/mistral-5/) ⭐️ 7.0/10

Mistral has released Mistral 5 Nano and Flash models, with community benchmarks showing Nano scoring 64 on the AA cybersecurity index \(matching Kimi K3.1\) and Flash achieving 41/43 on a data analytics exam \(A grade\), outperforming Haiku 5.5 \(B\), DeepSeek V4.1 Flash \(A-\), and Muse Ember 1.1 \(B+\). The models are reported as locally runnable on DGX Spark or Strix Halo hardware with 5-6 bit quantization, and Nano is available on Hugging Face as NemoChonk-Nano-95B-A7B-Prev. Full official specifications including context length, licensing, exact pricing, and API access are not yet confirmed; practitioners should verify details on mistral.ai before adoption.

hackernews · terramex · Dec 17, 18:33 · [Discussion](https://news.ycombinator.com/item?id=50940325)

**「Why it matters」** Security teams can evaluate Nano for always-on commit scanning given its cybersecurity benchmark parity with larger models at lower hardware cost, while data analytics workloads can test Flash as a price-class leader. First step: pull the Nano weights from Hugging Face and run local inference tests on available hardware to validate benchmark claims against your specific use cases.

**Tags**: `#Mistral`, `#LLM-release`, `#benchmark-results`, `#local-inference`, `#cybersecurity`

---

<a id="item-ai-news-5"></a>
### [opencode v2.6.0 drops Electron for Rune, ~15× faster startup in benchmarks](https://opencode.ai/changelog/v2.6.0) ⭐️ 6.0/10

The opencode project released v2.6.0, migrating its desktop app from Electron to Rune, a Rust-based native framework. A Hacker News discussion cites benchmarks from the project&\#x27;s pull requests showing Windows warm-startup improvements: first paint dropped from 556 ms to 38.1 ms \(14.6×\) and input-ready time from 597 ms to 40.0 ms \(14.9×\). The discussion references the Electron PR \(\#50327\) and the Rust migration PR as sources. The 100× speedup mentioned in the project&\#x27;s changelog is not reflected in the published benchmarks, which show roughly 15× gains. This is a community discussion, not an official release note, so installation steps, API changes, and licensing details are not included here.

hackernews · wondersky · Dec 17, 15:01 · [Discussion](https://news.ycombinator.com/item?id=50936753)

**「Why it matters」** Developers evaluating Electron alternatives can use these concrete startup numbers as a reference point for Rune&\#x27;s performance. If you maintain an Electron-based desktop app and care about cold-start latency or memory footprint, the opencode migration serves as a real-world case study. Next step: check the opencode repository and Rune documentation for migration guides, API compatibility, and platform support before planning a switch.

**Tags**: `#desktop-development`, `#electron-alternative`, `#rust`, `#performance-benchmarks`, `#rune-framework`

---

<a id="item-ai-news-6"></a>
### [Claude Desktop Adds Quick Write for Cross-App Dictation](https://the-decoder.com/claudes-new-quick-write-feature-lets-you-dictate-into-almost-any-desktop-app/) ⭐️ 6.0/10

Anthropic has added a &quot;Quick Write&quot; feature to the Claude desktop app for Mac, Windows, and Linux. Users can dictate into almost any application via a keyboard shortcut, and the AI automatically cleans up the transcribed text. The update also brings dictation support for 60 languages, live translation on smartphones, and a voice mode that creates presentations or documents while the user keeps speaking. The article does not specify the app version, release channel \(stable or beta\), pricing tier, the exact keyboard shortcut, enablement steps, or system requirements.

rss · The Decoder · Dec 17, 20:02

**「Why It Matters」** This feature is useful for anyone who wants hands-free text entry across multiple desktop apps with AI-powered cleanup, especially multilingual users and those who prefer voice-driven document creation. To start using it, check Anthropic&\#x27;s official release notes or the Claude desktop app update channel for the current version, availability, and setup instructions.

**Tags**: `#Claude`, `#Anthropic`, `#dictation`, `#voice-input`, `#desktop-app`

---

<a id="item-ai-news-7"></a>
### [Tencent Hunyuan Hy Image 3.5 announced with 2K pricing and agentic features](https://www.infoq.cn/article/FtvUuyMoHeWqicIqL840?utm_source=rss&amp;utm_medium=article) ⭐️ 6.0/10

InfoQ reports that Tencent has officially released Hunyuan Hy Image 3.5, pricing 2K-resolution images at 0.2 CNY each and positioning the model for &quot;Agentic suite creation&quot; rather than single-image generation. The article body was not provided, so access method \(API, web UI, open weights\), rate limits, licensing, and integration details remain unverified.

rss · InfoQ 中文 · Dec 17, 11:56

**「Why it matters」** If the pricing and agentic workflow claims hold, teams needing high-volume 2K image generation or multi-step creative pipelines could evaluate this against existing APIs. First step: locate the official product page or API docs to confirm availability, authentication, and usage terms before any integration work.

**Tags**: `#image-generation`, `#tencent-hunyuan`, `#api-pricing`, `#agentic-workflow`, `#multimodal-ai`

---