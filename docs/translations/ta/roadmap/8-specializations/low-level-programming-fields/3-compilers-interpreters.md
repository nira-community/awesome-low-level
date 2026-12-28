#### 3. Compilers & Interpreters

`a + b` என்று எழுதும்போது அதன் பொருள் என்ன என்பதை programming language வரையறுக்கிறது. ஆனால் அந்த operation-ஐ machine-இல் எவ்வாறு நிறைவேற்றுவது என்பதைத் தீர்மானிக்க software தேவை. Compiler code-ஐ ஒரு representation-இலிருந்து மற்றொன்றுக்கு, உதாரணமாக machine code அல்லது bytecode-க்கு மாற்றுகிறது. Interpreter ஒரு runtime மூலம் program-ஐ இயக்குகிறது; ஏற்கனவே intermediate representation-க்கு மாற்றப்பட்ட code-ஐயும் பயன்படுத்தலாம். இவற்றை உருவாக்கும்போது syntax மட்டுமல்லாமல் ஒவ்வொரு language construct-இன் பொருளையும் புரிந்துகொள்ள வேண்டும்.

C++, Rust, C, OCaml போன்றவை compilers எழுதப் பயன்படும் மொழிகள். [lexers](https://en.wikipedia.org/wiki/Lexical_analysis), [parsers](https://en.wikipedia.org/wiki/Parsing) ஆகியவற்றிலிருந்து தொடங்குங்கள். Compiler-க்கு முதலில் கிடைப்பது source code என்ற text. Lexer மற்றும் parser மூலம் அதை program-இன் அமைப்பைக் குறிக்கும் [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree) போன்ற representation-க்கு மாற்றலாம். பிறகு [type checking](https://en.wikipedia.org/wiki/Type_system), optimization, [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)) போன்ற வேலைகள் நடைபெறும். Code-ஐ எப்படி represent செய்து optimize செய்து target architecture-இன் instructions-ஆக மாற்றுகிறார்கள் என்று அறிய [LLVM](https://en.wikipedia.org/wiki/LLVM)-ஐப் பார்க்கலாம்.

> Native code generation target architecture-இன் registers மற்றும் instructions-ஐக் கையாள்வதால் compiler output படிக்க assembly அறிவு உதவும்.

**Resources**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
