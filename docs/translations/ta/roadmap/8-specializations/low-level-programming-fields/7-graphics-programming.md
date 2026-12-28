#### 7. Graphics Programming

Screen-இல் ஒரு 3D object-ஐக் காட்ட வேண்டும் என்று வைத்துக்கொள்வோம். அதன் வடிவம், position, material, எந்த camera வழியாக அந்த scene-ஐப் பார்க்கிறோம் — இந்த data எல்லாம் நம்மிடம் இருக்கிறது. இந்த data-வை screen-இல் தெரியும் image-ஆக மாற்றுவதுதான் graphics programming-இன் முக்கிய வேலை. எளிய 2D graphics தொடங்கி games, simulations, VR scenes வரை இது பயன்படுகிறது. Image உருவாக்கும் பல கணக்கீடுகள், GPU-வில் இயங்கும் [shaders](https://en.wikipedia.org/wiki/Shader) என்ற programs வழியாக நடக்கின்றன.

C++-உடன் [Vulkan](https://en.wikipedia.org/wiki/Vulkan_(API)), [OpenGL](https://en.wikipedia.org/wiki/OpenGL), DirectX 12, Metal போன்ற graphics APIs பயன்படுகின்றன. Shaders-ஐ GLSL, HLSL மாதிரியான மொழிகளில் எழுதுவோம். Cameras, lighting, [textures](https://en.wikipedia.org/wiki/Texture_mapping), [rasterization](https://en.wikipedia.org/wiki/Rasterisation), [ray tracing](https://en.wikipedia.org/wiki/Ray_tracing_(graphics)) போன்ற கருத்துகளை இங்கே சந்திப்பீர்கள். Scene-இல் objects எங்கே இருக்கின்றன, அவற்றை எப்படி நகர்த்துவது, ஒளி எப்படிப் படுகிறது என்று கணக்கிட vectors, matrices பயன்படுவதால் linear algebra பற்றியும் படிக்க வேண்டும்.

**Resources**

- **[Awesome Graphics Programming](https://gist.github.com/notnotrobby/ceef71527b4f15869133ba7b397912e9)**

**Communities**

- **[r/GraphicsProgramming](https://www.reddit.com/r/GraphicsProgramming/)**
- **[Graphics Programming (Discord)](https://discord.com/servers/graphics-programming-318590007881236480)**
- **[Khronos Forums](https://community.khronos.org/categories)**
- **[GameDev.net Graphics and GPU Programming](https://gamedev.net/forums/forum/5/)**
