### How Much Assembly Do You Need?

An architecture manual can list hundreds of instructions. Treat it as a reference. Much of the assembly you'll read comes from a compiler, and you can usually follow a function by tracking how a handful of instructions change registers and memory. Look up unfamiliar instructions as you encounter them.

How much further you go depends on the work you do. In graphics, game engines or network servers, you might inspect assembly only when chasing a bug or investigating performance. Kernel and firmware developers sometimes need to write processor-specific instructions by hand. If you work on compilers or software security, the generated instructions themselves may be what you're studying.

No matter what, learn enough to follow these:

- Registers and what they're used for
- Moving data around (loading from and storing to memory)
- Basic arithmetic and logic instructions
- Comparisons and jumps (how `if` statements and loops work)
- The [stack](https://en.wikipedia.org/wiki/Call_stack), and how functions are called and return

That's enough to read what a compiler generates, step through code in a [debugger](https://en.wikipedia.org/wiki/Debugger), and understand a crash. Writing assembly by hand only comes up in a few places, like boot code, interrupt handlers, or a tight performance routine, and you can learn that when you actually need it.
