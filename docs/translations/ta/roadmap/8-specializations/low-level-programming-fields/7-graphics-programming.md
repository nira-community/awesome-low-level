#### 7. Graphics Programming

நீங்க திரையில் ஒரு 3D பொருளைக் காட்ட விரும்புகிறீர்கள் என்று வைத்துக்கொள்வோம். அந்தப் பொருளின் வடிவம், அதன் நிலை மற்றும் பொருள் ஆகியவற்றைக் குறிக்கும் data-ஐ நீங்க வைத்திருக்கிறீர்கள், அத்துடன் காட்சி எந்தக் கேமராவிலிருந்து பார்க்கப்படுகிறது என்பது பற்றிய தகவல்களையும் வைத்திருக்கிறீர்கள். இந்த data-ஐ எடுத்து, திரையில் உண்மையில் ஒரு படத்தை எப்படி பெறுவது? ஒப்பீட்டளவில் எளிய 2D graphics முதல், விளையாட்டுகள், சிமுலேஷன்கள் மற்றும் VR-களில் காட்சிகளை ரெண்டரிங் பண்ணுறது வரை, graphics programming-இன் பெரும்பகுதி கையாள்பது இதைத்தான். படத்தை உருவாக்குவதில் உள்ள பெரும்பாலான வேலைகள் [shaders](https://en.wikipedia.org/wiki/Shader)-ஐப் பயன்படுத்திச் செய்யப்படுகின்றன, இவை GPU-இல் இயங்கும் programs-களாகும்.

C++ என்பது graphics programming-இல் வேலை செய்யப் பயன்படுத்தப்படும் ஒரு பொதுவான மொழியாகும், [Vulkan](https://en.wikipedia.org/wiki/Vulkan_(API)), [OpenGL](https://en.wikipedia.org/wiki/OpenGL), DirectX 12 மற்றும் Metal போன்ற API-களுடன் சேர்த்து. ஷேடர்கள் GLSL அல்லது HLSL போன்ற மொழிகளைப் பயன்படுத்தி எழுதப்படுகின்றன. நீங்க சந்திக்கும் சில விஷயங்களில் கேமராக்கள், லைட்டிங், [textures](https://en.wikipedia.org/wiki/Texture_mapping), [rasterization](https://en.wikipedia.org/wiki/Rasterisation) மற்றும் [ray tracing](https://en.wikipedia.org/wiki/Ray_tracing_(graphics)) ஆகியவை அடங்கும். நீங்க ஏற்கனவே வெக்டர்கள் மற்றும் மேட்ரிக்ஸ்களைப் பற்றி அறிந்திருக்கவில்லை என்றால், நீங்க செல்லச் செல்ல சில நேரியல் বীஜகணிதத்தைக் கத்துக்குறது நல்லது. ஒரு காட்சியில் உள்ள பொருட்களின் நிலை, உருமாற்றங்கள் மற்றும் ஒளியூட்டலைக் கையாளும்போது இவை பரவலாகப் பயன்படுத்தப்படுகின்றன.

**Resources / படிக்க வேண்டியவை**

- **[Awesome Graphics Programming](https://gist.github.com/notnotrobby/ceef71527b4f15869133ba7b397912e9)**

**Communities / சேர்ந்து கத்துக்குற இடங்கள்**

- **[r/GraphicsProgramming](https://www.reddit.com/r/GraphicsProgramming/)**
- **[Graphics Programming (Discord)](https://discord.com/servers/graphics-programming-318590007881236480)**
- **[Khronos Forums](https://community.khronos.org/categories)**
- **[GameDev.net Graphics and GPU Programming](https://gamedev.net/forums/forum/5/)**
