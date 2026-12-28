#### 3. Compilers & Interpreters

நீங்க `a + b` போன்ற ஒரு வெளிப்பாட்டை எழுதும்போது, அந்த வெளிப்பாட்டிற்கு மொழி ஒரு குறிப்பிட்ட அர்த்தத்தைக் கொடுக்கிறது, ஆனால் அது எப்படி செயல்படுத்தப்பட வேண்டும் என்பதை யாராவது தீர்மானிக்க வேணும். compilers மற்றும் interpreters கையாளும் விஷயத்தின் ஒரு பகுதி இதுவே. ஒரு compiler ஆனது code-ஐ ஒரு பிரதிநிதித்துவத்திலிருந்து மற்றொன்றுக்கு, அதாவது machine code அல்லது பைட்கோடு போன்றவற்றுக்கு மொழிபெயர்க்கிறது. ஒரு interpreter ஆனது ஒரு program-ஐ ஒரு runtime மூலம் செயல்படுத்துகிறது, சில சமயங்களில் ஏற்கனவே இடைநிலைப் பிரதிநிதித்துவத்திற்கு மொழிபெயர்க்கப்பட்ட code-உடன் வேலை செய்கிறது. இரண்டு சந்தர்ப்பங்களிலும் நீங்க ஒரு மொழியின் syntax மற்றும் அது வழங்கும் கட்டமைப்புகளின் அர்த்தத்துடன் கையாள நேரிடும்.

C++, Rust, C மற்றும் OCaml ஆகியவை compilers-ஐ உருவாக்கப் பயன்படுத்தப்படும் மொழிகளின் examples. [lexers](https://en.wikipedia.org/wiki/Lexical_analysis) மற்றும் [parsers](https://en.wikipedia.org/wiki/Parsing)-ஐப் பார்ப்பதில் ஆரம்பிங்க. ஒரு compiler முதன்முதலில் source code-ஐப் பெறும்போது, அது அடிப்படையில் உரையுடன் வேலை செய்கிறது. லெக்சரும் பார்சரும், அந்த உரையை program-இன் கட்டமைப்புப் பிரதிநிதித்துவமாக, example-ஆ [syntax trees](https://en.wikipedia.org/wiki/Abstract_syntax_tree)-ஆக, மாற்ற compiler-ஐ அனுமதிக்கின்றன. பின்னர் [type checking](https://en.wikipedia.org/wiki/Type_system), உகப்பாக்கம் மற்றும் [code generation](https://en.wikipedia.org/wiki/Code_generation_(compiler)) போன்ற பிற விஷயங்களையும் கருத்தில் கொள்ள வேணும். ஒரு இலக்கு architecture-க்காக code எப்படி பிரதிநிதித்துவப்படுத்தப்பட்டு, உகப்பாக்கப்பட்டு, instructions-க்கு மொழிபெயர்க்கப்படுகிறது என்பதைப் பார்க்க [LLVM](https://en.wikipedia.org/wiki/LLVM)-ஐப் பார்ப்பது பயனுள்ளது.

> ஏனெனில், native code தலைமுறையில் இலக்கு architecture-இன் instruction set மற்றும் registers ஆகியவை உள்ளடக்கப்பட்டுள்ளன. எனவே, compiler வெளியீட்டை ஆய்வு பண்ணும்போது assembly-ஐப் படிக்க முடிவது குறிப்பா உதவியாக இருக்கும்.

**Resources / படிக்க வேண்டியவை**

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

**Communities / சேர்ந்து கத்துக்குற இடங்கள்**

- **[r/Compilers](https://www.reddit.com/r/Compilers/)**
- **[r/ProgrammingLanguages](https://www.reddit.com/r/ProgrammingLanguages/)**
- **[LLVM Discussion Forums](https://discourse.llvm.org/)**
