#### 7. Graphics Programming

Suppose you have a 3D model, a description of its surface and a camera looking at it. How do you turn that information into the pixels you see on the screen? A renderer has to work out which parts of the model are visible and how they look under the lights in the scene. Much of that work happens in [shaders](https://en.wikipedia.org/wiki/Shader), small programs that run on the GPU. You'll encounter shaders in everything from 2D graphics to games, simulations and virtual reality.

You'll often write the application in C++ using an API such as [Vulkan](https://en.wikipedia.org/wiki/Vulkan_(API)), [OpenGL](https://en.wikipedia.org/wiki/OpenGL), DirectX 12 or Metal, and the shaders in GLSL or HLSL. As you experiment with cameras, lighting, [textures](https://en.wikipedia.org/wiki/Texture_mapping), [rasterization](https://en.wikipedia.org/wiki/Rasterisation) and [ray tracing](https://en.wikipedia.org/wiki/Ray_tracing_(graphics)), learn some linear algebra alongside them. Vectors and matrices give you a way to describe positions and directions, move objects relative to the camera and calculate how light falls on a surface.

**Resources**

- **[Awesome Graphics Programming](https://gist.github.com/notnotrobby/ceef71527b4f15869133ba7b397912e9)**

**Communities**

- **[r/GraphicsProgramming](https://www.reddit.com/r/GraphicsProgramming/)**
- **[Graphics Programming (Discord)](https://discord.com/servers/graphics-programming-318590007881236480)**
- **[Khronos Forums](https://community.khronos.org/categories)**
- **[GameDev.net Graphics and GPU Programming](https://gamedev.net/forums/forum/5/)**
