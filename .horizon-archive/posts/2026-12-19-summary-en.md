---
layout: default
title: "Horizon Summary: 2026-12-19 (EN)"
date: 2026-12-19
lang: en
items: [{"key": "github:trending:NVIDIA/physicsnemo", "title": "NVIDIA/physicsnemo: Physics-AI framework for scientific computing", "anchor": "item-gh-trending-1", "section": "AI Dev Tools", "score": 5.0}, {"key": "rss:simonwillison.net_atom_everything_:d93f4de4d095be2d", "title": "ijson-pyodide 3.6.0.post1: Stop-gap Pyodide wheel for streaming JSON parser", "anchor": "item-ai-news-1", "section": "AI News", "score": 9.0}, {"key": "hackernews:story:50952346", "title": "Google releases LiteRT accelerators for faster Gemma 4 on desktop", "anchor": "item-ai-news-2", "section": "AI News", "score": 8.0}, {"key": "rss:simonwillison.net_atom_everything_:33c5e0af4795b598", "title": "Two new Datasette plugins for searching Socrata portals and importing data from URLs", "anchor": "item-ai-news-3", "section": "AI News", "score": 8.0}, {"key": "hackernews:story:50953587", "title": "Google launches Gemini Helium model with strong multi-agent benchmark results", "anchor": "item-ai-news-4", "section": "AI News", "score": 7.0}, {"key": "rss:huggingface.co_blog_feed.xml:bfb1dfb3f52ab1a9", "title": "NVIDIA Nemotron 3.5 Transcribe: Arabic ASR Prompt Language Impact", "anchor": "item-ai-news-5", "section": "AI News", "score": 7.0}, {"key": "rss:simonwillison.net_atom_everything_:a1d5156aea52d709", "title": "Simon Willison releases datasette-unsafe-root-for-all 0.1a0 alpha plugin for local root testing", "anchor": "item-ai-news-6", "section": "AI News", "score": 7.0}, {"key": "rss:simonwillison.net_atom_everything_:b08a8c21b977119f", "title": "llm-openai-via-codex 0.1a1 alpha routes OpenAI calls via Codex session", "anchor": "item-ai-news-7", "section": "AI News", "score": 7.0}, {"key": "hackernews:story:50957517", "title": "Meta releases Muse Glimmer 1.5 30B dense model on Hugging Face", "anchor": "item-ai-news-8", "section": "AI News", "score": 6.0}, {"key": "hackernews:story:50956530", "title": "chonk.cpp claims 108 tok/s on RTX 3090 with 95B MoE model", "anchor": "item-ai-news-9", "section": "AI News", "score": 6.0}, {"key": "hackernews:story:50954980", "title": "Swarmholler: Offline Search for Anna's Archive Catalogs via SQLite Indexes", "anchor": "item-ai-news-10", "section": "AI News", "score": 6.0}, {"key": "hackernews:story:50953208", "title": "OpenAI announces GPT-Live-1.2 with full-duplex video", "anchor": "item-ai-news-11", "section": "AI News", "score": 6.0}]
---

> Showing 12 of 104 fetched items.

---

