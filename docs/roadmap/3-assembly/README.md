## 3. Assembly

Now that you know how a CPU fetches and executes instructions, the next question is how it actually gets told what to do. The answer is [Assembly](https://en.wikipedia.org/wiki/Assembly_language).

To understand assembly, start with the instruction set architecture (ISA). The ISA defines the instructions, registers, and memory rules that software can use on a particular CPU family. Assembly is a readable text version of these instructions and sits one layer above machine code in the earlier diagram.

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

> **Reading it:** On Linux, the [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) passes the first two integer arguments in `rdi` and `rsi`, and the return value goes back in `eax`.
>
> `lea` is normally used to compute addresses, but compilers also use it as a cheap way to add two registers. One line of C became two instructions, and no function-call machinery is left except the `ret`.
