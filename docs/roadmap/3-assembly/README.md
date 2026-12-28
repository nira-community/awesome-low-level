## 3. Assembly

We've seen how a CPU fetches and executes instructions. What does one of those instructions look like? The processor reads a binary encoding, but writing out the bits for every operation would quickly get tedious. [Assembly language](https://en.wikipedia.org/wiki/Assembly_language) lets you write the same instructions using short, readable names.

The processor's instruction set architecture (ISA) determines which instructions and registers you can use and how you can access memory. You write the name of an instruction (its mnemonic) along with any operands it needs. The assembler translates that combination into machine code.

While most assembly instructions correspond directly to machine instructions, an assembler also provides additional features, such as labels, directives, macros, and sometimes pseudo-instructions that expand into real instructions.

Start by following a value through a short function. Which register holds it when the function begins? Does the function read from memory, write to memory or branch to another instruction? Once you start writing C, you can ask the same questions about the assembly your compiler generates.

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

> **Reading it:** The names `a` and `b` are nowhere to be seen in the generated assembly. So how does the function know which values to add? On x86-64 Linux the [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) specifies that the first two integer arguments are passed in the appropriate parts of `rdi` and `rsi`, and an `int` result is returned in `eax`. The code calling the function and the function itself both follow these rules.
>
> `lea` computes an effective address without accessing memory; here the compiler uses it to add the two arguments. The `ret` instruction returns control to the caller, and this small function doesn't need a stack frame.

**Resources**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**