**AI Dev Tools**
1. [NVIDIA/physicsnemo: Physics-AI framework for scientific computing](#item-gh-trending-1) ⭐️ 5.0/10

**AI News**
1. [ijson-pyodide 3.6.0.post1: Stop-gap Pyodide wheel for streaming JSON parser](#item-ai-news-1) ⭐️ 9.0/10
2. [Google releases LiteRT accelerators for faster Gemma 4 on desktop](#item-ai-news-2) ⭐️ 8.0/10
3. [Two new Datasette plugins for searching Socrata portals and importing data from URLs](#item-ai-news-3) ⭐️ 8.0/10
4. [Google launches Gemini Helium model with strong multi-agent benchmark results](#item-ai-news-4) ⭐️ 7.0/10
5. [NVIDIA Nemotron 3.5 Transcribe: Arabic ASR Prompt Language Impact](#item-ai-news-5) ⭐️ 7.0/10
6. [Simon Willison releases datasette-unsafe-root-for-all 0.1a0 alpha plugin for local root testing](#item-ai-news-6) ⭐️ 7.0/10
7. [llm-openai-via-codex 0.1a1 alpha routes OpenAI calls via Codex session](#item-ai-news-7) ⭐️ 7.0/10
8. [Meta releases Muse Glimmer 1.5 30B dense model on Hugging Face](#item-ai-news-8) ⭐️ 6.0/10
9. [chonk.cpp claims 108 tok/s on RTX 3090 with 95B MoE model](#item-ai-news-9) ⭐️ 6.0/10
10. [Swarmholler: Offline Search for Anna&\#x27;s Archive Catalogs via SQLite Indexes](#item-ai-news-10) ⭐️ 6.0/10
11. [OpenAI announces GPT-Live-1.2 with full-duplex video](#item-ai-news-11) ⭐️ 6.0/10

---

## AI Dev Tools

<a id="item-gh-trending-1"></a>
### [NVIDIA/physicsnemo: Physics-AI framework for scientific computing](https://github.com/NVIDIA/physicsnemo) ⭐️ 5.0/10

PhysicsNeMo is NVIDIA&\#x27;s open-source framework for researching, training, and deploying physics-informed neural networks in scientific computing. It targets computational physics and engineering simulation workflows rather than general software development. The Python-based framework has accumulated 3,839 stars, indicating active maintenance and community interest in the physics-AI domain.

github · NVIDIA · Dec 19, 02:05

**「Why Recommended」** This framework fits the model-training phase for developers building physics-AI models in computational fluid dynamics, structural mechanics, or climate modeling. It replaces custom PyTorch/TensorFlow boilerplate with domain-specific architectures, data pipelines, and deployment tools tailored for PDE-constrained optimization. Suitable for computational scientists and ML engineers working on scientific simulations.

**Tags**: `#physics-ai`, `#scientific-computing`, `#nvidia`, `#domain-specific-framework`, `#model-training`

---

## AI News

<a id="item-ai-news-1"></a>
### [ijson-pyodide 3.6.0.post1: Stop-gap Pyodide wheel for streaming JSON parser](https://simonwillison.net/2026/Dec/18/ijson-pyodide/) ⭐️ 9.0/10

Simon Willison has published a stop-gap Pyodide wheel for ijson 3.6.0.post1, a Python streaming JSON parser that lacks an official WebAssembly build on PyPI. The wheel is available from the GitHub release at github.com/simonw/ijson-pyodide/releases/tag/3.6.0.post1 and can be used via conditional dependencies in pyproject.toml, selecting ijson-pyodide only when sys\_platform == &\#x27;emscripten&\#x27;. This is a temporary measure until the upstream ICRAR/ijson project provides its own Pyodide wheel.

rss · Simon Willison · Dec 18, 17:30

**「Why It Matters」** Developers building Datasette Lite plugins or other Pyodide/WebAssembly Python projects that need streaming JSON parsing can immediately adopt this wheel by adding the conditional dependency snippet to their pyproject.toml, avoiding the need to wait for upstream support.

**Tags**: `#pyodide`, `#webassembly`, `#ijson`, `#python-packaging`, `#datasette-lite`

---

<a id="item-ai-news-2"></a>
### [Google releases LiteRT accelerators for faster Gemma 4 on desktop](https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/) ⭐️ 8.0/10

Google announced new LiteRT accelerators to run Gemma 4 models faster on desktop hardware. A community benchmark reports that a portable Gemma 4 E2B model running document summarization on the Apple Neural Engine \(MacBook Pro M4 Pro\) completed the task 1.5× faster while using 13.2× less energy compared to LiteRT&\#x27;s GPU path. The test summarized 16k tokens down to 128 tokens, a workload that exercises prefill heavily. The announcement is an official Google Developers Blog post; the performance figures come from a Hacker News comment and have not been independently verified.

hackernews · xnx · Dec 18, 14:57 · [Discussion](https://news.ycombinator.com/item?id=50952346)

**「Why it matters」** Developers targeting local LLM deployment on Apple Silicon can now test Gemma 4 E2B with LiteRT&\#x27;s Neural Engine backend for potentially large energy savings on summarization and other prefill-heavy tasks. First step: pull the latest LiteRT release and try the Gemma 4 E2B model on an M-series Mac to measure actual speed and power draw for your workload.

**Tags**: `#Gemma`, `#LiteRT`, `#local-LLM`, `#Apple-Neural-Engine`, `#model-optimization`

---

<a id="item-ai-news-3"></a>
### [Two new Datasette plugins for searching Socrata portals and importing data from URLs](https://simonwillison.net/2026/Dec/18/search-open-data-portals/) ⭐️ 8.0/10

Simon Willison announced two new Datasette plugins as part of Datasette Advent Day 18. The datasette-import-from-url plugin adds a UI for pasting URLs to CSV, TSV, or JSON data and importing them directly into a Datasette table. The datasette-open-data-search plugin searches Socrata government open data portals for dataset URLs and pre-populates the import-from-url form to start those imports. Both plugins are available on GitHub and can be tried immediately in Datasette Lite in the browser.

rss · Simon Willison · Dec 18, 21:31

**「Why it matters」** Data practitioners who work with open government data can now search Socrata portals and import datasets into Datasette without leaving the browser, using the Datasette Lite demo link. The first step is to open the provided Datasette Lite URL to test the workflow, then install the plugins via pip for local or deployed Datasette instances.

**Tags**: `#datasette`, `#open-data`, `#data-import`, `#plugins`, `#datasette-lite`

---

<a id="item-ai-news-4"></a>
### [Google launches Gemini Helium model with strong multi-agent benchmark results](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) ⭐️ 7.0/10

Google announced Gemini Helium via its official blog. A third-party benchmark \(KradleBench, a Minecraft-based multi-agent long-horizon test\) shows Helium as the best-performing Google model for latency-sensitive, multi-agent workloads, noting its mix of speed and intelligence. The blog post likely includes access details via Vertex AI, AI Studio, and API, though pricing and exact availability were not confirmed in the provided material. Community comments highlight ongoing confusion around Google&\#x27;s Gemini model naming scheme.

hackernews · \_hmj · Dec 18, 16:33 · [Discussion](https://news.ycombinator.com/item?id=50953587)

**「Why it matters」** Google Cloud AI practitioners running multi-agent or long-horizon tasks should evaluate Helium on KradleBench or their own workloads via Vertex AI or AI Studio to see if its speed-intelligence balance improves latency-sensitive pipelines. First step: test the model through Google&\#x27;s AI Studio or Vertex AI endpoints once access is confirmed.

**Tags**: `#gemini`, `#google`, `#llm`, `#model-release`, `#benchmark`

---

<a id="item-ai-news-5"></a>
### [NVIDIA Nemotron 3.5 Transcribe: Arabic ASR Prompt Language Impact](https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts) ⭐️ 7.0/10

The Hugging Face blog tests NVIDIA Nemotron 3.5 Transcribe for Arabic automatic speech recognition, analyzing how the language used in prompts affects transcription quality. The article provides reproducible prompt engineering details, model invocation methods, and comparative results, including code snippets and inference parameter settings. It is a practical technical share aimed at ASR practitioners, though deployment costs, VRAM usage, and streaming inference details are not confirmed.

rss · Hugging Face Blog · Dec 18, 05:00

**「Why It Matters」** ASR engineers working on Arabic can directly test the prompt language techniques shown, starting by trying the provided code snippets and model card links to compare prompt variations on their own audio data.

**Tags**: `#ASR`, `#Nemotron`, `#Arabic-NLP`, `#Prompt-Engineering`, `#HuggingFace`

---

<a id="item-ai-news-6"></a>
### [Simon Willison releases datasette-unsafe-root-for-all 0.1a0 alpha plugin for local root testing](https://simonwillison.net/2026/Dec/18/datasette-unsafe-root-for-all/) ⭐️ 7.0/10

Simon Willison released datasette-unsafe-root-for-all 0.1a0, a minimal Datasette plugin that makes every request act as the root user. The entire implementation is a few lines using the actor\_from\_request hook to return \{&quot;id&quot;: &quot;root&quot;\}. It installs via uvx with the command \`uvx --with datasette-unsafe-root-for-all datasette\`. The package is marked alpha \(0.1a0\) and intended for local development servers when testing new plugins.

rss · Simon Willison · Dec 18, 15:33

**「Why it matters」** Datasette plugin developers can immediately use this to get a root session for all requests during local testing, avoiding authentication setup. Install with the provided uvx command and run Datasette normally; the plugin activates automatically. Since it&\#x27;s alpha, expect potential changes and avoid production use.

**Tags**: `#datasette`, `#plugin`, `#development-tool`, `#testing`, `#python`

---

<a id="item-ai-news-7"></a>
### [llm-openai-via-codex 0.1a1 alpha routes OpenAI calls via Codex session](https://simonwillison.net/2026/Dec/18/llm-openai-via-codex/) ⭐️ 7.0/10

Simon Willison released llm-openai-via-codex version 0.1a1, an alpha plugin for his LLM command-line tool. The plugin routes OpenAI model requests through a user&\#x27;s existing Codex or ChatGPT session so usage is billed to that subscription. It has been updated for compatibility with the latest LLM releases and is available on GitHub.

rss · Simon Willison · Dec 18, 07:10

**「Why it matters」** Developers who already pay for an OpenAI Codex or ChatGPT plan can now use those models via the LLM CLI without a separate API key or billing account. The first step is to install the plugin from the GitHub release and authenticate with the existing session.

**Tags**: `#llm`, `#openai`, `#plugin`, `#codex`, `#simon-willison`

---

<a id="item-ai-news-8"></a>
### [Meta releases Muse Glimmer 1.5 30B dense model on Hugging Face](https://dev.meta.ai/models/muse-glimmer) ⭐️ 6.0/10

Meta has released Muse Glimmer 1.5, a 30B dense open-weights model, on Hugging Face \(meta-models/Muse-Glimmer-1.5-30B\). Community testing shows it fits in 48 GB RAM and benchmarks near Mistral 5 Nano \(a 95B MoE\), with notable gains in reasoning and vision over v1.0. However, an independent image-to-HTML evaluation rates it &quot;barely usable&quot; for that task. License terms, quantization options, and full benchmark results are not in the release snippet; practitioners should check the model card before committing compute.

hackernews · giancarlostoro · Dec 18, 21:24 · [Discussion](https://news.ycombinator.com/item?id=50957517)

**「Why it matters」** If you run local LLMs on 48 GB RAM and need a dense model with stronger vision and code reasoning than Glimmer 1.0, this is a candidate to test against Mistral 5 Nano or Qwen 4 35B. First step: visit the Hugging Face model card to confirm license, available quantizations, and hardware requirements before downloading.

**Tags**: `#open-weights-model`, `#meta-ai`, `#code-generation`, `#vision-language`, `#local-llm`

---

<a id="item-ai-news-9"></a>
### [chonk.cpp claims 108 tok/s on RTX 3090 with 95B MoE model](https://github.com/V3sr/chonk.cpp) ⭐️ 6.0/10

Developer V3sr released chonk.cpp, a custom inference engine claiming 107.9 tokens/second decode throughput on a single RTX 3090 running Mistral 5 Nano, a 95B parameter MoE model quantized to Q8\_0 and Q6\_K with MTP-2 multi-token prediction. The GitHub repository is public, and one community member reproduced ~70 tok/s on an RTX 4090. However, the Mistral 5 Nano model weights are not confirmed as publicly available; comments note confusion over whether the model originates from Mistral or NVIDIA sponsorship, and no official release channel is cited. Version 1.1 further reports prefill speeds of 1,625 tok/s and decode of 79 tok/s at 32K context using Q8\_0.

hackernews · V3sr · Dec 18, 19:57 · [Discussion](https://news.ycombinator.com/item?id=50956530)

**「Why it matters」** If the model becomes accessible, chonk.cpp could let practitioners run a 95B MoE at interactive speeds on a single 24 GB consumer GPU, but today the engine cannot be fully evaluated without the weights. First step: watch the GitHub repo for model distribution updates or community conversions, and test the engine on available MoE models to gauge real-world throughput.

**Tags**: `#inference-optimization`, `#custom-inference-engine`, `#MoE`, `#quantization`, `#consumer-hardware`

---

<a id="item-ai-news-10"></a>
### [Swarmholler: Offline Search for Anna&\#x27;s Archive Catalogs via SQLite Indexes](https://github.com/emberian/swarmholler) ⭐️ 6.0/10

Swarmholler is an open-source local search engine that builds SQLite indexes from Anna&\#x27;s Archive database dumps and other book/paper catalogs. It enables offline searching through a browser interface or terminal. When a file is selected, the tool can locate the relevant torrent, fetch only the needed pieces, and verify the result against the catalog hash. For papers with a DOI, it can also query OpenAlex to find open-access PDFs. The project is available on GitHub and operates in a legal gray area due to its reliance on shadow library metadata.

hackernews · rendx · Dec 18, 18:04 · [Discussion](https://news.ycombinator.com/item?id=50954980)

**「Why It Matters」** Researchers and dataset builders who need offline access to large book and paper catalogs can use Swarmholler to search and retrieve files without an internet connection, with built-in torrent fetching and hash verification. The first step is to visit the GitHub repository, download the Anna&\#x27;s Archive database dumps, and build the local SQLite index to start searching.

**Tags**: `#dataset-tools`, `#offline-search`, `#academic-papers`, `#sqlite`, `#shadow-libraries`

---

<a id="item-ai-news-11"></a>
### [OpenAI announces GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2/) ⭐️ 6.0/10

OpenAI published a blog post announcing GPT-Live-1.2, which adds full-duplex video to ChatGPT and the OpenAI API so the model can see a shared video stream while listening and responding in real time. A Hacker News commenter reports having integrated the model into a gaming companion that consumes an H.264 stream and can take control, confirming at least one practical real-time video-plus-control use case. However, the discussion does not include general availability, API access method, pricing, rate limits, model specifications, or documentation links. The announcement is official, but the developer integration is a single third-party test; broader access details remain unknown.

hackernews · OpenAI News · Dec 18, 16:04 · [Discussion](https://news.ycombinator.com/item?id=50953208)

**「Why it matters」** Developers building real-time multimodal assistants \(e.g., gaming companions, live troubleshooting tools\) now have a signal that OpenAI supports full-duplex video, but they cannot adopt it until OpenAI publishes API access, pricing, and documentation. The immediate next step is to watch the OpenAI API reference and changelog for the GPT-Live-1.2 rollout details.

**Tags**: `#gpt-live`, `#full-duplex-video`, `#openai`, `#multimodal`, `#real-time-api`

---