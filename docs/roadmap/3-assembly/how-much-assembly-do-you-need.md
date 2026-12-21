### How Much Assembly Do You Need ?

**Not as much as you might think**. In practice you'll read assembly far more often than you write it. You only need to look at a few lines, understand what they do, and check the manual for any instruction you don't recognize. Nobody remembers every instruction, and professionals keep the reference open too.

How much you need also depends on your field. In game engines, graphics, or network programming, you can get far by reading assembly only when you're debugging or chasing performance. In kernels, firmware, compilers, and security research, you'll deal with it much more often, whether that's reading compiler output, tracking down a crash, or writing small pieces by hand.

Either way, learn enough to follow these:

- Registers and what they're used for
- Moving data around (loading from and storing to memory)
- Basic arithmetic and logic instructions
- Comparisons and jumps, which is how `if` statements and loops work at this level
- The [stack](https://en.wikipedia.org/wiki/Call_stack), and how functions are called and return

That's enough to read what a compiler generates, step through code in a [debugger](https://en.wikipedia.org/wiki/Debugger), and make sense of a crash. Writing assembly by hand only comes up in a few places, like boot code, interrupt handlers, or a tight performance routine, and you can learn that when you actually need it.
