// Edit this array to update publications. A missing byline is deliberately omitted.
const works = [
  {
    id:"tsea", year:2027, venue:"ICLR", status:["已接收","Accepted"], role:["共同第一作者","Co-first author"],
    title:"TSea: A Large-Scale Dataset of Synthetic Ternary Complexes for Molecular Glue Modeling",
    href:"https://openreview.net/forum?id=m8ges8e0jP", source:"OpenReview",
    summary:[
      "分子胶能把两个蛋白质结合在一起，但这类三元复合物的实验结构很少。我们构建了包含 106,436 个合成结构的 TSea 数据集。在对比测试中，TSeaDiff 生成的蛋白质与配体相互作用模式最接近实验参考数据。",
      "Few molecular glue ternary complexes have been resolved experimentally. We built TSea, a dataset of 106,436 synthetic structures. Among the models we tested, TSeaDiff came closest to reproducing the protein–ligand interaction profiles in the experimental reference set."
    ],
    description:["分子胶三元复合物示意图","Illustration of a molecular glue ternary complex"],
    caption:["蓝色和绿色代表两个蛋白质组分，橙色是两者之间的配体。图取自 TSea 论文图 2。","Blue and green identify the two protein components. The orange ligand sits at their interface. From Figure 2 of TSea."],
    views:[["tsea","合成三元结构","Synthetic ternary complex"],["tsea-source","原始结构","Source structure"]]
  },
  {
    id:"prdub", year:2026, venue:"Nature Chemical Biology", role:["共同第一作者（排名第一）","First author · Equal contribution"],
    title:"Unique gluing effect of ASXL1 K351 monoubiquitination stimulates the PR-DUB activity",
    doi:"10.1038/s41589-025-02126-5", vol:"22", pages:"1311–1319",
    authors:"Tianyi Zhang, Jiqing Zheng, Zebing Tong, Zhiheng Deng, Zaozhen He, Xiangwei Wu, Miao Wang, Yunxiang Du, Ziyu Xu, Shixian Tao, Shizhang Wan, Xiaolin Tian, Haiteng Deng, Man Pan, Huasong Ai, Lei Liu",equal:4,
    summary:[
      "远离活性中心的修饰，如何让酶催化得更快？我们发现，ASXL1 第 351 位赖氨酸上的泛素连接了 BAP1 和 ASXL1 两个亚基，稳定了催化口袋，在不改变底物亲和力的情况下提高了催化速率。",
      "How can a modification far from an active site speed up catalysis? We found that ubiquitin at ASXL1 K351 bridges two subunits, BAP1 and ASXL1. This interaction stabilizes the catalytic pocket and increases catalytic velocity without changing substrate affinity."
    ],
    description:["PR-DUB 与泛素化核小体的冷冻电镜结构","Cryo-EM structure of PR-DUB bound to a ubiquitinated nucleosome"],
    caption:["根据我们提交的冷冻电镜结构 PDB 9U5U 绘制。切换视图可以单独看 BAP1、ASXL1 和两个泛素。","Rendered from our cryo-EM structure, PDB 9U5U. The second view isolates BAP1, ASXL1 and the two ubiquitin molecules."],
    pdb:"9U5U",views:[["prdub","完整复合物","Full complex"],["ubiquitin","局部结构","Subcomplex"]]
  },
  {
    id:"uhrf1", year:2026, venue:"Journal of the American Chemical Society", short:"JACS", role:["共同第一作者","Co-first author"],
    title:"Chemical Synthesis of Asymmetric Nucleosomes Reveals Intramolecular Activation of UHRF1 E3 Ligase by H3K9me3",
    doi:"10.1021/jacs.6c10014", vol:"148", pages:"32630–32643",
    authors:"Ziyu Xu, Zebin Tong, Tianyi Zhang, Liying Zhang, Yun Liu, Jia-Bin Li, Huasong Ai",equal:3,
    summary:[
      "一个核小体中有两条 H3 尾部，UHRF1 读到其中一条上的甲基标记后，会修饰哪一条？我们利用化学合成的不对称核小体发现，H3K9me3 优先促进同一条 H3 尾部上的泛素化，揭示了 UHRF1 的顺式激活机制。",
      "A nucleosome has two H3 tails. When UHRF1 reads a methyl mark on one, which tail does it modify? Using chemically synthesized asymmetric nucleosomes, we found that H3K9me3 preferentially stimulates ubiquitination of the same H3 tail, revealing how UHRF1 is activated in cis."
    ],
    description:["核小体中两份 H3 的位置示意","The two H3 copies in a nucleosome"],
    caption:["紫色为核小体 DNA，橙色突出两份组蛋白 H3。此图用 PDB 9U5U 中的核小体说明空间关系，未显示 UHRF1 或具体修饰。","The two copies of H3 are highlighted in orange and nucleosomal DNA in purple. This illustration uses the nucleosome from PDB 9U5U for context. UHRF1 and the modifications are omitted."],
    pdb:"9U5U", views:[["uhrf1"]]
  },
  {
    id:"kdm4b",venue:"Nature Chemical Biology", status:["修订中","In revision"],role:["共同第一作者","Co-first author"],
    title:"Nucleosomal Context Dependency Underlies KDM4B-Mediated Dual-Site Demethylation of H3K9 and H3K36",
    summary:[
      "KDM4B 如何在同一个核小体上识别 H3K9 和 H3K36 两个去甲基化位点？我们研究了核小体的空间环境如何影响这种选择性。我为 KDM4B 的调节界面设计并合成了环肽，用实验检验该界面的功能。",
      "How does KDM4B recognize two distinct demethylation sites, H3K9 and H3K36, within a nucleosome? We studied how the nucleosomal environment shapes that selectivity. I designed and experimentally tested cyclic peptides to probe a regulatory interface on KDM4B."
    ],
    description:["从侧面观察组蛋白 H3 与核小体 DNA 的空间关系","A side view of histone H3 and nucleosomal DNA"],
    caption:["青色为核小体 DNA，粉色突出组蛋白 H3。此图根据 PDB 9U5U 的核小体部分绘制，仅用于说明结构背景，未显示 KDM4B。","Nucleosomal DNA is shown in teal and H3 in pink. The nucleosome from PDB 9U5U illustrates the structural context. KDM4B is not shown."],
    pdb:"9U5U",views:[["kdm4b"]]
  },
  {
    id:"cpsea", year:2026,venue:"NeurIPS", title:"CPSea2: Composing Terminal Geometries for Structurally Diverse Cyclic Peptide Binder Design",
    authors:"Ziyi Yang, Yinjun Jia, Guiyu Deng, Jiqing Zheng, Tianyi Zhang, Ziting Zhang, Kai Liu, Lei Liu, Yanyan Lan",
    href:"https://neurips.cc/virtual/2026/poster/139000",source:"NeurIPS",code:"https://github.com/YZY010418/CPSea2"
  },
  {
    id:"anew",year:2026,venue:"Anew Labs",status:["技术报告 · 参与贡献","Technical report · Contributor"],
    title:"AnewDDE: An Agentic Drug Discovery Engine for Biomolecular Interaction Modelling and Closed-Loop Design",
    authors:"Anew Labs Team, Kai Liu",doi:"10.64898/2026.09.20.752967",source:"bioRxiv"
  },
  {
    id:"ligation",year:2026,venue:"Nature Synthesis",vol:"5",pages:"1724–1735",
    title:"Ferricyanide-mediated direct ligation of peptide hydrazides in neutral water",
    authors:"Dongyang Han, Xianglai Zhu, Guiyu Deng, Wei He, Tianyi Zhang, Huasong Ai, Guo-Chao Chu, Lei Liu",doi:"10.1038/s44160-026-01121-5"
  },
  {
    id:"chiral",year:2026,venue:"ICML",vol:"306",pages:"146136–146169",
    title:"Cross-Chirality Generalization by Axial Vectors for Hetero-Chiral Protein-Peptide Interaction Design",
    authors:"Ziyi Yang, Zitong Tian, Yinjun Jia, Tianyi Zhang, Jiqing Zheng, Hao Wang, Yubu Su, Juncai He, Lei Liu, Yanyan Lan",
    href:"https://proceedings.mlr.press/v306/yang26by.html",source:"PMLR"
  },
  {
    id:"ufd2",year:2026,venue:"Nature Chemical Biology",vol:"22",pages:"239–248",
    title:"Structural basis for E4 enzyme Ufd2-catalyzed K48/K29 branched ubiquitin chains",
    authors:"Zebin Tong, Xiangwei Wu, Hongyi Cai, Shidian Wu, Tianyi Zhang, Zhiheng Deng, Ziyu Xu, Rujing Yuan, Huasong Ai, Lei Liu, Man Pan",doi:"10.1038/s41589-025-01985-2"
  },
  {
    id:"pcna",year:2025,venue:"Bioorganic & Medicinal Chemistry",vol:"117",pages:"118016",
    title:"RAD18-catalysed formation of ubiquitination intermediate mimic of proliferating cell nuclear antigen PCNA",
    authors:"Liying Zhang, Zhiheng Deng, Yunxiang Du, Ziyu Xu, Tianyi Zhang, Zebin Tong, Huasong Ai, Lu-Jun Liang, Lei Liu",doi:"10.1016/j.bmc.2024.118016"
  },
  {
    id:"ube2e1",year:2024,venue:"Nature Communications",vol:"15",pages:"1266",
    title:"Structure-guided engineering enables E3 ligase-free and versatile protein ubiquitination via UBE2E1",
    authors:"Xiangwei Wu, Yunxiang Du, Lu-Jun Liang, Ruichao Ding, Tianyi Zhang, Hongyi Cai, Xiaolin Tian, Man Pan, Lei Liu",doi:"10.1038/s41467-024-45635-y"
  }
];
