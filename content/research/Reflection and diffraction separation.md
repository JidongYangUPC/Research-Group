---
title: "Reflection and diffraction separation"
subtitle:  "- 2022-12-28"
summary: We present an efficient and accurate diffraction separation and imaging method using a convolutional neural network (CNN).
authors:
- Jiaxing Sun
- Jidong Yang

doi: "10.1190/geo2022-0157.1"
# Schedule page publish date (NOT publication's date).
publishDate: "2022-12-28"

tags: [Deep-Learning]

weight: 60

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

In exploration seismology, reflection imaging and inversion help identify hydrocarbon and mineral resources. Laterally continuous interfaces generate predominantly specular reflections. Edges, faults, and localized heterogeneities can generate diffractions that help delineate small-scale structures.

{{< research-figure src="Reflection and diffraction separation.assets/featured.png" alt="Reflection and diffraction separation — research figure" >}}

{{< research-figure src="Reflection and diffraction separation.assets/featured2.png" alt="Reflection and diffraction separation — figure 2" >}}

Both reflection and diffraction can be used to image subsurface structures, and the latter is helpful to resolve small-scale discontinuities, such as fault plane, pinch-out, Karst caves and salt edge. However, diffraction amplitudes are usually much smaller than reflection amplitudes. This makes it difficult to directly identify and extract diffractions from common-shot gathers.

On the other hand, they have different geometrical characteristics in the dip-angle common-image gathers (DACIGs), which provides one opportunity to separate diffractions and reflections. In this study, we present an efficient and accurate diffraction separation and imaging method using a convolutional neural network (CNN).

The labeled data of DACIGs are generated using one pass of seismic modeling and migration for velocity models with and without artificial scatterers. Then, a simplified end-to-end CNN is trained to identify and extract reflections from the DACIGs that contain both reflections and diffractions. Next, two adaptive subtraction strategies are presented to compute diffraction DACIGs and stacked images.

[Read the paper](https://pubs.geoscienceworld.org/geophysics/article-abstract/88/1/WA281/619668/Reflection-and-diffraction-separation-in-the-dip)
