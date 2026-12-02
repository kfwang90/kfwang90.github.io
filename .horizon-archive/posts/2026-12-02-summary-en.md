---
layout: default
title: "Horizon Summary: 2026-12-02 (EN)"
date: 2026-12-02
lang: en
items: [{"key": "rss:simonwillison.net_atom_everything_:8fdf28f61edc302e", "title": "Datasette 1.0a46 adds browser-based streaming CSV/TSV imports of any size", "anchor": "item-ai-news-1", "section": "AI News", "score": 9.0}, {"key": "rss:huggingface.co_blog_feed.xml:b63be8ae138dbd99", "title": "MolmoWeb 2: Open visual web agent advanced via reinforcement learning", "anchor": "item-ai-news-2", "section": "AI News", "score": 8.0}, {"key": "rss:simonwillison.net_atom_everything_:3e0f5d5d0d5d64ac", "title": "Astral's ty 1.0: Fast Python Type Checker Hits Production Ready", "anchor": "item-ai-news-3", "section": "AI News", "score": 8.0}, {"key": "hackernews:story:50724017", "title": "Simon Willison: Code-driven AI illustrations beat raster image models for developers", "anchor": "item-ai-news-4", "section": "AI News", "score": 7.0}, {"key": "rss:the-decoder.com_feed_:a7b044fbfc3d3e2d", "title": "Google DeepMind releases Cellgemma for single-GPU drug response prediction", "anchor": "item-ai-news-5", "section": "AI News", "score": 7.0}, {"key": "rss:the-decoder.com_feed_:56077ed2a29868e9", "title": "Google Search Console adds AI traffic reports for Overviews and AI Mode", "anchor": "item-ai-news-6", "section": "AI News", "score": 6.0}, {"key": "rss:www.marktechpost.com_feed_:1b3846f9721e43e7", "title": "Amazon Releases Ergo 1.1T MoE Model for Agentic Coding", "anchor": "item-ai-news-7", "section": "AI News", "score": 6.0}, {"key": "rss:simonwillison.net_atom_everything_:4f23a24025ba47db", "title": "AT Protocol Spaces Public Beta Launches Private Data Sharing", "anchor": "item-ai-news-8", "section": "AI News", "score": 6.0}]
---

> Showing 8 of 134 fetched items.

---

