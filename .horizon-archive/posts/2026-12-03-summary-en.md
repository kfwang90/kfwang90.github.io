---
layout: default
title: "Horizon Summary: 2026-12-03 (EN)"
date: 2026-12-03
lang: en
items: [{"key": "github:trending:jingyaogong/minimind", "title": "jingyaogong/minimind: Train a 64M LLM from scratch in 2 hours", "anchor": "item-gh-trending-1", "section": "AI Dev Tools", "score": 5.0}, {"key": "hackernews:story:50749376", "title": "Prelude 9B: Fully Open European LLM Released Under Apache 2.0", "anchor": "item-ai-news-1", "section": "AI News", "score": 9.0}, {"key": "hackernews:story:50750276", "title": "Tailscale v1.106 adds hybrid Kyber-768 + X25519 post-quantum key exchange", "anchor": "item-ai-news-2", "section": "AI News", "score": 7.0}, {"key": "rss:huggingface.co_blog_feed.xml:c86dc9c84cf7f490", "title": "Molmo 3 announced with 3D grounding for open VLM", "anchor": "item-ai-news-3", "section": "AI News", "score": 7.0}, {"key": "rss:huggingface.co_blog_feed.xml:cbe7fe7c43bf2c42", "title": "VisionPsy2: Sub-1B VLM for On-Device Deployment", "anchor": "item-ai-news-4", "section": "AI News", "score": 7.0}, {"key": "rss:simonwillison.net_atom_everything_:70f15eaf69d2d8ff", "title": "Simon Willison releases Datasette Charts plugin for auto-suggested visualizations", "anchor": "item-ai-news-5", "section": "AI News", "score": 7.0}]
---

> Showing 6 of 126 fetched items.

---

