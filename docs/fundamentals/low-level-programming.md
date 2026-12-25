## What is Low-Level Programming ?

<<<<<<< HEAD
Okay, so what exactly is low-level programming? Programming is programming, but what does "low level" mean here? To understand that, first let's see how a program is built and run.

## How does a program run?

Imagine you're creating your first Pac-Man game in Unity and have written C# scripts to move Pac-Man around. You click the play button, and the game runs. This is what you see, but what happens behind the scenes? Unity first compiles your C# scripts into something called intermediate language (IL). If you're using Mono, the IL is compiled into machine code at runtime. If you're using IL2CPP, the IL is first converted into C++ and then compiled into machine code. Unity itself is mostly written in C++.

Let's say this is the C# script we wrote for Pac-Man's movement.
=======
<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

The diagram shows the layers between the programmer and the hardware. At the bottom is the hardware itself, the physical circuits that execute instructions. Above that is [machine code](https://en.wikipedia.org/wiki/Machine_code), the binary encoding of the instructions defined by the CPU's instruction set architecture (ISA). Then comes assembly, a readable text form of those same instructions. Above that are the programming languages, which [compilers](https://en.wikipedia.org/wiki/Compiler) or [interpreters](https://en.wikipedia.org/wiki/Interpreter_(computing)) eventually translate down into machine code. The higher you go, the more hardware detail gets hidden behind abstractions. This makes programming easier but also takes away some of your control over what's happening underneath.
>>>>>>> parent of da280ea (handwritten explanation)

[Low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language) means working closer to the machine and understanding what happens across these layers. Rather than relying heavily on abstractions, you deal more directly with [memory](https://en.wikipedia.org/wiki/Computer_memory), the [CPU](https://en.wikipedia.org/wiki/Central_processing_unit), and other hardware resources.

People say it's "close to the hardware" for a reason. Assembly and C are classic examples. Modern languages like C++, Rust, Zig, and Odin are also widely used for low-level and systems work. Each has its own trade-offs between control, safety, and abstraction.

<<<<<<< HEAD
Here is what's happening in this script:

- `Update()` is called by Unity every frame.
- `Vector3.right` represents the direction in which Pac-Man moves.
- `5f` is the movement speed in units per second.
- `Time.deltaTime` is the time elapsed since the previous frame.
- `transform.Translate()` changes Pac-Man's position.

We wrote a few lines of C# code and Unity takes care of the rest. But the CPU cannot directly execute this C# code.

Depending on the scripting backend, the compilation process roughly looks like this:

**Using Mono (JIT compilation):**

```text
C# Source Code
      |
      v
Intermediate Language (IL)
      |
      v
Mono JIT Compiler
      |
      v
Machine Code
      |
      v
CPU
```

**Using IL2CPP (AOT compilation):**

```text
C# Source Code
      |
      v
Intermediate Language (IL)
      |
      v
IL2CPP
      |
      v
C++ Source Code
      |
      v
Native Compiler
      |
      v
Machine Code
      |
      v
CPU
```

The main difference here is when and how the machine code is generated. With Mono's JIT compilation, the code is compiled into machine code at runtime. With IL2CPP, it is compiled ahead of time, before the game runs.

## Machine code and instruction set architecture (ISA)

So, what is machine code? Your CPU doesn't understand C#, C++, or any other programming language. It only understands machine instructions, which are defined by something called an Instruction Set Architecture (ISA). For example, if you're compiling your game for an x86 machine, the generated machine code will differ from that of an ARM machine because they have different ISAs, even though the game performs the same function.

To understand this, let's forget about Unity for a moment and take a much simpler example. Let's write a function in C that adds two integers.

```c
int add(int a, int b)
{
    return a + b;
}
```

We know what this function does just by reading it. It takes two integers, adds them and returns the result.

But how does the CPU perform this operation?

**x86-64 assembly (Intel syntax):**

```asm
mov eax, edi
add eax, esi
ret
```

Here, `eax`, `edi` and `esi` are CPU registers. Registers are small storage locations inside the CPU that hold values the CPU is working with.

Under the System V calling convention:

- `edi` contains the first integer (`a`).
- `esi` contains the second integer (`b`).
- `mov eax, edi` copies the first integer into `eax`.
- `add eax, esi` adds the second integer to `eax`.
- `ret` returns from the function, with the result in `eax`.

Now let's look at the same function for an ARM64 CPU.

**ARM64 assembly:**

```asm
add w0, w0, w1
ret
```

Here, `w0` and `w1` are ARM64 registers.

- `w0` contains the first integer.
- `w1` contains the second integer.
- `add w0, w0, w1` adds both integers and stores the result in `w0`.
- `ret` returns from the function.

Both CPUs are performing the same operation, but the registers, instructions and instruction encodings are different. This is because x86-64 and ARM64 have different ISAs.

But assembly itself isn't what the CPU directly executes either. Assembly instructions are represented as machine code.

For example, the following x86-64 instruction:

```asm
add eax, esi
```

Can be encoded as:

**Hexadecimal:**

```text
01 F0
```

**Binary:**

```text
00000001 11110000
```

Both represent the same two bytes. Hexadecimal is just a shorter and more readable way of representing binary data.

The complete x86-64 function from earlier can be encoded like this:

| Assembly instruction | Machine code (hex) |
| -------------------- | ------------------ |
| `mov eax, edi`       | `89 F8`            |
| `add eax, esi`       | `01 F0`            |
| `ret`                | `C3`               |

So the whole function can be represented as:

```text
89 F8 01 F0 C3
```

This is one possible machine code representation of our C function. The actual output may differ depending on the compiler, architecture, calling convention and optimization settings.

## What is abstraction?

Okay, before we get into the low-level part, we need to understand abstraction. Abstraction hides the underlying details of something so you can use it without knowing how it works internally. Remember the Pac-Man game we made earlier? When we use Unity's functions to move Pac-Man around the screen, we don't need to know how the engine calculates its position, communicates with the GPU, or renders it on the screen. The engine handles all these things internally. This is an example of abstraction. Languages like Python and Java handle many things automatically. They are generally called "high-level" languages because they provide more abstractions over the underlying hardware, making it easier to write programs.

Let's take this line from our Unity script again.

```csharp
transform.Translate(Vector3.right * 5f * Time.deltaTime);
```

We only tell Unity which direction to move Pac-Man and how far to move him. We don't write the actual implementation of `Translate()` ourselves.

Now let's try implementing a small part of this functionality in C.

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

Here we're defining a structure called `Position` which holds two values, `x` and `y`, representing the position of an object in a 2D space.

We also wrote a function that takes the memory address of that position, the movement speed and the time elapsed since the previous frame.

Let's use that function:

```c
Position pacman = {0.0f, 0.0f};

move_right(&pacman, 5.0f, 0.016f);
```

Initially, Pac-Man's position is:

```text
x = 0.0
y = 0.0
```

Assuming the frame took 0.016 seconds, the calculation would be:

```text
x = x + speed * delta_time

x = 0 + 5 * 0.016

x = 0.08
```

So Pac-Man's new position is approximately:

```text
x = 0.08
y = 0.0
```

Keep in mind that this C code only updates the position stored in memory. It doesn't render Pac-Man, communicate with the GPU or handle any other functionality provided by Unity.

But notice something here. Our `move_right()` function is also an abstraction. Someone using this function doesn't need to know how we implemented the position calculation internally.

So abstractions aren't exclusive to high-level programming languages. We use them in low-level programming too.

## Memory management and control over hardware

Now, imagine that you are developing Unity itself rather than creating a game with Unity. In that case, you might want to manage memory yourself, decide how your data is stored in memory, and determine when to allocate or free it. This is where languages like C and C++ are useful. They give you more control over these things, but you also have to deal with many things that high-level languages usually handle for you. This is one reason why these languages are commonly used in game engines, operating systems, and embedded systems.

Let's say we want to store the positions of 100 game objects in memory.

**In C#:**

```csharp
struct Position
{
    public float x;
    public float y;
}

class Program
{
    static void Main()
    {
        Position[] positions = new Position[100];

        positions[0].x = 10.0f;
        positions[0].y = 20.0f;
    }
}
```

Here we create an array that can hold 100 positions and assign some values to the first position.

Notice that we didn't write any code to free the memory used by the array.

C# has something called a garbage collector (GC). Once the array is no longer reachable by the program, the garbage collector can reclaim its memory. We don't have to manually free it.

Now let's do the same thing in C.

**In C:**

```c
#include <stdlib.h>

typedef struct
{
    float x;
    float y;
} Position;

int main(void)
{
    // Allocate memory for 100 positions
    Position *positions = malloc(100 * sizeof(Position));

    // Check if the allocation failed
    if (positions == NULL)
        return 1;

    // Set the first object's position
    positions[0].x = 10.0f;
    positions[0].y = 20.0f;

    // Free the allocated memory
    free(positions);

    return 0;
}
```

Unlike the C# example, we're explicitly requesting memory using `malloc()`.

Let's break down this line:

```c
Position *positions = malloc(100 * sizeof(Position));
```

- `sizeof(Position)` gives us the size of one `Position` structure in bytes.
- Multiplying it by `100` gives us the amount of memory required to store 100 positions.
- `malloc()` allocates that amount of memory.
- `positions` is a pointer that holds the address of the allocated memory.

On a typical system where a float occupies 4 bytes and the structure has no extra padding, the memory required would be:

```text
One Position:

x = 4 bytes
y = 4 bytes

Total = 8 bytes

100 Positions:

100 * 8 = 800 bytes
```

The positions are stored next to each other in memory, roughly like this:

```text
          Position 0    Position 1    Position 2
         +-----+-----+ +-----+-----+ +-----+-----+
Memory:  |  x  |  y  | |  x  |  y  | |  x  |  y  | ...
         +-----+-----+ +-----+-----+ +-----+-----+
Bytes:      4     4       4     4       4     4
```

Once we're done using the allocated memory, we release it ourselves.

```c
free(positions);
```

If we forget to release memory that we no longer need, it can lead to something called a memory leak. Accessing that memory after freeing it can also cause bugs.

This is the trade-off here. We get more control over memory management, but we also have more responsibility for managing it correctly.

That doesn't necessarily mean C will always be faster than C#. Performance also depends on how the program is written, the algorithms used, the compiler and many other things.

## Different levels of abstraction

Low-level programming is essentially programming closer to the hardware with fewer layers of abstraction. You deal more directly with memory, CPU instructions, and other hardware resources. However, that doesn't mean there are no abstractions in low-level programming. C provides many more abstractions than assembly, and assembly is an abstraction of machine code.

Let's take the same addition function and see how it looks at different levels of abstraction.

**Python:**
=======
> If you're new to programming, don't worry about understanding every line of code in the examples below. For now, notice that the two programs do the same thing and give you different amounts of control. You'll revisit these ideas after learning the basics.

To understand what "close to the hardware" means, compare two ways of adding up numbers. In a [high-level language](https://en.wikipedia.org/wiki/High-level_programming_language), you write one line, and the language decides everything else:
>>>>>>> parent of da280ea (handwritten explanation)

```python
total = sum(numbers)
```

<<<<<<< HEAD
We don't need to explicitly specify the types of `a` and `b`. Python handles things like determining the types of the objects and performing the appropriate addition operation at runtime.

**C:**
=======
In C, you decide where the data is stored and how it's processed. You can predict almost exactly what the CPU will do:
>>>>>>> parent of da280ea (handwritten explanation)

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];   // one memory read + one add per element
}
```

<<<<<<< HEAD
Here we explicitly specify that both arguments and the return value are integers. The compiler can generate machine instructions for integer addition.

We still don't need to specify which CPU registers should be used or which machine instructions should be generated.

**x86-64 assembly:**

```asm
mov eax, edi
add eax, esi
ret
```

Now we're explicitly working with CPU registers and specifying the instructions ourselves.

**Machine code (hexadecimal):**

```text
89 F8 01 F0 C3
```

**Machine code (binary):**

```text
10001001 11111000
00000001 11110000
11000011
```

At this level, we're looking at the actual encoded instructions that the CPU executes.

For these examples, we can roughly represent their levels of abstraction like this:

```text
        Higher level of abstraction
                    ^
                    |
                 Python
                    |
               C# / Java
                    |
                 C / C++
                    |
                 Assembly
                    |
               Machine Code
                    |
                    v
        Lower level of abstraction
```

This isn't a strict ranking or a compilation pipeline. Python doesn't necessarily get translated into C#, and C# doesn't necessarily get translated into C. It's just a rough representation of how much of the underlying machine is exposed to the programmer.

Additionally, "high-level" and "low-level" aren't fixed categories. For example, C is considered a low-level language compared to Python, but it's a high-level language compared to assembly. It depends on what we're comparing it to.
=======
Neither is "better", they just give you different amounts of control. Low-level programming is about being able to work with that control when you need it.

> Low-level programming is important in areas like performance, efficiency, and controlling hardware. Examples include operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio, and other software that requires a lot of control over memory, hardware, and how the system functions.
>>>>>>> parent of da280ea (handwritten explanation)

---
