---
permalink: /
title: "Zixiang Ai"
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---
{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "<https://cdn.jsdelivr.net/gh/>" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "<https://raw.githubusercontent.com/>" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

# About Me

I am a Ph.D. candidate at the **Wangxuan Institute of Computer Technology**, **School of Intelligence**, **Peking University**, supervised by **Prof. Jiahuan Zhou**. I received my B.Eng. in Software Engineering from the **College of Computer Science and Technology**, **Zhejiang University**, in 2025.

My research interests lie in 3D vision and graphics, with a focus on point cloud processing, scene understanding, and neural scene generation. I am particularly interested in developing efficient, geometry-aware models that unify perception and generation within a single framework. Ultimately, my goal is to build powerful real-world 3D perception models that seamlessly integrate understanding and generation capabilities, and can be deployed on humanoid robot platforms for intelligent interaction in complex environments.

Previously, I was a research intern at the **State Key Laboratory of CAD&CG**, Zhejiang University, where I worked with **Prof. Zhaopeng Cui** on large-scale 3D scene reconstruction. These experiences have strengthened my passion for advancing both the theoretical foundations and practical applications of 3D visual understanding and generation.


# News

- **2026.11**: [3R-Adapter](https://arxiv.org/abs/2611.11964) is available on arXiv and accepted as **NeurIPS 2026 Spotlight**.
- **2026.08**: One paper accepted by **IEEE TPAMI 2026**.
- **2025.06**: One paper accepted by **ICCV 2025**.
- **2025.05**: Two papers accepted by **ICML 2025**.
- **2024.12**: One paper accepted by **AAAI 2025**.
- **2024.09**: Joined the **School of Intelligence, Peking University**. 🎉🎉

# Honors and Awards

- **2025.06**: Outstanding Graduate of Zhejiang Province, 2025
- **2025.05**: Outstanding Graduate of Zhejiang University, 2025
- **2024.10**: China National Scholarship, 2024
- **2024.10**: First Class Scholarship, Zhejiang University, 2024

# Education

- **2025.08 - 2030.06 (Expected)**: PhD Candidate in Intelligent Science and Technology, School of Intelligence, Peking University.
- **2021.09 - 2025.07**: Bachelor in Software Engineering, College of Computer Science and Technology, Zhejiang University.

# Publications

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">NeurIPS 2026 Spotlight</div>
      <img src='images/NeurIPS26-3R-Adapter.png' alt="3R-Adapter method pipeline" width="2607" height="869" loading="lazy" decoding="async">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">

  **3R-Adapter: Retrieval, Rewiring, and Refinement for Efficient Adaptation of 3D Reconstruction Model**

  ***NeurIPS 2026 (Spotlight)***

  **Zixiang Ai**, Zhenyu Cui, Xu Zou, Jiahuan Zhou†

  [**Paper**](https://arxiv.org/abs/2611.11964) &nbsp; [**Code**](https://github.com/PKU-OV3-LAB/3R-Adapter) &nbsp; [**Project**](https://azx030512.github.io/papers/3r-adapter/)

- We propose a relation-centric parameter-efficient adaptation framework that retrieves cross-view evidence, rewires relational structures, and refines predictions for long-tail 3D reconstruction.

</div>
</div>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">TPAMI 2026</div>
      <img src='images/TPAMI26-GAPromptPlus.png' alt="GAPrompt++ method pipeline" width="1600" height="714" loading="lazy" decoding="async">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">

  **GAPrompt++: Multi-Granular Geometry-Aware Point Cloud Prompt for 3D Vision Model**

  ***IEEE TPAMI, 2026***

  **Zixiang Ai**\*, Zhenyu Cui\*, Yufei Guo\*, Wenwen Qiang, Lei Chen, Jiwen Lu, Jiahuan Zhou†

  [**Paper**](https://ieeexplore.ieee.org/document/11676080/) &nbsp; [**Code**](https://github.com/PKU-OV3-LAB/GAPromptPlus) &nbsp; [**Project**](https://azx030512.github.io/papers/gaprompt-plus/) &nbsp; [**Datasets**](https://azx030512.github.io/papers/gaprompt-plus/#benchmarks)

- We propose a multi-granular geometry-aware prompting framework for parameter-efficient 3D adaptation, achieving state-of-the-art performance with less than 2% trainable parameters.

</div>
</div>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">ICCV 2025 Poster</div>
      <img src='images/ICCV25-UPP.png' alt="UPP method overview" width="1501" height="580" loading="lazy" decoding="async">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">

  **UPP: Unified Point-Level Prompting for Robust Point Cloud Analysis**

  ***ICCV 2025***

  **Zixiang Ai**, Zhenyu Cui, Yuxin Peng, Jiahuan Zhou†

  [**Paper**](https://arxiv.org/pdf/2507.18997) &nbsp; [**Code**](https://github.com/zhoujiahuan1991/ICCV2025-UPP) &nbsp; [**Project**](https://azx030512.github.io/papers/upp/)

- We propose a unified point-level prompting method that reformulates point cloud denoising and completion as a prompting mechanism, enabling robust analysis in a parameter-efficient manner.

</div>
</div>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">ICML 2025 Poster</div>
      <img src='images/ICML25-VGP.png' alt="VGP method overview" width="1600" height="681" loading="lazy" decoding="async">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">

  **Vision Graph Prompting via Semantic Low-Rank Decomposition**

  ***ICML 2025***

  **Zixiang Ai**, Zichen Liu, Jiahuan Zhou†

  [**Paper**](https://arxiv.org/abs/2505.04121) &nbsp; [**Code**](https://github.com/PKU-OV3-LAB/ICML2025-VGP) &nbsp; [**Project**](https://azx030512.github.io/papers/vgp/)

- In this paper, we propose Vision Graph Prompting (VGP), a novel framework tailored for vision graph structures. Our core insight reveals that semantically connected components in the graph exhibit low-rank properties.

</div>
</div>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">ICML 2025 Poster</div>
      <img src='images/ICML25-GAPrompt.png' alt="GAPrompt method overview" width="1600" height="843" loading="lazy" decoding="async">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">

  **GAPrompt: Geometry-Aware Point Cloud Prompt for 3D Vision Model**

  ***ICML 2025***

  **Zixiang Ai**, Zichen Liu, Yuanhang Lei, Zhenyu Cui, Xu Zou, Jiahuan Zhou†

  [**Paper**](https://www.arxiv.org/abs/2505.04119) &nbsp; [**Code**](https://github.com/PKU-OV3-LAB/ICML2025-GAPrompt) &nbsp; [**Project**](https://azx030512.github.io/papers/gaprompt/)

- In this paper, we propose a novel Geometry-Aware Point Cloud Prompt (GAPrompt) that leverages geometric cues to enhance the adaptability of 3D vision models.

</div>
</div>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">AAAI 2025 Oral</div>
      <img src='images/AAAI25-GURecon.png' alt="GURecon method overview" width="1861" height="745" loading="lazy" decoding="async">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">

  **GURecon: Learning Detailed 3D Geometric Uncertainties for Neural Surface Reconstruction**

  ***AAAI 2025 (Oral)***

  Zesong Yang\*, Ru Zhang\*, Jiale Shi\*, **Zixiang Ai**, Boming Zhao, Hujun Bao, Luwei Yang, Zhaopeng Cui†

  [**Paper**](https://arxiv.org/abs/2412.14939) &nbsp; [**Code**](https://github.com/zju3dv/GURecon) &nbsp; [**Project**](https://zju3dv.github.io/GURecon/)

- In this paper, we present a novel framework, i.e, GURecon, which establishes a geometric uncertainty field for the neural surface based on geometric consistency.

</div>
</div>
