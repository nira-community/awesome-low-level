## 3. Assembly

In the computer fundamentals section we looked at how the CPU fetches and executes instructions. Normally when working with these instructions we use [assembly language](https://en.wikipedia.org/wiki/Assembly_language), as having a readable name for each operation is much more convenient than working with the binary encodings directly. The instructions available depend on the processor architecture you're targeting.

The instruction set architecture (ISA) defines the instructions, registers and rules for accessing memory that software can make use of. In assembly we refer to an instruction using its mnemonic, and an assembler translates it into the machine code that the CPU can execute.

While most assembly instructions correspond directly to machine instructions, an assembler also provides additional features, such as labels, directives, macros, and sometimes pseudo-instructions that expand into real instructions.

At this stage, just try getting familiar with registers and the instructions used to work with memory and control flow. There isn't much need to write whole programs in assembly yet. Later on, when you're learning C, you'll be able to look at the assembly your compiler produces and relate it to the code you've written.

Here's a small C function and the x86-64 assembly (Intel syntax) that [GCC](https://en.wikipedia.org/wiki/GNU_Compiler_Collection) produces for it with optimization turned on:

```c
int add(int a, int b) {
    return a + b;
}
```

```asm
add:
    lea eax, [rdi + rsi]   ; eax = rdi + rsi (a + b)
    ret                    ; return to the caller
```

> **Reading it:** Notice that the assembly doesn't contain the names `a` and `b`. The compiler knows where to find those arguments because on x86-64 Linux the [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) passes the first two integer arguments in the appropriate parts of `rdi` and `rsi`, with an `int` return value in `eax`.
>
> `lea` computes an effective address without accessing memory; here the compiler uses it to add the two arguments. The `ret` instruction returns control to the caller, and this small function doesn't need a stack frame.

**Resources**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**
