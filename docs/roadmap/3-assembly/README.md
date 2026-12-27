## 3. Assembly

In the computer fundamentals section, we looked at how a CPU fetches and executes instructions. What does one of those instructions actually look like? Rather than trying to read its binary encoding, we usually represent it as [assembly language](https://en.wikipedia.org/wiki/Assembly_language), which uses readable names for the operations defined by a particular processor architecture.

The instruction set architecture (ISA) tells you which instructions, registers, and memory-access rules software can rely on. An assembly mnemonic names an instruction in that ISA; the assembler produces the corresponding machine code for the CPU to execute.

While most assembly instructions correspond directly to machine instructions, an assembler also provides additional features, such as labels, directives, macros, and sometimes pseudo-instructions that expand into real instructions.

For now, just focus on getting a handle on how the instructions work with registers, memory, and control flow. You don't have to write whole programs in assembly yet. When you get to the C section, you'll use the compiler's assembly output to connect these ideas to the programs you write.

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

**General Resources**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**: an introduction to processor microarchitecture, including pipelining, branch prediction, out-of-order execution, and caches. These concepts are useful regardless of which instruction set you choose to learn.
