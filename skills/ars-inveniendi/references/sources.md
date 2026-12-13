# How discoveries change the next search

Read each source for a particular move. The last column gives an adaptation to try elsewhere. It is a research suggestion, separate from what the original work demonstrated.

## Choose the object of search

| Source | Move in the original work | Question to carry elsewhere |
| --- | --- | --- |
| [AlphaTensor](https://www.nature.com/articles/s41586-022-05172-4) | Matrix multiplication becomes a sequence of tensor decompositions. Algorithms can also be optimized for runtime on particular hardware. | What representation makes a legal move cheap and a completed solution recognizable? Does a lower operation count survive implementation? |
| [AlphaDev](https://deepmind.google/blog/alphadev-discovers-faster-sorting-algorithms/) | Build routines at the instruction level and evaluate correctness and speed. | At which layer does the expensive choice actually occur? What useful intermediate states does the current abstraction forbid? |
| [FunSearch](https://deepmind.google/blog/funsearch-making-new-discoveries-in-mathematical-sciences-using-large-language-models/) | Search over programs that construct solutions. Inspecting a short generator can reveal structure in a much larger result. | Could a rule that generates many objects reveal more than the best object? Try it at an unseen size. |
| [AlphaFold](https://deepmind.google/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/) | Exchange information between representations of related sequences and residue pairs. | Which complementary representations contain different information about the same structure? Where should they interact? |

## Make feedback improve future proposals

| Source | Move in the original work | Question to carry elsewhere |
| --- | --- | --- |
| [AlphaGo Zero](https://www.nature.com/articles/nature24270) and [AlphaZero](https://deepmind.google/blog/alphazero-shedding-new-light-on-chess-shogi-and-go/) | Self-play supplies outcomes and search improves the move distribution that guides subsequent learning. | Can an expensive search teach a cheaper proposer? Compare how often it reaches useful states on unfamiliar problems. |
| [MuZero](https://deepmind.google/blog/muzero-mastering-go-chess-shogi-and-atari-without-rules/) | Learn dynamics for planning using reward, policy and value predictions. | Which information must survive compression to preserve future decisions? Find two states where a convenient summary leads to different best actions. |
| [AlphaProof](https://doi.org/10.1038/s41586-025-09833-y) | Construct problem variants and adapt on them, using formal proof feedback. | Which simpler, stronger or analogous statement would expose the missing lemma? How does learning from the family change the original attempt? |
| [AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) | Executable proposals are evaluated and selected from a program population for subsequent prompts. | Which successful fragments are compatible? Which different parent would reveal whether the current population has converged prematurely? |

## Use diversity where it matters

| Source | Move in the original work | Question to carry elsewhere |
| --- | --- | --- |
| [AlphaStar](https://deepmind.google/blog/alphastar-mastering-the-real-time-strategy-game-starcraft-ii/) | A league creates changing opponents with different strategies. | Which historical strengths or newly exposed weaknesses deserve recurring opponents? |
| [AlphaCode](https://deepmind.google/blog/competitive-programming-with-alphacode/) | Generate broadly, then filter, cluster and rerank under a small submission budget. | Which candidates behave differently on informative inputs? Spend scarce measurement time on representatives. |
| [AlphaGeometry](https://deepmind.google/blog/alphageometry-an-olympiad-level-ai-system-for-geometry/) | A language model proposes auxiliary constructions that allow symbolic deduction to proceed. | Where exactly does the reliable solver get stuck? Ask a generative system to supply just the missing object. |
| [AI co-scientist](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/) | Agents generate, compare and revise hypotheses around a scientist's question. | Which disagreement should go to an experiment? Preserve minority predictions until the observation arrives. |

A proof assistant can settle whether a formal derivation is accepted. An instrument samples the world under a particular intervention. A reviewer can rank promising ideas. These feedback sources support different conclusions. When the objective is uncertain, spend part of the search improving the question and the measurement itself.

## The name

In [De arte inveniendi](https://monadica.org/t/1242-de-arte-inveniendi-couturat-1903-pp-167), Leibniz distinguishes the discovery of questions from the discovery of their solutions. In [De arte inveniendi in genere](https://monadica.org/t/1148-de-arte-inveniendi-in-genere-couturat-1903), he asks how to divide a difficulty along its actual connections and how an unsuccessful search can still yield knowledge. These are useful questions even when the answers come from a different tradition.
