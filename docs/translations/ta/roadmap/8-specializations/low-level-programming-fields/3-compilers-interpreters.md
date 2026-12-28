#### 3. Compilers & Interpreters

`a + b`என்று code-இல் எழுதினால் அந்த expression என்ன பொருள் என்று language define செய்கிறது. ஆனால் அதை machine-இல் எப்படி execute செய்வது என்று யாராவது முடிவு செய்ய வேண்டும். Compiler, interpreter இதைக் கையாளுகிறது. Compiler code-ஐ ஒரு representation-இல் இருந்து மற்றொன்றுக்கு (machine code அல்லது bytecode போன்ற) translate செய்யும். Interpreter runtime வழியாக program execute செய்யும்; ஏற்கனவே intermediate representation-க்கு translate ஆன code-ஐயும் பயன்படுத்தலாம். இரண்டிலும் language syntax, constructs என்ன அர்த்தம் என்பதைக் கையாளுவீர்கள்.

Compilers develop செய்ய C++, Rust, C, OCaml போன்ற languages பயன்படுத்துவார்கள். [lexers](https://en.wikipedia.org/wiki/Lexical_analysis), [parsers](https://en.wikipedia.org/wiki/Parsing)-இல் தொடங்குங்கள். Compiler-க்கு ஆரம்பத்தில் source code வெறும் text தான். Lexer, parser மூலம் அந்த text-ஐ program structure represent செய்யும் வடிவத்திற்கு, உதாரணத்திற்கு [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree)-க்கு மாற்றும். பிறகு [type checking](https://en.wikipedia.org/wiki/Type_system), optimization, [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)) போன்ற வேலைகள் வரும். [LLVM](https://en.wikipedia.org/wiki/LLVM)-இல் code எப்படி represent, optimize, target architecture instructions-ஆக translate செய்கிறார்கள் என்று பார்க்கலாம்.

> Native code generation target ISA, registers-ஐ கையாளுவதால் compiler output inspect செய்ய assembly படிக்கத் தெரிந்திருப்பது மிகவும் உதவும்.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
