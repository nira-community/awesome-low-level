#### 3. Compilers & Interpreters

`a + b` என்று எழுதும்போது அதன் அர்த்தம் என்ன என்பதை programming language வரையறுக்கிறது. ஆனால் அந்த operation-ஐ machine-இல் எப்படிச் செய்து முடிப்பது என்று தீர்மானிக்க software தேவை. Compiler ஒரு code-ஐ ஒரு வடிவத்தில் இருந்து இன்னொரு வடிவத்திற்கு — உதாரணமாக machine code அல்லது bytecode-க்கு — மாற்றுகிறது. Interpreter ஒரு runtime மூலம் program-ஐ இயக்குகிறது; ஏற்கனவே intermediate representation-க்கு மாற்றப்பட்ட code-ஐயும் இது பயன்படுத்தலாம். இவற்றை உருவாக்கும்போது syntax மட்டுமல்ல, ஒவ்வொரு language construct-இன் அர்த்தத்தையும் நன்றாகப் புரிந்துகொள்ள வேண்டும்.

Compilers எழுத C++, Rust, C, OCaml மாதிரியான மொழிகள் பயன்படுகின்றன. [lexers](https://en.wikipedia.org/wiki/Lexical_analysis), [parsers](https://en.wikipedia.org/wiki/Parsing) ஆகியவற்றில் இருந்து தொடங்குங்கள். Compiler-க்கு முதலில் கிடைப்பது வெறும் source code என்ற text-தான். Lexer மற்றும் parser அதை program-இன் அமைப்பைக் காட்டும் [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree) போன்ற representation-ஆக மாற்றுகின்றன. அப்புறம் [type checking](https://en.wikipedia.org/wiki/Type_system), optimization, [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)) போன்ற வேலைகள் நடக்கும். Code-ஐ எப்படி represent செய்து, optimize செய்து, target architecture-இன் instructions-ஆக மாற்றுகிறார்கள் என்று பார்க்க [LLVM](https://en.wikipedia.org/wiki/LLVM) ஒரு நல்ல உதாரணம்.

> Native code generation என்பது target architecture-இன் registers மற்றும் instructions-ஐக் கையாள்வதால், compiler உருவாக்கும் output-ஐப் படித்துப் புரிந்துகொள்ள assembly அறிவு உதவும்.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
