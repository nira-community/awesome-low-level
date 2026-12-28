#### 3. Compilers & Interpreters

`a + b`ன்னு code-ல எழுதினா அந்த expression என்ன அர்த்தம்னு language define பண்ணுது. ஆனா அதை machine-ல எப்படி execute பண்ணுறதுன்னு யாராவது முடிவு பண்ணணும். Compiler, interpreter இதைக் கையாளுது. Compiler code-ஐ ஒரு representation-ல இருந்து இன்னொண்ணுக்கு (machine code அல்லது bytecode மாதிரி) translate பண்ணும். Interpreter runtime வழியா program execute பண்ணும்; ஏற்கனவே intermediate representation-க்கு translate ஆன code-ஐயும் பயன்படுத்தலாம். ரெண்டுலயும் language syntax, constructs என்ன அர்த்தம் என்பதைக் கையாளுவீங்க.

Compilers develop பண்ண C++, Rust, C, OCaml மாதிரியான languages பயன்படுத்துவாங்க. [lexers](https://en.wikipedia.org/wiki/Lexical_analysis), [parsers](https://en.wikipedia.org/wiki/Parsing)-ல ஆரம்பிங்க. Compiler-க்கு ஆரம்பத்துல source code வெறும் text தான். Lexer, parser மூலம் அந்த text-ஐ program structure represent பண்ணுற வடிவத்துக்கு, உதாரணத்துக்கு [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree)-க்கு மாற்றும். அப்புறம் [type checking](https://en.wikipedia.org/wiki/Type_system), optimization, [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)) போன்ற வேலைகள் வரும். [LLVM](https://en.wikipedia.org/wiki/LLVM)-ல code எப்படி represent, optimize, target architecture instructions-ஆ translate பண்ணுறாங்குன்னு பார்க்கலாம்.

> Native code generation target ISA, registers-ஐ கையாளுறதால compiler output inspect பண்ண assembly படிக்கத் தெரிஞ்சிருக்கிறது ரொம்ப உதவும்.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
