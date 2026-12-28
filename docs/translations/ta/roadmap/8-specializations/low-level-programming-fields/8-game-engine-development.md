#### 8. Game Engine Development

ஒரு game-ஐ முதலிலிருந்து உருவாக்கும்போது, அந்த game-க்கு மட்டும் தேவையான code-ஐ விட, எல்லா games-க்கும் பொதுவாகத் தேவையான code எழுதுவதிலேயே அதிக நேரம் செலவாகலாம். Objects-ஐ screen-இல் காட்டுவது, audio இயக்குவது, player input வாங்குவது, [physics](https://en.wikipedia.org/wiki/Physics_engine) simulate செய்வது — இதெல்லாம் பல games-க்கும் தேவைப்படும். [game engine](https://en.wikipedia.org/wiki/Game_engine) இந்த மாதிரிப் பொதுவான வேலைகளை மீண்டும் பயன்படுத்தக்கூடிய systems-ஆகவும், memory management போன்ற வசதிகளோடும் தருகிறது. இந்த systems எப்படி உருவாக்கப்படுகின்றன, ஒன்றோடு ஒன்று எப்படி இணைந்து இயங்குகின்றன என்பதைப் பார்ப்பதுதான் engine development.

Engines உருவாக்க C++ பரவலாகப் பயன்படுகிறது; C#, Rust பயன்படுத்தும் engines-உம் இருக்கின்றன. Scripting-க்கு Lua பயன்படலாம். Rendering, physics, [entity-component systems (ECS)](https://en.wikipedia.org/wiki/Entity_component_system), memory allocators, multithreading, asset pipelines ஆகியவற்றைப் படியுங்கள். Graphics மற்றும் audio programming இந்தத் துறையோடு நெருங்கிய தொடர்புடையவை — அவற்றுக்கான systems எழுதுவது engine development-இன் ஒரு பெரிய பகுதியாக இருக்கலாம்.

**Resources**

- **[Awesome Game Engine Dev](https://github.com/stevinz/awesome-game-engine-dev)**
- **[Awesome Game Engines](https://github.com/ChessMax/awesome-game-engines)**

**Communities**

- **[r/gameenginedevs](https://www.reddit.com/r/gameenginedevs/)**
- **[GameDev.net Engines and Middleware](https://gamedev.net/forums/forum/10/)**
- **[Godot Engine Contributors](https://godotengine.org/community/)**
