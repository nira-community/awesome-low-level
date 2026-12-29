### How Much Assembly Do You Need?

Open an architecture manual and you'll find instructions you may go years without seeing. Start with the ones a compiler emits for *code you already know*. Follow how each instruction changes registers or memory, and use the reference when you see one you can't identify.

The assembly you need depends on the software you work on. With a game engine, renderer, or network server, you may mostly see it while debugging or measuring performance. Kernels and firmware can need processor-specific instructions. In compiler and security work, the generated instructions themselves are often what you're investigating.

Begin with the operations you'll see in most short functions.

- Registers and what they're used for
- Moving data around (loading from and storing to memory)
- Basic arithmetic and logic instructions
- Comparisons and jumps (how `if` statements and loops work)
- The [stack](https://en.wikipedia.org/wiki/Call_stack), and how functions are called and return

That gives you enough to start reading compiler output, stepping through code in a [debugger](https://en.wikipedia.org/wiki/Debugger), and tracking down a crash. You can practice writing assembly when you reach a task that calls for it, such as boot code, an interrupt handler, or a performance-sensitive routine.