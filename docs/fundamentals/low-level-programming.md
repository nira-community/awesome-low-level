# What is low-level programming?

Okay, so what exactly is low-level programming? Programming is programming, but what does "low level" mean here? To understand that, first let's see how a program is built and run. Imagine you're creating your first Pac-Man game in Unity and have written C# scripts to move Pac-Man around. You click the play button, and the game runs. This is what you see, but what happens behind the scenes?

Unity first compiles your C# scripts into something called intermediate language (IL). If you're using Mono, the IL is compiled into machine code at runtime. If you're using IL2CPP, the IL is first converted into C++ and then compiled into machine code. Unity itself is mostly written in C++. For example, let's take a simple C# script for moving Pac-Man to the right in Unity.

```csharp
using UnityEngine;

public class Pacman : MonoBehaviour
{
    void Update()
    {
        transform.Translate(Vector3.right * 5f * Time.deltaTime);
    }
}
```

Here we're just telling Unity to move Pac-Man to the right at a speed of 5 units per second. We don't really have to worry about how Unity handles this internally. The compilation process we mentioned earlier can be roughly represented like this:

```text
Mono:

C# -> IL -> Machine Code (at runtime)

IL2CPP:

C# -> IL -> C++ -> Machine Code
```

So, what is machine code? Your CPU doesn't understand C#, C++, or any other programming language. It only understands machine instructions, which are defined by something called an Instruction Set Architecture (ISA). For example, if you're compiling your game for an x86 machine, the generated machine code will differ from that of an ARM machine because they have different ISAs, even though the game performs the same function.

Let's take a simple example of adding two numbers in C.

```c
int add(int a, int b)
{
    return a + b;
}
```

Here's what the addition could look like in x86-64 assembly using Intel syntax and the System V calling convention.

```asm
mov eax, edi
add eax, esi
ret
```

And here's what it could look like in ARM64 assembly.

```asm
add w0, w0, w1
ret
```

Both are doing the same thing, adding two integers and returning the result. But the instructions and CPU registers used here are different. If we take the `add eax, esi` instruction from the x86 example, its machine code can be represented in hexadecimal as:

```text
01 F0
```

Or in binary:

```text
00000001 11110000
```

This is the actual form of the instruction that the CPU can decode and execute. Assembly just gives us a more readable way of representing these instructions.

Okay, before we get into the low-level part, we need to understand abstraction. Abstraction hides the underlying details of something so you can use it without knowing how it works internally. Remember the Pac-Man game we made earlier? When we use Unity's functions to move Pac-Man around the screen, we don't need to know how the engine calculates its position, communicates with the GPU, or renders it on the screen.

The engine handles all these things internally. This is an example of abstraction. Languages like Python and Java handle many things automatically. They are generally called "high-level" languages because they provide more abstractions over the underlying hardware, making it easier to write programs. Let's go back to this line from our Unity script.

```csharp
transform.Translate(Vector3.right * 5f * Time.deltaTime);
```

We can move Pac-Man with just one line of code because Unity already provides a function for it. We only need to tell it the direction and how far to move. Without using that particular function, a simplified version of the position calculation in C might look something like this:

```c
typedef struct
{
    float x;
    float y;
} Position;

void move_right(Position *pos, float speed, float delta_time)
{
    pos->x += speed * delta_time;
}
```

Here we have to define how the position is stored and write the calculation ourselves. This only updates the position in memory though, it doesn't actually render Pac-Man on the screen. Even this C function is an abstraction. Someone using `move_right()` doesn't need to know how the position is calculated internally. Abstraction isn't something exclusive to high-level languages.

Now, imagine that you are developing Unity itself rather than creating a game with Unity. In that case, you might want to manage memory yourself, decide how your data is stored in memory, and determine when to allocate or free it. This is where languages like C and C++ are useful.

They give you more control over these things, but you also have to deal with many things that high-level languages usually handle for you. This is one reason why these languages are commonly used in game engines, operating systems, and embedded systems. For example, let's say we want to store the positions of 100 game objects in memory.

In C#:

```csharp
Position[] positions = new Position[100];
```

In C:

```c
#include <stdlib.h>

typedef struct
{
    float x;
    float y;
} Position;

int main(void)
{
    Position *positions = malloc(100 * sizeof(Position));

    if (positions == NULL)
        return 1;

    positions[0].x = 10.0f;
    positions[0].y = 20.0f;

    free(positions);

    return 0;
}
```

In C#, the runtime manages the lifetime of the array and the garbage collector can reclaim its memory once it's no longer reachable. In C, we're allocating the memory ourselves using `malloc()`. We also have to check whether the allocation was successful and call `free()` when we no longer need the memory. This gives us more control over when memory is allocated and freed, but forgetting to free it can also cause memory leaks.

Low-level programming is essentially programming closer to the hardware with fewer layers of abstraction. You deal more directly with memory, CPU instructions, and other hardware resources. However, that doesn't mean there are no abstractions in low-level programming. C provides many more abstractions than assembly, and assembly is an abstraction of machine code.

To get a better idea of these different levels of abstraction, let's take the same operation of adding two numbers.

**Python**

```python
def add(a, b):
    return a + b
```

**C**

```c
int add(int a, int b)
{
    return a + b;
}
```

**x86-64 Assembly**

```asm
mov eax, edi
add eax, esi
ret
```

**Machine Code (Hexadecimal)**

```text
89 F8 01 F0 C3
```

In Python, we don't even have to specify the data types of the variables. In C, we're explicitly working with integers. In assembly, we're directly specifying the CPU registers and instructions used for the operation. Machine code is the binary representation of those instructions, shown here in hexadecimal to make it easier to read.

The assembly and machine code shown here are just one possible implementation of the C function. The actual instructions generated can vary depending on the compiler, architecture, calling convention and optimization settings.

Additionally, "high-level" and "low-level" aren't fixed categories. For example, C is considered a low-level language compared to Python, but it's a high-level language compared to assembly. It depends on what we're comparing it to.

---
