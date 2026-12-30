---
title: "Q-FWI"
subtitle: "- 2018-10-31"
summary: Based on a time domain complex-valued viscoacoustic wave equation, we present an FWI framework for simultaneously estimating subsurface P wave velocity and attenuation distributions.
authors:
- Jidong Yang
- Hejun Zhu
doi: "10.1029/2019JB019129"

# Schedule page publish date (NOT publication's date).
publishDate: "2018-10-31"

tags: [Inversion]

weight: 100

# Display this page in the Featured widget?
featured: false

# Custom links (uncomment lines below)
# links:
# - name: Custom Link
#   url: http://example.org
url_pdf: ''
url_code: ''
url_dataset: ''
url_poster: ''
url_project: ''
url_slides: ''
url_source: ''
url_video: ''

# Featured image
# To use, add an image named `featured.jpg/png` to your page's folder.

# Associated Projects (optional).
#   Associate this publication with one or more of your projects.
#   Simply enter your project's folder or file name without extension.
#   E.g. `internal-project` references `content/project/internal-project/index.md`.
#   Otherwise, set `projects: []`.
projects:
- example

# Slides (optional).
#   Associate this publication with Markdown slides.
#   Simply enter your slide deck's filename without extension.
#   E.g. `slides: "example"` references `content/slides/example/index.md`.
#   Otherwise, set `slides: ""`.
#slides: example
---

We jointly estimate P-wave velocity and the seismic quality factor Q using a time-domain, complex-valued viscoacoustic wave equation. We derive sensitivity kernels for both parameters using the adjoint-state method.

{{< research-figure src="Estimating p wave velocity and attenuation structures using full waveform inversion.assets/featured.png" alt="Reference, initial, and inverted P-wave velocity and Q models for the SEG/EAGE Overthrust experiment." caption="Viscoacoustic full-waveform inversion of the SEG/EAGE Overthrust model. The left and right columns show P-wave velocity and Q, respectively. The rows show the reference models (a, b), initial models (c, d), and inversion results (e, f)." >}}

A preconditioned L-BFGS algorithm reduces the leakage of velocity structure into the estimated Q model. We test the method on the SEG/EAGE Overthrust model.

[Read the paper](https://doi.org/10.1029/2019JB019129)
