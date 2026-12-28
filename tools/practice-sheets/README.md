# Original Practice Sheet imports

All six supplied bundles were verified against prerequisite commit 82c51de019484a4f9434b48cebc4861bbbd83532, then imported into the validated staging tree without applying old runtime changes. The provenance, file hashes, original PDF page mappings and count discrepancies are in import-audit.json. Original non-runtime source artifacts are retained in practice-source; only courses/ is packaged.

| Course | Chapters | Actual questions | Chapter PDF pages |
|---|---:|---:|---:|
| AML2050 | 14 | 168 | 63 |
| AML2060 | 11 | 117 | 89 |
| AML2070 | 9 | 110 | 83 |
| AML2080 | 14 | 168 | 106 |
| ELL1000 | 11 | 129 | 90 |
| PYL1002 | 10 | 120 | 70 |
| Total | 69 | 812 | 501 |

AML2050 was supplied as a combined 41-page PDF; chapter extracts include every original page containing their questions and answer keys. Shared pages therefore occur in more than one extract. Each extracted page's rendered pixels were compared with its source page. The original complete PDF is available separately and byte-identical. The other 55 chapter PDFs are byte-identical copies. No textbook or generated replacement questions are included.

AML2050, AML2060 and PYL1002 use original bundle chapter titles where their source plans differ from Notes; the index reuses the Notes architecture, without misleadingly renaming PDFs. The index lists actual numbered questions and summed printed question marks, not potentially incorrect printed header totals. AML2060 actual question count is 117 rather than the 132 indicated by its cover totals. Some other original documents contain inconsistencies in printed total marks, which remain unchanged in the PDFs. AML2050 does not specify question marks.

The final workflow validates the actual imported content and white PDF rendering in both themes, as well as the established notes, theme, navigation, attendance and academic tests before building with persistent signing. AMP2090 and personal PDF uploads retain their previous functionality.

### Practice Studio authoring

The original chapter and complete PDFs remain versioned with their original checksums. The interactive version uses the original LaTeX to compile a questions-only PDF and a separate answer-key PDF for each chapter. TeX shipout anchors identify question stems, subparts and individual solutions. The WebView renders bounded regions from those PDFs and places controls between regions. Worksheets and handwritten data have independent storage.

With Python 3 and PyMuPDF, plus pdfLaTeX, TeX Live's LaTeX extra, graphics and science packages, and CM-Super fonts:

```sh
python tools/practice-sheets/rebuild-studio-documents.py . /tmp/academic-hub-studio
python tools/practice-sheets/publish-studio-documents.py . /tmp/academic-hub-studio
node tests/practice-studio-release.test.mjs
```

The source scan maps all 69 chapters and their 812 questions. Supplemental worked solutions cover the 60 AML2050 items omitted from its individual key and the 21 AML2080 items covered only by grouped source hints. The first AML2050 chapter also corrects the source key for its separable-ODE interval question. The original LaTeX and grouped source hints are retained. The added derivations are attributed in both the chapter PDF and the inline reader. `studio-audit.json` lists the supplemented questions. Some original keys provide concise answers or hints.

The final-APK gate verifies origin and artifact hashes, complete question and answer mapping, and the supplemental source fingerprints. The development branch runs browser validation without producing an APK.