**AI Dev Tools**
1. [jingyaogong/minimind: Train a 64M LLM from scratch in 2 hours](#item-gh-trending-1) ⭐️ 5.0/10

**AI News**
1. [Prelude 9B: Fully Open European LLM Released Under Apache 2.0](#item-ai-news-1) ⭐️ 9.0/10
2. [Tailscale v1.106 adds hybrid Kyber-768 + X25519 post-quantum key exchange](#item-ai-news-2) ⭐️ 7.0/10
3. [Molmo 3 announced with 3D grounding for open VLM](#item-ai-news-3) ⭐️ 7.0/10
4. [VisionPsy2: Sub-1B VLM for On-Device Deployment](#item-ai-news-4) ⭐️ 7.0/10
5. [Simon Willison releases Datasette Charts plugin for auto-suggested visualizations](#item-ai-news-5) ⭐️ 7.0/10

---

## AI Dev Tools

<a id="item-gh-trending-1"></a>
### [jingyaogong/minimind: Train a 64M LLM from scratch in 2 hours](https://github.com/jingyaogong/minimind) ⭐️ 5.0/10

This repository provides an educational demo for training a minimal 64M-parameter LLM from scratch in about two hours using PyTorch. It aims to teach LLM training fundamentals rather than serve as a production-ready tool. The project is in an experimental/educational stage.

github · jingyaogong · Dec 3, 22:05

**「Why Recommended」** It is recommended for developers and researchers who want to understand the end-to-end process of building a small language model from scratch, offering a hands-on tutorial that replaces abstract theory with runnable code. Its 75k stars reflect its popularity as a learning resource, though it does not directly enhance daily coding, review, or delivery workflows.

**Tags**: `#LLM-training`, `#educational`, `#PyTorch`, `#small-model`, `#from-scratch`

---

## AI News

<a id="item-ai-news-1"></a>
### [Prelude 9B: Fully Open European LLM Released Under Apache 2.0](https://openeurollm.eu/blog/prelude-announcement) ⭐️ 9.0/10

The OpenEuroLLM project has released Prelude 9B, a 9-billion-parameter language model with all training artifacts — base model, pre- and post-anneal checkpoints, intermediate checkpoints, training data, training code and configuration, Weights &amp; Biases logs, and evaluation results — under the Apache 2.0 license. The instruct-tuned variant is noted as pending. A 32B follow-up model is in progress, with public training monitoring available on Hugging Face Spaces. Everything except the instruct version is available for immediate download, use, fine-tuning, and research.

hackernews · magru · Dec 3, 17:32 · [Discussion](https://news.ycombinator.com/item?id=50749376)

**「Why It Matters」** Practitioners and researchers who need a fully transparent, permissively licensed European model can now download Prelude 9B, run it locally, fine-tune it, study the complete training pipeline, or continue training from the published checkpoints. The first step is to fetch the model and artifacts from the OpenEuroLLM Hugging Face repository and begin experimentation.

**Tags**: `#open-source-llm`, `#model-release`, `#apache-2.0`, `#training-transparency`, `#european-ai`

---

<a id="item-ai-news-2"></a>
### [Tailscale v1.106 adds hybrid Kyber-768 + X25519 post-quantum key exchange](https://tailscale.com/blog/pqc-key-exchange) ⭐️ 7.0/10

Tailscale v1.106 ships a hybrid Kyber-768 + X25519 key exchange for WireGuard tunnels, providing harvest-now-decrypt-later resistance. The upgrade is available now via the official release. The hybrid approach protects ephemeral key exchange against future quantum decryption but does not cover full MITM resistance, as authentication still relies on classical curves. Tailscale&\#x27;s blog documents the implementation rationale, threat-model scope, and rollout details.

hackernews · tatersolid · Dec 3, 18:29 · [Discussion](https://news.ycombinator.com/item?id=50750276)

**「Why it matters」** Teams running Tailscale networks can upgrade to v1.106 today to add quantum-resistant key exchange to their WireGuard tunnels, mitigating harvest-now-decrypt-later risks with a single version bump.

**Tags**: `#Tailscale`, `#Post-Quantum Cryptography`, `#WireGuard`, `#Networking`, `#Security`

---

<a id="item-ai-news-3"></a>
### [Molmo 3 announced with 3D grounding for open VLM](https://huggingface.co/blog/allenai/molmo3) ⭐️ 7.0/10

AllenAI published a Hugging Face blog post announcing Molmo 3, an open vision-language model that adds 3D understanding and grounding capabilities. The article body was not provided, so details such as model weights availability, license, hardware requirements, benchmarks, or installation steps cannot be confirmed from the supplied evidence.

rss · Hugging Face Blog · Dec 3, 15:55

**「Why it matters」** If the release follows prior AllenAI practice, practitioners may get immediate access to weights and Transformers integration for experimenting with 3D-grounded vision-language tasks. Until the blog content is read, the first step is to open the linked post to verify availability, license, and usage instructions before committing compute or integrating into pipelines.

**Tags**: `#Vision-Language Model`, `#3D Understanding`, `#Open Model`, `#AllenAI`, `#Hugging Face`

---

<a id="item-ai-news-4"></a>
### [VisionPsy2: Sub-1B VLM for On-Device Deployment](https://huggingface.co/blog/qvac/visionpsy2-blog) ⭐️ 7.0/10

Hugging Face published a blog post introducing VisionPsy2, a vision-language model with under 1 billion parameters designed for on-device deployment. The post is authored by qvac on the Hugging Face blog and tagged as a sub-1B VLM optimized for local inference. Specific details such as exact parameter count, model architecture, licensing, quantization options, hardware requirements, and benchmark results are not confirmed from the available metadata.

rss · Hugging Face Blog · Dec 3, 05:01

**「Why It Matters」** Developers targeting mobile or edge devices can evaluate VisionPsy2 as a lightweight VLM candidate for on-device vision-language tasks. The first step is to visit the Hugging Face blog post and model card to check licensing, download links, quantization formats, and hardware compatibility before integrating or benchmarking against alternatives.

**Tags**: `#VLM`, `#on-device`, `#Hugging Face`, `#vision-language-model`, `#sub-1B`

---

<a id="item-ai-news-5"></a>
### [Simon Willison releases Datasette Charts plugin for auto-suggested visualizations](https://simonwillison.net/2026/Dec/2/datasette-charts/) ⭐️ 7.0/10

Simon Willison has released Datasette Charts, a new plugin for Datasette that automatically recommends chart types based on the structure of your data. The plugin is demonstrated in a video where Willison explores iNaturalist brown pelican sightings using maps, line charts, bar charts, calendar heatmaps, and box charts. The project is available at charts.datasette.io.

rss · Simon Willison · Dec 2, 23:59

**「Why it matters」** Datasette users who need quick visual exploration of tabular or geospatial data can install this plugin to get instant chart suggestions without manual configuration. The first step is to visit charts.datasette.io or add the plugin to an existing Datasette instance to test it with your own datasets.

**Tags**: `#datasette`, `#visualization`, `#plugin`, `#data-exploration`, `#charts`

---