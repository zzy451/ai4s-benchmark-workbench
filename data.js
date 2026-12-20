/* AI4S Benchmark Human Expert Workbench — Curated Longitudinal Dataset */

window.BENCHMARK_DATA = {
  disciplines: [
    { code: "01", zh: "01 形式与计算科学", en: "01 Formal & Computational Sciences" },
    { code: "02", zh: "02 物理学与天文学", en: "02 Physics & Astronomy" },
    { code: "03", zh: "03 化学科学", en: "03 Chemical Sciences" },
    { code: "04", zh: "04 材料科学", en: "04 Materials Science" },
    { code: "05", zh: "05 地球与环境科学", en: "05 Earth & Environmental Sciences" },
    { code: "06", zh: "06 生命科学", en: "06 Life Sciences" },
    { code: "07", zh: "07 医学与健康科学", en: "07 Medical & Health Sciences" },
    { code: "08", zh: "08 农业与生态科学", en: "08 Agricultural & Ecological Sciences" },
    { code: "09", zh: "09 工程与技术科学", en: "09 Engineering & Technology" },
    { code: "10", zh: "10 认知与行为科学", en: "10 Cognitive & Behavioral Sciences" },
    { code: "11", zh: "11 社会与经济科学", en: "11 Social & Economic Sciences" }
  ],

  subDisciplines: [
    "01.01.07 Dynamical Systems & Differential Equations",
    "01.02.02 Algorithms & Computational Complexity",
    "01.03.06 Network & Hypergraph Science",
    "02.02.03 Theoretical & Statistical Mechanics",
    "03.02.04 Reaction Kinetics & Physical Chemistry",
    "04.01.04 Computational Materials Discovery",
    "04.02.05 Solid-State & Inorganic Synthesis",
    "06.01.12 Bioinformatics & Structural Genomics",
    "06.01.13 Proteomics & Interactomics",
    "06.03.05 Structural Biology & Biomolecular Modeling",
    "06.03.06 Intrinsically Disordered Proteins",
    "07.01.06 Antimicrobial Pharmacology",
    "07.04.01 Structure-Based Drug Discovery",
    "09.03.02 Power & Energy Systems Engineering"
  ],

  objects: [
    {
      id: "OBJ-ALPHAFOLD",
      name: "AlphaFold",
      subtitleZh: "生物分子结构预测系统谱系（AlphaFold 1 / AlphaFold 2 / AlphaFold-Multimer / AlphaFold 3 与 AlphaFold DB）",
      subtitleEn: "Biomolecular structure prediction system lineage (AlphaFold 1, AlphaFold 2, AlphaFold-Multimer, AlphaFold 3 & AlphaFold DB)",
      domainCode: "06",
      domainZh: "06 生命科学",
      domainEn: "06 Life Sciences",
      primaryCode: "06.03.05",
      role: "producer_system_or_instrument",
      subtype: "software_system",
      steward: "Google DeepMind & Isomorphic Labs",
      lockedIdentity: "Continuously stewarded deep-learning biomolecular structure prediction system evolving from single-chain potentials (AlphaFold 1) through atomic end-to-end monomer (AlphaFold 2) and multimer complexes (AlphaFold-Multimer) to unified biomolecular interaction diffusion (AlphaFold 3), with AlphaFold DB as a 0-hop materialized carrier.",
      identifiers: ["AlphaFold", "AlphaFold2", "AlphaFold-Multimer", "AlphaFold 3", "AlphaFold DB"],
      cutoffs: [
        {
          date: "2020-01-15",
          label: "2020-01",
          milestone: "AlphaFold 1",
          versionTitle: "Improved protein structure prediction using potentials from deep learning",
          doi: "10.1038/s41586-019-1923-7",
          score: 51.57,
          ovl: "O3 / V2 / L0",
          ovlLocal: "O3 / V1 / L0",
          w: "W3",
          uDir: 0.622,
          uGen: 0.000,
          pendingTriage: 2,
          pendingConflicts: 0,
          pendingChallenges: 0
        },
        {
          date: "2021-12-31",
          label: "2021-12",
          milestone: "AlphaFold 2 / Multimer",
          versionTitle: "Highly accurate protein structure prediction with AlphaFold",
          doi: "10.1038/s41586-021-03819-2",
          score: 81.41,
          ovl: "O3 / V2 / L0",
          ovlLocal: "O3 / V2 / L0",
          w: "W3",
          uDir: 0.833,
          uGen: 0.692,
          pendingTriage: 4,
          pendingConflicts: 2,
          pendingChallenges: 0
        },
        {
          date: "2022-12-31",
          label: "2022-12",
          milestone: "AlphaFold DB",
          versionTitle: "AlphaFold Protein Structure Database (EMBL-EBI, 0-hop carrier)",
          doi: "10.1093/nar/gkab1061",
          score: 81.41,
          ovl: "O3 / V4 / L0",
          ovlLocal: "O3 / V2 / L0",
          w: "W3",
          uDir: 0.833,
          uGen: 0.692,
          pendingTriage: 3,
          pendingConflicts: 1,
          pendingChallenges: 1
        },
        {
          date: "2024-12-31",
          label: "2024-12",
          milestone: "AlphaFold 3",
          versionTitle: "Accurate structure prediction of biomolecular interactions with AlphaFold 3",
          doi: "10.1038/s41586-024-07487-w",
          score: 83.37,
          ovl: "O3 / V4 / L0",
          ovlLocal: "O3 / V2 / L0",
          w: "W3",
          uDir: 0.833,
          uGen: 0.787,
          pendingTriage: 3,
          pendingConflicts: 1,
          pendingChallenges: 1
        },
        {
          date: "2026-12-10",
          label: "2026-12",
          milestone: "2026 Assessment",
          versionTitle: "AlphaFold Lineage (AlphaFold 1 to AlphaFold 3 & AlphaFold DB)",
          doi: "10.1038/s41586-024-07487-w",
          score: 86.03,
          ovl: "O3 / V4 / L0",
          ovlLocal: "O3 / V2 / L0",
          w: "W3",
          uDir: 0.833,
          uGen: 0.916,
          pendingTriage: 4,
          pendingConflicts: 1,
          pendingChallenges: 1
        }
      ],
      defaultCutoff: "2021-12-31",
      triageItems: [
        {
          id: "TR-AF-01",
          kind: "downstream",
          year: "2021-11-11",
          cutoffMin: "2021-12-31",
          source: "Science 374(6573)",
          doi: "10.1126/science.abm4805",
          title: "Computed structures of core eukaryotic protein complexes",
          section: "Methods",
          page: "PAGE 4",
          matchedTokens: ["AlphaFold2", "Methods"],
          excerpt: "To assemble pairwise and multi-subunit interfaces across Saccharomyces cerevisiae, we ran AlphaFold2 (Jumper et al., 2021) directly on paired multiple sequence alignments and filtered complexes by predicted aligned error and inter-chain contact probability.",
          suggestedChannel: "U_gen",
          status: "pending",
          exclusionReason: ""
        },
        {
          id: "TR-AF-02",
          kind: "corroboration",
          year: "2021-10-07",
          cutoffMin: "2021-12-31",
          source: "Proteins: Structure, Function, and Bioinformatics",
          doi: "10.1002/prot.26237",
          title: "Critical assessment of methods of protein structure prediction (CASP) Round XIV",
          section: "Results",
          page: "PAGE 9",
          matchedTokens: ["AlphaFold2", "Results"],
          excerpt: "Independent blind assessment on 97 experimental target domains confirmed that AlphaFold2 achieved a median backbone accuracy of 0.96 A r.m.s.d.95, surpassing prior template-free modeling methods across all difficulty categories.",
          suggestedChannel: "omega",
          status: "pending",
          exclusionReason: ""
        },
        {
          id: "TR-AF-03",
          kind: "downstream",
          year: "2021-09-18",
          cutoffMin: "2021-12-31",
          source: "arXiv:2109.08412",
          doi: "10.48550/arXiv.2109.08412",
          title: "A survey of attention architectures in scientific machine learning",
          section: "Introduction",
          page: "PAGE 2",
          matchedTokens: ["AlphaFold"],
          excerpt: "Recent breakthroughs such as AlphaFold highlight the growing impact of geometric deep learning across natural sciences. In this review, we categorize transformer variants used in physics and chemistry.",
          suggestedChannel: "exclude",
          status: "pending",
          exclusionReason: ""
        },
        {
          id: "TR-AF-04",
          kind: "evidence_check",
          year: "2021-10-04",
          cutoffMin: "2021-12-31",
          source: "bioRxiv Preprint",
          doi: "10.1101/2021.10.04.463034",
          title: "Protein complex prediction with AlphaFold-Multimer (version boundary check)",
          section: "Methods",
          page: "PAGE 1",
          matchedTokens: ["AlphaFold-Multimer", "Methods"],
          excerpt: "We extend AlphaFold2 to multi-chain protein complexes by training on multimeric interfaces with chain-permutation symmetry and cross-chain MSA pairing. All training structures were released prior to 2018-04-30.",
          suggestedChannel: "U_gen",
          status: "pending",
          exclusionReason: ""
        }
      ],
      documents: [
        {
          id: "DOC-AF2-MAIN",
          tabLabel: "Main Paper (AlphaFold 2, 2021)",
          citation: "Jumper et al., Nature 596, 583-589 (2021-07-15)",
          passages: [
            {
              id: "P1",
              page: "PAGE 1",
              section: "Abstract",
              text: "Here we provide the first computational method that can regularly predict protein structures with atomic accuracy even in cases in which no similar structure is known."
            },
            {
              id: "P2",
              page: "PAGE 3",
              section: "Results - CASP14",
              text: "In the 14th Critical Assessment of Protein Structure Prediction (CASP14), AlphaFold demonstrated accuracy competitive with experimental structures in a majority of cases, achieving a median backbone accuracy of 0.96 A r.m.s.d.95 (C-alpha)."
            },
            {
              id: "P3",
              page: "PAGE 6",
              section: "Methods - Human Workflow",
              text: "Users supply target amino acid sequences; the pipeline constructs multiple sequence alignments from public genetic databases and runs deterministic Evoformer and Structure Module inference without autonomous wet-lab actuation."
            },
            {
              id: "P4",
              page: "PAGE 7",
              section: "Discussion - Limitations",
              text: "The main Nature 2021 evaluation targets monomeric single-chain protein domains; prediction of multi-chain complexes, small-molecule ligands, and conformational ensembles remains outside the primary monomer benchmark."
            }
          ]
        },
        {
          id: "DOC-AF2-SUPP",
          tabLabel: "CASP14 Independent Audit",
          citation: "Kryshtafovych et al., Proteins (2021-10-07)",
          passages: [
            {
              id: "P5",
              page: "PAGE 9",
              section: "External Blind Evaluation",
              text: "Independent assessors evaluated anonymized predictions against unpublished X-ray crystallography and cryo-EM coordinates released only after prediction submission closed."
            },
            {
              id: "P6",
              page: "PAGE 11",
              section: "Scope Boundary",
              text: "While single-domain accuracy reached experimental resolution on most targets, inter-domain orientation and multimeric stoichiometry still exhibited measurable errors in blind CASP14 targets."
            }
          ]
        }
      ],
      conflicts: [
        {
          id: "CONF-AF-UNIT",
          type: "unit_lock",
          cutoff: "2021-12-31",
          reasonCode: "Unit Boundary Lock",
          titleZh: "Unit Card 核心主张边界分歧 (单链单体 vs 多聚体复合物)",
          titleEn: "Unit Card scope mismatch (monomeric chains vs multimeric complexes)",
          raterA: {
            slot: "Independent Reviewer A",
            coreClaim: "Atomic-accuracy 3D structure prediction for monomeric single-chain protein domains from amino acid sequence.",
            scopeIn: "Single-chain monomeric protein targets with objective X-ray / cryo-EM ground truth (CASP14).",
            scopeOut: "Excludes small-molecule ligands, nucleic acids, and unverified multi-chain stoichiometry.",
            evidenceRef: "P4 [PAGE 7]"
          },
          raterB: {
            slot: "Independent Reviewer B",
            coreClaim: "End-to-end atomic 3D prediction of monomeric proteins and multi-chain protein complexes.",
            scopeIn: "Monomeric domains (AlphaFold 2, 2021-07) plus multi-chain complexes (AlphaFold-Multimer, 2021-10).",
            scopeOut: "Excludes small-molecule ligands and RNA/DNA complexes.",
            evidenceRef: "TR-AF-04 [PAGE 1]"
          },
          status: "open"
        },
        {
          id: "CONF-AF-BR",
          type: "b_r_revision",
          cutoff: "2022-12-31",
          reasonCode: "Cross-Year Revision Approval",
          titleZh: "跨年修订审批：2022 AlphaFold DB 基础设施部署 (V2 -> V4)",
          titleEn: "Cross-year revision approval: 2022 AlphaFold DB deployment (V2 -> V4)",
          priorCutoff: "2021-12-31",
          priorState: "O3 / V2 / L0 (Local & Universal)",
          proposedState: "O3 / V4 / L0 (Universal Track via V2 -> V4 dual gate)",
          changeSummary: "EMBL-EBI AlphaFold Protein Structure Database (NAR, 2022-01-07) documents sustained public infrastructure deployment paired with independent CASP14 field corroboration. O3 and L0 remain locked.",
          allowedModes: ["B-R-disclosure", "B-R-erratum"],
          evidenceRef: "DOI: 10.1093/nar/gkab1061 [PAGE 1]",
          status: "open"
        }
      ],
      challenges: [
        {
          id: "CHL-AF-01",
          submittedAt: "2025-03-10",
          targetCutoff: "2023-12-31",
          submitter: "External Structural Biology Reviewer",
          claim: "Downstream branch doi:10.1039/d2sc05709c (CDK20 inhibitor discovery) used AlphaFold2 structures directly in Methods to screen novel inhibitors before 2023-12-31 and should be verified for inclusion.",
          evidenceCheckCutoffOk: true,
          status: "under_review",
          parentRunId: "RUN-AF-2023-P01",
          childRunId: null
        }
      ]
    },

    {
      id: "OBJ-ALAB",
      name: "A-Lab",
      subtitleZh: "无机固态材料自主合成实验室 (LBNL / UC Berkeley)",
      subtitleEn: "Autonomous laboratory for accelerated inorganic solid-state synthesis",
      domainCode: "03",
      domainZh: "03 化学与材料",
      domainEn: "03 Chemistry & Materials",
      primaryCode: "04.02.05",
      role: "producer_system_or_instrument",
      subtype: "autonomous_laboratory",
      steward: "Nathan J. Szymanski & Gerbrand Ceder (LBNL / UC Berkeley)",
      lockedIdentity: "Autonomous robotic laboratory integrating active learning, DFT phase stability data, and automated powder XRD characterization for closed-loop solid-state synthesis.",
      identifiers: ["A-Lab", "ALAB-2023", "autonomous laboratory"],
      cutoffs: [
        {
          date: "2023-11-29",
          label: "2023-11",
          milestone: "Nature Genesis",
          versionTitle: "An autonomous laboratory for the accelerated synthesis of inorganic materials",
          doi: "10.1038/s41586-023-06734-w",
          score: 44.06,
          ovl: "O4 / V2* / L2",
          ovlLocal: "O4 / V2* / L2",
          w: "W3",
          uDir: 0.563,
          uGen: 0.000,
          pendingTriage: 2,
          pendingConflicts: 1,
          pendingChallenges: 1
        },
        {
          date: "2025-12-31",
          label: "2025-12",
          milestone: "Downstream Use",
          versionTitle: "A-Lab (Post-dispute external downstream use)",
          doi: "10.1038/s41586-023-06734-w",
          score: 47.53,
          ovl: "O4 / V2* / L2",
          ovlLocal: "O4 / V2* / L2",
          w: "W3",
          uDir: 0.563,
          uGen: 0.087,
          pendingTriage: 2,
          pendingConflicts: 0,
          pendingChallenges: 1
        },
        {
          date: "2026-12-10",
          label: "2026-12",
          milestone: "Nature Correction",
          versionTitle: "Author Correction (XRD characterization boundaries confirmed)",
          doi: "10.1038/s41586-025-09992-y",
          score: 33.37,
          ovl: "O4 / V2* / L2",
          ovlLocal: "O4 / V2* / L2",
          w: "W2",
          uDir: 0.444,
          uGen: 0.237,
          pendingTriage: 3,
          pendingConflicts: 1,
          pendingChallenges: 1
        }
      ],
      defaultCutoff: "2026-12-10",
      triageItems: [
        {
          id: "TR-ALAB-01",
          kind: "corroboration",
          year: "2026-01-19",
          cutoffMin: "2026-12-10",
          source: "Nature Author Correction",
          doi: "10.1038/s41586-025-09992-y",
          title: "Author Correction: An autonomous laboratory for the accelerated synthesis of inorganic materials",
          section: "Correction Notice",
          page: "PAGE 1",
          matchedTokens: ["A-Lab", "XRD"],
          excerpt: "Re-analysis of diffraction patterns confirms several reported target phases while leaving four synthesis outcomes inconclusive from powder XRD alone, requiring complementary characterization.",
          suggestedChannel: "omega",
          status: "pending",
          exclusionReason: ""
        },
        {
          id: "TR-ALAB-02",
          kind: "downstream",
          year: "2025-07-29",
          cutoffMin: "2025-12-31",
          source: "Scientific Reports",
          doi: "10.1038/s41598-025-10672-0",
          title: "Geographic-style maps with a local novelty distance help navigate in the materials space",
          section: "Methods",
          page: "PAGE 6",
          matchedTokens: ["A-Lab", "Methods"],
          excerpt: "We evaluate local novelty distances on the published A-Lab synthesis attempt dataset to benchmark navigation across inorganic precursor space.",
          suggestedChannel: "U_gen",
          status: "pending",
          exclusionReason: ""
        }
      ],
      documents: [
        {
          id: "DOC-ALAB-MAIN",
          tabLabel: "Nature 2023 Genesis",
          citation: "Szymanski et al., Nature 624, 86-91 (2023-11-29)",
          passages: [
            {
              id: "P1",
              page: "PAGE 1",
              section: "Abstract",
              text: "Over 17 days of continuous operation, the A-Lab realized 41 novel inorganic compounds out of 58 targets through closed-loop robotic powder synthesis and automated XRD analysis."
            },
            {
              id: "P2",
              page: "PAGE 4",
              section: "Methods - Active Loop",
              text: "When initial synthesis recipes yielded incomplete conversion, the decision-making agent autonomously proposed modified precursors and firing temperatures and dispatched updated recipes to the robotic station."
            }
          ]
        },
        {
          id: "DOC-ALAB-CORR",
          tabLabel: "2026 Author Correction",
          citation: "Nature Author Correction (2026-01-19)",
          passages: [
            {
              id: "P3",
              page: "PAGE 1",
              section: "Correction",
              text: "Following independent crystallographic critique regarding phase purity and disorder, four reported target compounds remain inconclusive on the basis of automated powder XRD alone."
            }
          ]
        }
      ],
      conflicts: [
        {
          id: "CONF-ALAB-BR",
          type: "b_r_revision",
          cutoff: "2026-12-10",
          reasonCode: "Cross-Year Revision Approval",
          titleZh: "官方勘误修订审批：2026 Nature Author Correction 对 W 置信与 V2* 的影响",
          titleEn: "Official erratum revision approval: 2026 Nature Author Correction impact on W multiplier and V2*",
          priorCutoff: "2025-12-31",
          priorState: "W3 (Score 47.53) | O4 / V2* / L2",
          proposedState: "W2 (Score 33.37) | O4 / V2* / L2 (Contestation reinforced, O4/L2 unchanged)",
          changeSummary: "Official 2026-01-19 Nature Author Correction confirms XRD-only characterization ambiguity on four targets. Permits B-R-erratum review of W multiplier while keeping O4 and L2 locked.",
          allowedModes: ["B-R-erratum", "B-R-disclosure"],
          evidenceRef: "DOI: 10.1038/s41586-025-09992-y [PAGE 1]",
          status: "open"
        }
      ],
      challenges: [
        {
          id: "CHL-ALAB-01",
          submittedAt: "2026-02-02",
          targetCutoff: "2026-12-10",
          submitter: "Independent Crystallography Auditor",
          claim: "Given the 2026-01-19 Nature Author Correction confirming inconclusive XRD phase identification on four compounds, W should move from W3 to W2 at cutoff 2026-12-10.",
          evidenceCheckCutoffOk: true,
          status: "under_review",
          parentRunId: "RUN-ALAB-2026-P01",
          childRunId: null
        }
      ]
    },

    {
      id: "OBJ-SINDY",
      name: "SINDy",
      subtitleZh: "非线性动力学稀疏辨识框架 (SINDy -> PySINDy)",
      subtitleEn: "Sparse Identification of Nonlinear Dynamics (SINDy -> PySINDy)",
      domainCode: "01",
      domainZh: "01 形式与计算科学",
      domainEn: "01 Formal & Computational",
      primaryCode: "01.01.07",
      role: "producer_system_or_instrument",
      subtype: "algorithm_or_method",
      steward: "Steven L. Brunton, Joshua L. Proctor, J. Nathan Kutz (UW)",
      lockedIdentity: "Sparse regression algorithmic framework for discovering governing nonlinear dynamical equations from time-series data.",
      identifiers: ["SINDy", "PySINDy", "sparse identification"],
      cutoffs: [
        {
          date: "2015-09-11",
          label: "2015-09",
          milestone: "arXiv / PNAS",
          versionTitle: "Discovering governing equations from data by sparse identification",
          doi: "10.1073/pnas.1517384113",
          score: 42.96,
          ovl: "O3 / V1 / L1",
          ovlLocal: "O3 / V0 / L1",
          w: "W3",
          uDir: 0.521,
          uGen: 0.000,
          pendingTriage: 2,
          pendingConflicts: 1,
          pendingChallenges: 0
        },
        {
          date: "2019-12-31",
          label: "2019-12",
          milestone: "Cross-domain Rise",
          versionTitle: "SINDy (Reactive SINDy & Physics adoption)",
          doi: "10.1073/pnas.1517384113",
          score: 67.39,
          ovl: "O3 / V2 / L1",
          ovlLocal: "O3 / V2 / L1",
          w: "W3",
          uDir: 0.521,
          uGen: 0.813,
          pendingTriage: 3,
          pendingConflicts: 1,
          pendingChallenges: 0
        },
        {
          date: "2023-12-31",
          label: "2023-12",
          milestone: "PySINDy V4",
          versionTitle: "PySINDy sustained library + Nature Reviews consensus",
          doi: "10.21105/joss.03994",
          score: 72.16,
          ovl: "O3 / V4 / L1",
          ovlLocal: "O3 / V2 / L1",
          w: "W3",
          uDir: 0.521,
          uGen: 0.813,
          pendingTriage: 2,
          pendingConflicts: 0,
          pendingChallenges: 0
        },
        {
          date: "2026-12-10",
          label: "2026-12",
          milestone: "2026 Assessment",
          versionTitle: "SINDy Lineage (16 cross-domain branches)",
          doi: "10.1073/pnas.1517384113",
          score: 76.51,
          ovl: "O3 / V4 / L1",
          ovlLocal: "O3 / V2 / L1",
          w: "W3",
          uDir: 0.521,
          uGen: 0.813,
          pendingTriage: 2,
          pendingConflicts: 0,
          pendingChallenges: 0
        }
      ],
      defaultCutoff: "2019-12-31",
      triageItems: [
        {
          id: "TR-SINDY-01",
          kind: "downstream",
          year: "2019-01-08",
          cutoffMin: "2019-12-31",
          source: "J. Chem. Phys.",
          doi: "10.1063/1.5066099",
          title: "Reactive SINDy: Discovering governing reactions from concentration data",
          section: "Methods",
          page: "PAGE 3",
          matchedTokens: ["SINDy", "Methods"],
          excerpt: "We adapt the SINDy sparse regression framework to stoichiometric reaction libraries to infer elementary chemical reaction networks directly from noisy concentration trajectories.",
          suggestedChannel: "U_gen",
          status: "pending",
          exclusionReason: ""
        },
        {
          id: "TR-SINDY-02",
          kind: "downstream",
          year: "2019-06-14",
          cutoffMin: "2019-12-31",
          source: "IEEE Trans. Power Systems (Preprint)",
          doi: "10.1109/tpwrs.2020.3033261",
          title: "Symbolic Regression for Data-Driven Dynamic Model Refinement in Power Systems",
          section: "Methods",
          page: "PAGE 4",
          matchedTokens: ["SINDy", "Methods"],
          excerpt: "Using sequentially thresholded least squares from SINDy, we identify missing nonlinear generator swing dynamics from phasor measurement unit streams.",
          suggestedChannel: "U_gen",
          status: "pending",
          exclusionReason: ""
        }
      ],
      documents: [
        {
          id: "DOC-SINDY-MAIN",
          tabLabel: "PNAS 2016 / arXiv 2015",
          citation: "Brunton, Proctor & Kutz, PNAS 113(15), 3932-3937",
          passages: [
            {
              id: "P1",
              page: "PAGE 1",
              section: "Abstract",
              text: "We leverage sparse regression to determine the fewest terms in a candidate nonlinear function library required to accurately represent governing dynamical equations from time-series measurements."
            },
            {
              id: "P2",
              page: "PAGE 5",
              section: "Methods - Candidate Library",
              text: "The human researcher specifies the candidate basis library Theta(X); the sparse regression solver automatically searches for the parsimonious active terms."
            }
          ]
        }
      ],
      conflicts: [
        {
          id: "CONF-SINDY-TIER2",
          type: "tier2_panel",
          cutoff: "2019-12-31",
          reasonCode: "Dual-Rater Spread Arbitration",
          titleZh: "SCORE 双评审分差 > 15 分触发第三方仲裁（评审员 A: 77.58 vs 评审员 B: 54.05）",
          titleEn: "SCORE dual-reviewer spread > 15.0 triggering third-party arbitration (Reviewer A: 77.58 vs Reviewer B: 54.05)",
          raterA: {
            slot: "Independent Reviewer A",
            coreClaim: "Assigned W3 (0.90) on controlled benchmark suite + independent chemical kinetics extension.",
            scopeIn: "U_dir = 0.577, U_gen = 0.813 -> S = 77.58",
            scopeOut: "No unresolved scope contestation.",
            evidenceRef: "P1 [PAGE 1]"
          },
          raterB: {
            slot: "Independent Reviewer B",
            coreClaim: "Assigned W2 (0.65) citing noise sensitivity in high-dimensional derivative estimation.",
            scopeIn: "U_dir = 0.464, U_gen = 0.813 -> S = 54.05",
            scopeOut: "Flagged numerical differentiation noise as partial limitation.",
            evidenceRef: "P2 [PAGE 5]"
          },
          status: "open"
        }
      ],
      challenges: []
    },

    {
      id: "OBJ-HALICIN",
      name: "Halicin (SU3327)",
      subtitleZh: "深度学习筛选发现的新型广谱抗菌小分子实体 (MIT)",
      subtitleEn: "Structurally novel broad-spectrum antibacterial molecule discovered via deep learning",
      domainCode: "06",
      domainZh: "06 生命科学",
      domainEn: "06 Life Sciences",
      primaryCode: "07.01.06",
      role: "discovered_entity_or_proof",
      subtype: "bioactive_molecule",
      steward: "Jonathan M. Stokes, Regina Barzilay, James J. Collins (MIT)",
      lockedIdentity: "Structurally novel broad-spectrum antibacterial small molecule (Halicin / SU3327) identified via deep-learning virtual screening and experimentally validated in vitro and in vivo.",
      identifiers: ["Halicin", "SU3327"],
      cutoffs: [
        {
          date: "2020-02-20",
          label: "2020-02",
          milestone: "Cell Genesis",
          versionTitle: "A Deep Learning Approach to Antibiotic Discovery",
          doi: "10.1016/j.cell.2020.01.021",
          score: 50.89,
          ovl: "O4 / V3 / L0",
          ovlLocal: "O4 / V1 / L0",
          w: "W3",
          uDir: 0.651,
          uGen: 0.000,
          pendingTriage: 2,
          pendingConflicts: 1,
          pendingChallenges: 0
        },
        {
          date: "2023-12-31",
          label: "2023-12",
          milestone: "Downstream Assays",
          versionTitle: "Halicin (Independent bactericidal mechanism follow-ups)",
          doi: "10.1016/j.cell.2020.01.021",
          score: 45.82,
          ovl: "O4 / V3 / L0",
          ovlLocal: "O4 / V3 / L0",
          w: "W3",
          uDir: 0.565,
          uGen: 0.039,
          pendingTriage: 1,
          pendingConflicts: 0,
          pendingChallenges: 0
        },
        {
          date: "2026-12-10",
          label: "2026-12",
          milestone: "2026 Assessment",
          versionTitle: "Halicin (SU3327) Longitudinal Cutoff",
          doi: "10.1016/j.cell.2020.01.021",
          score: 51.18,
          ovl: "O4 / V3 / L0",
          ovlLocal: "O4 / V3 / L0",
          w: "W3",
          uDir: 0.565,
          uGen: 0.174,
          pendingTriage: 1,
          pendingConflicts: 0,
          pendingChallenges: 0
        }
      ],
      defaultCutoff: "2020-02-20",
      triageItems: [
        {
          id: "TR-HAL-01",
          kind: "evidence_check",
          year: "2020-02-20",
          cutoffMin: "2020-02-20",
          source: "Cell 180(4), 688-702.e13",
          doi: "10.1016/j.cell.2020.01.021",
          title: "In vivo mouse infection validation of Halicin (SU3327) against A. baumannii",
          section: "Results",
          page: "PAGE 8",
          matchedTokens: ["Halicin", "SU3327", "Results"],
          excerpt: "Topical Halicin ointment cleared pan-resistant Acinetobacter baumannii skin infections in mice within 24 hours relative to vehicle control, demonstrating bactericidal efficacy in vivo.",
          suggestedChannel: "omega",
          status: "pending",
          exclusionReason: ""
        }
      ],
      documents: [
        {
          id: "DOC-HAL-MAIN",
          tabLabel: "Cell 2020 Genesis",
          citation: "Stokes et al., Cell 180(4), 688-702 (2020-02-20)",
          passages: [
            {
              id: "P1",
              page: "PAGE 2",
              section: "Summary",
              text: "We trained a directed message-passing neural network on E. coli growth inhibition and identified Halicin (SU3327), a c-Jun N-terminal kinase inhibitor structurally divergent from conventional antibiotics."
            },
            {
              id: "P2",
              page: "PAGE 8",
              section: "Results - In Vivo Validation",
              text: "Halicin displayed potent bactericidal activity against Mycobacterium tuberculosis and carbapenem-resistant Enterobacteriaceae in vitro and effectively treated C. difficile and pan-resistant A. baumannii infections in mouse models."
            }
          ]
        }
      ],
      conflicts: [
        {
          id: "CONF-HAL-UNIT",
          type: "unit_lock",
          cutoff: "2020-02-20",
          reasonCode: "Unit Boundary Lock",
          titleZh: "本体边界锁卡：评估对象是活性分子 Halicin 还是筛选模型 Chemprop",
          titleEn: "Entity boundary lock: bioactive molecule Halicin vs screening model Chemprop",
          raterA: {
            slot: "Independent Reviewer A",
            coreClaim: "Halicin (SU3327) as a novel broad-spectrum antibacterial molecule (discovered_entity_or_proof).",
            scopeIn: "In vitro & in vivo antibacterial efficacy of SU3327.",
            scopeOut: "Excludes general-purpose Chemprop library adoption unrelated to Halicin.",
            evidenceRef: "P2 [PAGE 8]"
          },
          raterB: {
            slot: "Independent Reviewer B",
            coreClaim: "Chemprop deep learning antibiotic virtual screening pipeline (producer_system).",
            scopeIn: "Molecular property prediction across chemical libraries.",
            scopeOut: "Treats Halicin as one example output.",
            evidenceRef: "P1 [PAGE 2]"
          },
          status: "open"
        }
      ],
      challenges: []
    }
  ],

  auditMetrics: {
    cohortSummary: {
      objects: 11,
      cutoffs: 136,
      alphaPoint: 0.8323,
      alphaUDir: 0.9377,
      alphaUGen: 0.8468,
      alphaW: 0.8054,
      alphaCiTO: 0.8683,
      mcSpearman: 0.9925
    },
    domainCoverage: [
      { code: "01", nameZh: "形式与计算科学", nameEn: "Formal & Computational", paired: 49, alpha: 0.86 },
      { code: "03", nameZh: "化学与材料", nameEn: "Chemistry & Materials", paired: 39, alpha: 0.81 },
      { code: "06", nameZh: "生命科学与医药", nameEn: "Life Sciences & Medicine", paired: 42, alpha: 0.84 },
      { code: "09", nameZh: "工程与技术", nameEn: "Engineering & Technology", paired: 6, alpha: 0.79 }
    ]
  }
};
