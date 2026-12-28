## 3. Assembly

In the computer fundamentals section we considered how the CPU fetches and executes instructions, but what does one of these instructions actually look like? Each instruction has a particular binary encoding. When programming with these instructions, it would be rather inconvenient to have to work with those encodings ourselves. [Assembly language](https://en.wikipedia.org/wiki/Assembly_language) allows us to express the instructions in a readable form, with the instructions available to us depending on the architecture we are using.

The instruction set architecture (ISA) defines things such as the instructions the CPU supports, the registers available to the programmer and the rules for accessing memory. When you refer to an instruction by its name (or mnemonic) in assembly, you are describing an operation from that ISA. The assembler is responsible for producing the corresponding machine code.

While most assembly instructions correspond directly to machine instructions, an assembler also provides additional features, such as labels, directives, macros, and sometimes pseudo-instructions that expand into real instructions.

For now, spend some time getting familiar with what the registers are used for, how data is moved between registers and memory, and how the flow of execution is changed. There is no need to write entire applications in assembly at this point. When you get to C, you will be able to see some of these instructions in the assembly generated from your own programs.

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
