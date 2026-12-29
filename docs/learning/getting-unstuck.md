### Getting Unstuck

Suppose a function returns the wrong value. Before going through its implementation, check what arguments it received. If one is already wrong, you have a place to look earlier in the program.

Try to reproduce the problem with **a particular input and as little code as possible**. Removing unrelated parts of the program makes it easier to see what triggers the bug. A debugger can help you inspect pointers, arguments, and other values at the point where something goes wrong. [Building and Debugging C Programs](../roadmap/build-and-debug-c.md) shows how to get started.

When asking for help, explain what you were trying to do, what you expected, and what happened. Include the relevant build settings, error messages, and a small example someone else can run. Putting that example together may show you what's wrong. If someone suggests a fix, try it with the same input and work out why the behavior changed.

**Resources**

- **[A Debugging Manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)**
- **[Debugging and Profiling](https://missing.csail.mit.edu/2026/debugging-profiling/)**
- **[How to Create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)**
