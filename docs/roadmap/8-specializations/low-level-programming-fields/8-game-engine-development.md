#### 8. Game Engine Development

When you write a game from scratch, much of the code would be just as useful in your next game. Both games need to draw objects, play sounds, handle input and perhaps simulate [physics](https://en.wikipedia.org/wiki/Physics_engine). A [game engine](https://en.wikipedia.org/wiki/Game_engine) brings these reusable systems together and provides services such as memory management. As an engine developer, you also decide how the systems interact. For example, how does a collision in the physics simulation trigger a sound?

Many engines use C++, though you'll also see C# and Rust, with languages such as Lua for scripting. Alongside rendering and physics, look into [entity-component systems (ECS)](https://en.wikipedia.org/wiki/Entity_component_system), memory allocators, multithreading and asset pipelines. Graphics and audio can each account for enough of the work to be a specialization in their own right.

**Resources**

- **[Awesome Game Engine Dev](https://github.com/stevinz/awesome-game-engine-dev)**
- **[Awesome Game Engines](https://github.com/ChessMax/awesome-game-engines)**

**Communities**

- **[r/gameenginedevs](https://www.reddit.com/r/gameenginedevs/)**
- **[GameDev.net Engines and Middleware](https://gamedev.net/forums/forum/10/)**
- **[Godot Engine Contributors](https://godotengine.org/community/)**