**AI News**
1. [Datasette 1.0a46 adds browser-based streaming CSV/TSV imports of any size](#item-ai-news-1) ⭐️ 9.0/10
2. [MolmoWeb 2: Open visual web agent advanced via reinforcement learning](#item-ai-news-2) ⭐️ 8.0/10
3. [Astral&\#x27;s ty 1.0: Fast Python Type Checker Hits Production Ready](#item-ai-news-3) ⭐️ 8.0/10
4. [Simon Willison: Code-driven AI illustrations beat raster image models for developers](#item-ai-news-4) ⭐️ 7.0/10
5. [Google DeepMind releases Cellgemma for single-GPU drug response prediction](#item-ai-news-5) ⭐️ 7.0/10
6. [Google Search Console adds AI traffic reports for Overviews and AI Mode](#item-ai-news-6) ⭐️ 6.0/10
7. [Amazon Releases Ergo 1.1T MoE Model for Agentic Coding](#item-ai-news-7) ⭐️ 6.0/10
8. [AT Protocol Spaces Public Beta Launches Private Data Sharing](#item-ai-news-8) ⭐️ 6.0/10

---

## AI News

<a id="item-ai-news-1"></a>
### [Datasette 1.0a46 adds browser-based streaming CSV/TSV imports of any size](https://simonwillison.net/2026/Dec/1/large-csv-imports-in-datasette-datasette-advent-day-1/) ⭐️ 9.0/10

Datasette 1.0a46 \(released 2026-12-01\) introduces large CSV and TSV imports via the browser upload tool. Files of any size are streamed and parsed client-side, then sent to Datasette&\#x27;s insert API in batches. The release demo imports 26,000 iNaturalist observation rows in seconds, and also shows new faceting and a column selection/reordering UI. The same alpha adds a &quot;Related rows&quot; panel on row pages that lists incoming many-to-one foreign key rows. The feature is available now in the alpha release; install or upgrade with \`pip install -U datasette==1.0a46\`.

rss · Simon Willison · Dec 1, 23:59

**「Why it matters」** Data practitioners who use Datasette can now load arbitrarily large CSV/TSV files without server-side memory pressure or timeout issues — just drag and drop in the browser. If you currently script bulk loads or hit size limits, upgrade to 1.0a46 and try the new upload flow on a sample file first; the batched client-side parsing means you can import files larger than available server RAM.

**Tags**: `#datasette`, `#csv-import`, `#data-tools`, `#open-source`, `#python`

---

<a id="item-ai-news-2"></a>
### [MolmoWeb 2: Open visual web agent advanced via reinforcement learning](https://huggingface.co/blog/allenai/molmoweb2) ⭐️ 8.0/10

Hugging Face&\#x27;s blog announces MolmoWeb 2, an open-source visual web agent trained with reinforcement learning. The post introduces the model as an advancement for open visual web agents, though full details such as license, hardware requirements, and benchmark results are not provided in the announcement.

rss · Hugging Face Blog · Dec 2, 15:59

**「Why it matters」** Developers building visual web agents can now experiment with an open-source model trained via reinforcement learning; the first step is to visit the Hugging Face Hub for model weights, code, and usage instructions.

**Tags**: `#visual-web-agents`, `#reinforcement-learning`, `#open-source`, `#multimodal`, `#hugging-face`

---

<a id="item-ai-news-3"></a>
### [Astral&\#x27;s ty 1.0: Fast Python Type Checker Hits Production Ready](https://simonwillison.net/2026/Dec/1/ty/) ⭐️ 8.0/10

Astral&\#x27;s ty type checker for Python has reached version 1.0 and is now recommended for production use. The tool is the default type checker at OpenAI, covering many millions of lines of critical Python code, with internal migration yielding a median 24x speedup and 73% reduction in peak memory usage. ty includes built-in support for Django when the django-types package is installed. The release is announced on Astral&\#x27;s blog with links to GitHub, documentation, and a Hacker News discussion.

rss · Simon Willison · Dec 1, 21:53

**「Why It Matters」** Python teams evaluating type checkers can now consider ty as a production-validated alternative with dramatic performance gains; the first step is to install ty and, for Django projects, add django-types to enable framework-aware checking.

**Tags**: `#python`, `#type-checking`, `#astral`, `#django`, `#developer-tools`

---

<a id="item-ai-news-4"></a>
### [Simon Willison: Code-driven AI illustrations beat raster image models for developers](https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/) ⭐️ 7.0/10

Simon Willison argues that having LLMs write code \(SVG, HTML/CSS, Canvas\) to generate illustrations is more useful for developers than raster image models. He notes Anthropic&\#x27;s decision not to build a native text-to-image model hasn&\#x27;t hurt Claude&\#x27;s utility for visual design tasks, since regular Claude can produce editable, version-controllable code assets that business customers need. The Hacker News discussion includes practitioners confirming they already drive tools like Darktable and Blender via LLM-generated code.

hackernews · gmays · Dec 2, 01:56 · [Discussion](https://news.ycombinator.com/item?id=50724017)

**「Why it matters」** Developers who need editable, version-controllable visual assets can try prompting Claude \(or other code-capable LLMs\) to generate SVG, HTML/CSS, or Python/Blender code instead of reaching for raster image models — the output is directly tweakable and fits into existing code workflows.

**Tags**: `#AI-assisted coding`, `#code-driven visuals`, `#Claude`, `#SVG generation`, `#practical AI tools`

---

<a id="item-ai-news-5"></a>
### [Google DeepMind releases Cellgemma for single-GPU drug response prediction](https://the-decoder.com/google-deepminds-new-ai-maps-active-human-genes-to-predict-how-drugs-and-immune-signals-alter-cell-behavior/) ⭐️ 7.0/10

According to The Decoder, Google DeepMind has released Cellgemma, an open AI model built on Gemma 4 that predicts how human cells react to drugs. The model was trained on over 564 million cell states and can run on a single GPU. In an early lab test, researchers used Cellgemma to identify a way to resensitize thyroid cancer cells that had resisted treatment.

rss · The Decoder · Dec 2, 12:59

**「Why it matters」** Academic labs without access to large compute clusters can now experiment with a model that predicts cellular drug responses without physical experiments. Practitioners should first locate the official release, license, and download link — details the article does not provide — before attempting to integrate Cellgemma into drug discovery workflows.

**Tags**: `#AI for biology`, `#drug discovery`, `#open models`, `#Gemma`, `#computational biology`

---

<a id="item-ai-news-6"></a>
### [Google Search Console adds AI traffic reports for Overviews and AI Mode](https://the-decoder.com/google-is-finally-showing-website-owners-how-much-traffic-ai-powered-search-actually-sends-them/) ⭐️ 6.0/10

Google Search Console is rolling out four new features that let publishers track traffic from AI Overviews and AI Mode, including impression share, clicks, and CTR for generative AI query groups. New AI reports also cover referrals from YouTube, Instagram, TikTok, and X, while Property Groups aggregate cross-channel data into a single view. The Decoder reports these features are being added, but does not specify rollout timing, enablement steps, or data limitations.

rss · The Decoder · Dec 1, 20:36

**「Why It Matters」** SEO and content teams using Search Console can now measure how much traffic AI-powered search actually sends, enabling data-driven decisions on content strategy for generative search. First step: open Search Console and look for the new AI query groups and AI reports sections to start monitoring AI Overview and AI Mode performance.

**Tags**: `#SEO`, `#Google Search Console`, `#AI Search`, `#Analytics`, `#Traffic Analysis`

---

<a id="item-ai-news-7"></a>
### [Amazon Releases Ergo 1.1T MoE Model for Agentic Coding](https://www.marktechpost.com/2026/12/01/amazon-ergo-open-weight-coding-model/) ⭐️ 6.0/10

According to MarkTechPost, Amazon has released Ergo, a 1.1-trillion-parameter open-weight mixture-of-experts model with 55 billion active parameters and a 1-million-token context window, designed for agentic coding tasks. The model reportedly scores 74.2% on the DeepSWE benchmark and can be deployed on Amazon Bedrock or self-hosted using vLLM and SGLang. The article is a third-party summary; no primary Amazon announcement, license details, download links, or usage instructions are provided, so readers should verify availability and terms through official Amazon channels.

rss · MarkTechPost · Dec 2, 06:25

**「Why It Matters」** Developers building coding agents can evaluate Ergo as a large-context, open-weight option that runs on managed Bedrock infrastructure or on self-hosted vLLM/SGLang setups. The practical first step is to check Amazon&\#x27;s official model catalog or Bedrock console for access, licensing, and deployment guides before integrating it into agentic workflows.

**Tags**: `#open-weight model`, `#MoE`, `#agentic coding`, `#Amazon Bedrock`, `#vLLM`

---

<a id="item-ai-news-8"></a>
### [AT Protocol Spaces Public Beta Launches Private Data Sharing](https://simonwillison.net/2026/Dec/1/at-protocol-spaces/) ⭐️ 6.0/10

AT Protocol, the open protocol behind Bluesky, has released the Spaces public beta, introducing private and selectively shared data on users&\#x27; Personal Data Servers \(PDS\). Previously all AT Protocol data was public; Spaces lets users attach private data to a group \(a &quot;space&quot;\) whose members can read that data from the user&\#x27;s PDS, such as the free Bluesky-hosted bsky.social. The feature is framed as a platform for developers to build applications with group-based sharing, not yet an end-user feature. The announcement comes from the official AT Protocol blog, summarized by Simon Willison.

rss · Simon Willison · Dec 1, 20:48

**「Why It Matters」** Developers building on AT Protocol or Bluesky can now prototype private or community-scoped features \(journals, team workspaces, gated communities\) without leaving the user-owned PDS model. First step: read the official AT Protocol blog post and documentation for API details, authentication flows, and example implementations before integrating Spaces into an app.

**Tags**: `#at-protocol`, `#bluesky`, `#spaces`, `#private-data`, `#social-protocol`

---