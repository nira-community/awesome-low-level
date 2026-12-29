## 3. Assembly

In computer fundamentals, we looked at how the CPU fetches and executes instructions. What does one of those instructions look like? Each has a binary encoding, and [assembly language](https://en.wikipedia.org/wiki/Assembly_language) gives it a readable form. The processor you're working with determines which instructions are available.

The instruction set architecture (ISA) describes what the CPU supports, including its instructions, registers, and rules for accessing memory. When you write an instruction by name, or **mnemonic**, the assembler produces the corresponding machine code.

Assemblers also let you name positions in the code with labels, give the assembler directions with directives, and reuse assembly text with macros. Some support pseudo-instructions that expand into one or more machine instructions.

Start by looking at what the registers hold, which instructions read or write memory, and how an instruction changes where execution goes next. Once you've written a little C, you can look for the same things in the assembly your compiler produces.

The example pairs a small C function with x86-64 assembly in Intel syntax. It's the kind of output [GCC](https://en.wikipedia.org/wiki/GNU_Compiler_Collection) can produce when optimization is enabled.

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

> The generated code uses registers in place of the names `a` and `b`. On x86-64 Linux, the [System V calling convention](https://en.wikipedia.org/wiki/X86_calling_conventions#System_V_AMD64_ABI) puts the first two integer arguments in the appropriate parts of `rdi` and `rsi`. The function returns its `int` result in `eax`. The caller and the function agree on those locations.
>
> `lea` computes an effective address *without reading memory*. Here it adds the arguments in one instruction. `ret` then passes control back to the caller. The function is small enough to work without a stack frame.

**Resources**

- **[Modern Microprocessors: A 90-Minute Guide](https://www.lighterra.com/papers/modernmicroprocessors/)**
