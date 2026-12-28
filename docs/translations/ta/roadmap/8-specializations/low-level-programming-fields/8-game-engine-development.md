#### 8. Game Engine Development

Game-ஐ scratch-இல் இருந்து எழுதிப் பார்த்திருந்தால் அந்த game-க்கு மட்டும் specific இல்லாத code எழுதவே அதிக நேரம் செல்கிறது என்று கவனித்திருக்கலாம். Screen-இல் objects காட்ட வேண்டும், audio play செய்ய வேண்டும், player input பெற வேண்டும், சில நேரம் [physics](https://en.wikipedia.org/wiki/Physics_engine) simulate செய்ய வேண்டும். இன்னொரு game எழுதும்போது இதே code-ஐ மீண்டும் பயன்படுத்த விரும்புவீர்கள். [game engine](https://en.wikipedia.org/wiki/Game_engine) இந்த reusable systems-ஐ memory management போன்ற facilities-உடன் கொடுக்கும். Engine develop செய்யும்போது அந்த systems எப்படி வேலை செய்கிறது, எப்படி சேர்ந்து பயன்படுகிறது என்பதைப் பார்ப்பீர்கள்.

Engines பொதுவாக C++-இல் develop செய்யப்படுகிறது; C#, Rust பயன்படுத்தும் engines-உம் இருக்கிறது. Scripting-க்கு Lua பார்க்கலாம். Rendering, physics, [entity-component systems (ECS)](https://en.wikipedia.org/wiki/Entity_component_system), memory allocators, multithreading, asset pipelines பற்றி கற்றுக்கொள்ளலாம். Graphics, audio programming-உடன் நிறைய overlap இருக்கிறது; அந்த systems-ஐ உருவாக்குவதே engine development-இல் பெரிய பகுதியாக இருக்கலாம்.

**Resources**

- **[Awesome Game Engine Dev](https://github.com/stevinz/awesome-game-engine-dev)**
- **[Awesome Game Engines](https://github.com/ChessMax/awesome-game-engines)**

**Communities**

- **[r/gameenginedevs](https://www.reddit.com/r/gameenginedevs/)**
- **[GameDev.net Engines and Middleware](https://gamedev.net/forums/forum/10/)**
- **[Godot Engine Contributors](https://godotengine.org/community/)**
